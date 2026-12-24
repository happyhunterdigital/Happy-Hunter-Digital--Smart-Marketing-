// functions/src/services/localAudit.ts
// Evidence collection for the Local SEO / Google Business Profile health check.
//
// Everything here is deterministic and public-data only. Each network call is
// independently timeout-bounded and fails soft so one slow/blocked source (e.g.
// PageSpeed or Google Maps) never fails the whole audit. No LLM is required, so
// a Gemini billing/quota error can never take the audit offline.

import axios from "axios";
import { load } from "cheerio";
import { resolveKgmid, KgmidResult } from "./kgmidService";
import {
  AuditEvidence,
  CoreWebVitalsSignals,
  GbpSignals,
  WebsiteSignals,
  isLocalBusinessType,
  normalizeText,
  primaryCityMentionCount,
  primaryCityToken,
  hasMeaningfulCity,
  textMentionsAddress,
  textMentionsBusiness,
  digitsOnly,
  countPhrase,
  normalizeBusinessName,
  businessNamesMatch,
} from "./localAuditScore";

const GOOGLE_UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36";

const WEBSITE_TIMEOUT_MS = 9000;
const EXTRA_TIMEOUT_MS = 5000;
const PLACES_TIMEOUT_MS = 10000;
const PSI_TIMEOUT_MS = 18000;

const MAX_HTML_CHARS = 3_000_000;

// ---------------------------------------------------------------------------
// URL safety (SSRF guard for user/GBP-supplied website URLs)
// ---------------------------------------------------------------------------

function isPrivateIPv4(host: string): boolean {
  if (host.startsWith("10.")) return true;
  if (host.startsWith("192.168.")) return true;
  if (host.startsWith("169.254.")) return true;
  const m172 = /^172\.(\d{1,3})\./.exec(host);
  if (m172) {
    const second = parseInt(m172[1], 10);
    if (second >= 16 && second <= 31) return true;
  }
  if (host === "0.0.0.0") return true;
  if (host.startsWith("127.")) return true;
  return false;
}

function isPrivateIPv6(host: string): boolean {
  const h = host.toLowerCase().replace(/^\[|\]$/g, "");
  if (h === "::1" || h === "::") return true;
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(h);
  if (mapped) return isPrivateIPv4(mapped[1]);
  if (/^(fc|fd)[0-9a-f]{0,2}:/.test(h)) return true;
  if (/^fe[89ab][0-9a-f]?:/i.test(h)) return true;
  return false;
}

export function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    if (!["http:", "https:"].includes(parsed.protocol)) return false;
    const host = parsed.hostname.toLowerCase();
    if (host === "localhost" || host === "127.0.0.1") return false;
    if (isPrivateIPv4(host) || isPrivateIPv6(host)) return false;
    if (host.endsWith(".local") || host.endsWith(".internal") || host === "metadata.google.internal") return false;
    if (host.includes(":")) return false;
    return /^[a-zA-Z0-9.-]+\.[a-z]{2,}$/.test(host);
  } catch {
    return false;
  }
}

export function normalizeWebsiteUrl(raw: string | null | undefined): string | null {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed.replace(/^\/+/, "")}`;
  return isSafeHttpUrl(withScheme) ? withScheme : null;
}

// ---------------------------------------------------------------------------
// Google Places (New) — text search
// ---------------------------------------------------------------------------

export interface PlaceRecord {
  id?: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  internationalPhoneNumber?: string;
  nationalPhoneNumber?: string;
  websiteUri?: string;
  rating?: number;
  userRatingCount?: number;
  primaryTypeDisplayName?: { text?: string };
  types?: string[];
  regularOpeningHours?: { periods?: unknown[]; weekdayDescriptions?: string[] };
  photos?: unknown[];
  editorialSummary?: { text?: string };
  googleMapsUri?: string;
  businessStatus?: string;
  addressComponents?: Array<{ longText?: string; shortText?: string; types?: string[] }>;
  location?: { latitude?: number; longitude?: number };
}

const PLACES_FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.internationalPhoneNumber",
  "places.nationalPhoneNumber",
  "places.websiteUri",
  "places.rating",
  "places.userRatingCount",
  "places.primaryTypeDisplayName",
  "places.types",
  "places.regularOpeningHours",
  "places.photos",
  "places.editorialSummary",
  "places.googleMapsUri",
  "places.businessStatus",
  "places.addressComponents",
  "places.location",
].join(",");

const MAPS_WEB_TIMEOUT_MS = 9000;

interface MapsWebPlace {
  name: string;
  placeId: string | null;
  cid: string | null;
  phone: string | null;
  website: string | null;
  category: string | null;
  rating: number | null;
  reviewCount: number | null;
  mapsUrl: string | null;
  lat: number | null;
  lng: number | null;
}

function parseReviewCount(text: string | null | undefined): number | null {
  if (!text) return null;
  const m = String(text).match(/([\d,.]+)\s+review/i);
  if (!m) return null;
  const n = parseInt(m[1].replace(/[,.]/g, ""), 10);
  return Number.isFinite(n) ? n : null;
}

export function extractMapsEmbedPlace(payload: unknown): MapsWebPlace | null {
  // Google Maps embed initEmbed payload (observed shape): the place details live
  // at [21][3] as a nested array. We read defensively by known offsets and also
  // scan for strings (placeId/phone/url) so minor layout shifts don't hard-fail.
  const root = Array.isArray(payload) ? payload : null;
  const place = (root?.[21] as any)?.[3];
  if (!Array.isArray(place)) return null;

  const idBlock = Array.isArray(place[0]) ? place[0] : null;
  const name = typeof place[1] === "string" ? place[1].trim() : (typeof idBlock?.[1] === "string" ? idBlock[1].trim() : "");
  if (!name) return null;

  const coords = Array.isArray(idBlock?.[2]) ? idBlock[2] : null;
  const lat = typeof coords?.[0] === "number" ? coords[0] : null;
  const lng = typeof coords?.[1] === "number" ? coords[1] : null;
  const cid = typeof idBlock?.[3] === "string" ? idBlock[3] : (typeof idBlock?.[0] === "string" ? idBlock[0] : null);

  let placeId: string | null = typeof place[27] === "string" && place[27].startsWith("ChI") ? place[27] : null;
  let phone: string | null = typeof place[7] === "string" ? place[7].trim() : null;
  let website: string | null = Array.isArray(place[11]) && typeof place[11][0] === "string" ? place[11][0].trim() : null;
  const category: string | null = typeof place[12] === "string" ? place[12].trim() : null;
  const rating = typeof place[3] === "number" && place[3] >= 1 && place[3] <= 5 ? place[3] : null;
  const reviewCount = parseReviewCount(typeof place[4] === "string" ? place[4] : null);
  const reviewUrl = typeof place[5] === "string" ? place[5] : null;

  // Fallback scan for fields when offsets drift.
  const scan = (node: unknown, depth: number) => {
    if (depth > 6 || node == null) return;
    if (typeof node === "string") {
      if (!placeId) {
        const m = node.match(/placeid=(ChI[A-Za-z0-9_-]+)/i) || node.match(/^(ChI[A-Za-z0-9_-]{10,})$/);
        if (m) placeId = m[1];
      }
      if (!phone && /^\+?[\d\s()-]{7,}$/.test(node) && digitsOnly(node).length >= 7) phone = node.trim();
      if (!website && /^https?:\/\/[^\s"]+/i.test(node) && !/google\.com\/(maps|search|local)/i.test(node)) {
        website = node.trim();
      }
      return;
    }
    if (Array.isArray(node)) {
      for (const v of node) scan(v, depth + 1);
      return;
    }
    if (typeof node === "object") {
      for (const v of Object.values(node as Record<string, unknown>)) scan(v, depth + 1);
    }
  };
  if (!placeId || !phone || !website) scan(place, 0);
  if (!placeId && reviewUrl) {
    const m = reviewUrl.match(/placeid=(ChI[A-Za-z0-9_-]+)/i);
    if (m) placeId = m[1];
  }

  const mapsUrl = placeId
    ? `https://www.google.com/maps/place/?q=place_id:${placeId}`
    : (typeof lat === "number" && typeof lng === "number"
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}&query_place_id=`
      : null);

  return { name, placeId, cid, phone, website, category, rating, reviewCount, mapsUrl, lat, lng };
}

async function searchPlacesWebFallback(requestedName: string, city: string): Promise<MapsWebPlace | null> {
  const queries = [`${requestedName} ${city}`.trim(), requestedName.trim()].filter((q, i, a) => q && a.indexOf(q) === i);
  for (const q of queries) {
    try {
      const url = `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed&hl=en&gl=za`;
      const res = await axios.get(url, {
        timeout: MAPS_WEB_TIMEOUT_MS,
        maxRedirects: 4,
        responseType: "text",
        headers: { "User-Agent": GOOGLE_UA, "Accept-Language": "en-ZA,en;q=0.9" },
        validateStatus: (s) => s >= 200 && s < 300,
      });
      const html = typeof res.data === "string" ? res.data : "";
      const m = html.match(/initEmbed\((\[[\s\S]*\])\);\s*\n/);
      if (!m) continue;
      let payload: unknown;
      try { payload = JSON.parse(m[1]); } catch { continue; }
      const candidate = extractMapsEmbedPlace(payload);
      if (!candidate) continue;
      if (!businessNamesMatch(requestedName, candidate.name)) continue;
      return candidate;
    } catch (err: any) {
      console.warn("[searchPlacesWebFallback] failed:", q, err?.message || err);
    }
  }
  return null;
}

export async function searchPlaces(query: string, apiKey: string): Promise<PlaceRecord[]> {
  if (!apiKey || !query.trim()) return [];
  try {
    const res = await axios.post(
      "https://places.googleapis.com/v1/places:searchText",
      { textQuery: query, languageCode: "en", maxResultCount: 5 },
      {
        timeout: PLACES_TIMEOUT_MS,
        headers: {
          "Content-Type": "application/json",
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": PLACES_FIELD_MASK,
        },
      }
    );
    const places = res.data?.places;
    return Array.isArray(places) ? (places as PlaceRecord[]) : [];
  } catch (err: any) {
    console.warn("[searchPlaces] failed:", err?.message || err);
    return [];
  }
}

/** Prefer a result whose name matches the requested business; otherwise keep the top hit. */
function pickBestPlace(places: PlaceRecord[], requestedName: string): PlaceRecord | null {
  if (!places.length) return null;
  const wanted = normalizeBusinessName(requestedName);
  if (wanted) {
    const exact = places.find(
      (p) => normalizeBusinessName(p.displayName?.text || "") === wanted
    );
    if (exact) return exact;
    const wantedTokens = new Set(wanted.split(" ").filter(Boolean));
    const tokenMatch = places.find((p) => {
      const tokens = normalizeBusinessName(p.displayName?.text || "").split(" ").filter(Boolean);
      if (!tokens.length) return false;
      const hits = tokens.filter((t) => wantedTokens.has(t)).length;
      return hits >= Math.min(2, tokens.length);
    });
    if (tokenMatch) return tokenMatch;
  }
  return places[0];
}

function addressMatchesCity(place: PlaceRecord, city: string): boolean {
  if (!hasMeaningfulCity(city)) return true;
  const token = primaryCityToken(city);
  const haystack = normalizeText(
    [
      place.formattedAddress || "",
      ...(place.addressComponents || []).map((c) => `${c.longText || ""} ${c.shortText || ""}`),
    ].join(" ")
  );
  return countPhrase(haystack, token) > 0;
}

export function placeToGbpSignals(place: PlaceRecord | null, city: string): GbpSignals {
  if (!place) {
    return {
      found: false,
      status: null,
      name: null,
      primaryCategory: null,
      address: null,
      phone: null,
      website: null,
      rating: null,
      reviewCount: null,
      hasHours: false,
      photosCount: 0,
      hasDescription: false,
      mapsUrl: null,
      placeId: null,
      types: [],
      cityMatch: false,
    };
  }

  const hours = place.regularOpeningHours;
  const hasHours = Boolean(
    (Array.isArray(hours?.periods) && hours!.periods!.length > 0) ||
      (Array.isArray(hours?.weekdayDescriptions) && hours!.weekdayDescriptions!.length > 0)
  );

  return {
    found: true,
    status: place.businessStatus || null,
    name: place.displayName?.text || null,
    primaryCategory: place.primaryTypeDisplayName?.text || (place.types?.[0] ? humanizeType(place.types[0]) : null),
    address: place.formattedAddress || null,
    phone: place.internationalPhoneNumber || place.nationalPhoneNumber || null,
    website: place.websiteUri || null,
    rating: typeof place.rating === "number" ? place.rating : null,
    reviewCount: typeof place.userRatingCount === "number" ? place.userRatingCount : null,
    hasHours,
    photosCount: Array.isArray(place.photos) ? place.photos.length : 0,
    hasDescription: Boolean(place.editorialSummary?.text && place.editorialSummary.text.trim().length > 0),
    mapsUrl: place.googleMapsUri || null,
    placeId: place.id || null,
    types: Array.isArray(place.types) ? place.types : [],
    cityMatch: addressMatchesCity(place, city),
  };
}

function humanizeType(type: string): string {
  return type
    .replace(/_/g, " ")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

// ---------------------------------------------------------------------------
// Website fetch + parse
// ---------------------------------------------------------------------------

const AI_BOTS = [
  "OAI-SearchBot",
  "GPTBot",
  "ChatGPT-User",
  "PerplexityBot",
  "ClaudeBot",
  "anthropic-ai",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
  "Bytespider",
  "Amazonbot",
  "meta-externalagent",
];

/** Returns which AI crawlers are fully blocked by a robots.txt body. */
export function parseRobotsForAiBots(body: string): { blocksAllAi: boolean; blockedBots: string[] } {
  const blocked = new Set<string>();
  let groupAgents: string[] = [];
  let groupDisallowAll = false;
  let groupHasRules = false;

  const flush = () => {
    if (!groupHasRules) return;
    if (groupDisallowAll) {
      for (const agent of groupAgents) {
        if (agent === "*") {
          for (const bot of AI_BOTS) blocked.add(bot);
        } else {
          const match = AI_BOTS.find(
            (bot) => bot.toLowerCase() === agent.toLowerCase() || agent.toLowerCase().startsWith(bot.toLowerCase())
          );
          if (match) blocked.add(match);
        }
      }
    }
    groupAgents = [];
    groupDisallowAll = false;
    groupHasRules = false;
  };

  for (const rawLine of String(body || "").split(/\r?\n/)) {
    const line = rawLine.replace(/#.*$/, "").trim();
    if (!line) continue;
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim().toLowerCase();
    const value = line.slice(idx + 1).trim();

    if (key === "user-agent") {
      if (groupHasRules) flush();
      groupAgents.push(value);
    } else if (key === "disallow") {
      groupHasRules = true;
      if (value === "/") groupDisallowAll = true;
    } else if (key === "allow") {
      groupHasRules = true;
    }
  }
  flush();

  return { blocksAllAi: blocked.size === AI_BOTS.length, blockedBots: Array.from(blocked) };
}

function normalizeSchemaTypes(value: unknown): string[] {
  if (!value) return [];
  if (typeof value === "string") return [value.replace(/^https?:\/\/schema\.org\//i, "")];
  if (Array.isArray(value)) return value.flatMap((v) => normalizeSchemaTypes(v));
  return [];
}

function formatSchemaAddress(addr: any): string | null {
  if (!addr) return null;
  if (typeof addr === "string") return addr.trim() || null;
  if (Array.isArray(addr)) {
    for (const entry of addr) {
      const formatted = formatSchemaAddress(entry);
      if (formatted) return formatted;
    }
    return null;
  }
  if (typeof addr === "object") {
    const street = addr.streetAddress || "";
    const locality = addr.addressLocality || "";
    const region = addr.addressRegion || "";
    const postal = addr.postalCode || "";
    const parts = [street, locality, region, postal].map((p) => String(p || "").trim()).filter(Boolean);
    if (parts.length) return parts.join(", ");
  }
  return null;
}

function formatSchemaPhone(value: unknown): string | null {
  if (!value) return null;
  if (typeof value === "string") return value.trim() || null;
  if (Array.isArray(value)) {
    for (const entry of value) {
      if (typeof entry === "string" && entry.trim()) return entry.trim();
    }
  }
  return null;
}

interface SchemaHarvest {
  typesAll: string[];
  localBusiness: boolean;
  organization: boolean;
  faq: boolean;
  localBusinessName: string | null;
  localBusinessAddress: string | null;
  localBusinessPhone: string | null;
}

function harvestSchema(html: string): SchemaHarvest {
  const $ = load(html);
  const types = new Set<string>();
  let localBusiness = false;
  let organization = false;
  let faq = false;
  let lbName: string | null = null;
  let lbAddress: string | null = null;
  let lbPhone: string | null = null;

  const visit = (node: any, depth: number) => {
    if (!node || depth > 12) return;
    if (Array.isArray(node)) {
      node.forEach((n) => visit(n, depth + 1));
      return;
    }
    if (typeof node !== "object") return;

    const nodeTypes = normalizeSchemaTypes(node["@type"]);
    for (const t of nodeTypes) {
      types.add(t);
      if (isLocalBusinessType(t)) {
        localBusiness = true;
        lbName = lbName || (typeof node.name === "string" ? node.name : null);
        lbAddress = lbAddress || formatSchemaAddress(node.address);
        lbPhone = lbPhone || formatSchemaPhone(node.telephone);
      }
      if (t === "FAQPage" || t === "QAPage") faq = true;
      if (
        t === "Organization" ||
        t === "Corporation" ||
        t === "NGO" ||
        t === "OnlineBusiness" ||
        t === "OnlineStore" ||
        /Organization$/.test(t)
      ) {
        organization = true;
      }
    }

    // Only follow entity containers — not nested value objects like
    // PostalAddress/GeoCoordinates/Country, which would pollute the type list.
    if (Array.isArray(node["@graph"])) visit(node["@graph"], depth + 1);
    if (node["mainEntity"] && typeof node["mainEntity"] === "object") visit(node["mainEntity"], depth + 1);
  };

  $('script[type="application/ld+json"]').each((_, el) => {
    const raw = ($(el).html() || "").trim();
    if (!raw) return;
    try {
      const cleaned = raw.replace(/^\s*<!--/, "").replace(/-->\s*$/, "").trim();
      visit(JSON.parse(cleaned), 0);
    } catch {
      // Malformed JSON-LD is ignored; a broken block must not break the audit.
    }
  });

  return {
    typesAll: Array.from(types),
    localBusiness,
    organization,
    faq,
    localBusinessName: lbName,
    localBusinessAddress: lbAddress,
    localBusinessPhone: lbPhone,
  };
}

function buildEmptyWebsite(url: string | null, source: WebsiteSignals["source"]): WebsiteSignals {
  return {
    url,
    source,
    reachable: false,
    https: Boolean(url && /^https:/i.test(url)),
    title: null,
    metaDescription: null,
    h1s: [],
    canonical: null,
    viewport: null,
    schemas: [],
    localBusinessSchema: false,
    organizationSchema: false,
    hasFaqSchema: false,
    schemaName: null,
    schemaAddress: null,
    schemaPhone: null,
    hasLlmsTxt: false,
    robotsFetched: false,
    blocksAiBots: false,
    blockedAiBots: [],
    bodyWordCount: 0,
    cityMentions: 0,
    bodyMentionsCity: false,
    bodyMentionsName: false,
    bodyMentionsPhone: false,
    bodyMentionsAddress: false,
    nearMeIntent: false,
    internalLinkCount: 0,
    cityLocationLinks: 0,
  };
}

async function checkLlmsTxt(url: string): Promise<boolean> {
  try {
    const res = await axios.get(new URL("/llms.txt", url).toString(), {
      timeout: EXTRA_TIMEOUT_MS,
      maxRedirects: 3,
      responseType: "text",
      headers: { "User-Agent": GOOGLE_UA, Accept: "text/plain,*/*" },
      validateStatus: (s) => s >= 200 && s < 300,
    });
    return typeof res.data === "string" && res.data.trim().length > 0;
  } catch {
    return false;
  }
}

async function fetchRobots(url: string): Promise<{ fetched: boolean; blockedAiBots: string[]; blocksAiBots: boolean }> {
  try {
    const res = await axios.get(new URL("/robots.txt", url).toString(), {
      timeout: EXTRA_TIMEOUT_MS,
      maxRedirects: 3,
      responseType: "text",
      headers: { "User-Agent": GOOGLE_UA },
      validateStatus: (s) => s >= 200 && s < 300,
    });
    const parsed = parseRobotsForAiBots(typeof res.data === "string" ? res.data : "");
    return { fetched: true, blockedAiBots: parsed.blockedBots, blocksAiBots: parsed.blocksAllAi || parsed.blockedBots.length > 0 };
  } catch {
    return { fetched: false, blockedAiBots: [], blocksAiBots: false };
  }
}

export interface WebsiteFetchContext {
  requestedName: string;
  city: string;
  gbpPhone: string | null;
  gbpAddress: string | null;
}

export async function fetchWebsiteSignals(
  url: string | null,
  source: WebsiteSignals["source"],
  ctx: WebsiteFetchContext
): Promise<WebsiteSignals> {
  const empty = buildEmptyWebsite(url, source);
  if (!url) return empty;

  const safeUrl = normalizeWebsiteUrl(url);
  if (!safeUrl) return { ...empty, url };

  let html = "";
  let finalUrl = safeUrl;
  try {
    const res = await axios.get(safeUrl, {
      timeout: WEBSITE_TIMEOUT_MS,
      maxRedirects: 5,
      maxContentLength: MAX_HTML_CHARS,
      responseType: "text",
      decompress: true,
      headers: {
        "User-Agent": GOOGLE_UA,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.9",
      },
      validateStatus: (s) => s >= 200 && s < 300,
    });
    html = typeof res.data === "string" ? res.data : "";
    finalUrl = (res.request?.res?.responseUrl as string) || safeUrl;
  } catch (err: any) {
    console.warn("[fetchWebsiteSignals] fetch failed:", safeUrl, err?.message || err);
    return { ...empty, url: safeUrl };
  }

  try {
    const $ = load(html);
    const schema = harvestSchema(html);

    const $body = $("body").clone();
    $body.find("script,style,noscript,svg,template,iframe").remove();
    const rawText = $body.text().replace(/\s+/g, " ").trim();
    const haystack = normalizeText(rawText);
    const rawDigits = rawText.replace(/\D+/g, "");

    const city = ctx.city;
    const cityMentions = primaryCityMentionCount(haystack, city);
    const phoneDigits = digitsOnly(ctx.gbpPhone);
    const phoneTail = phoneDigits.length >= 7 ? phoneDigits.slice(-Math.min(9, phoneDigits.length)) : "";

    const $h1 = $("h1");
    const h1s: string[] = [];
    $h1.each((_, el) => {
      const text = $(el).text().replace(/\s+/g, " ").trim();
      if (text) h1s.push(text);
    });

    let internalLinkCount = 0;
    let cityLocationLinks = 0;
    const originHost = new URL(finalUrl).hostname.replace(/^www\./i, "").toLowerCase();
    const cityToken = primaryCityToken(city);
    const LOCATION_PATH_RE = /(location|locations|area|areas|service-area|service-areas|suburb|suburbs|near-me|local|branches)/i;
    const LOCATION_TEXT_RE = /(areas? we serve|service areas?|near me|locations?|find us|visit us)/i;

    $("a[href]").each((_, el) => {
      const hrefRaw = ($(el).attr("href") || "").trim();
      if (!hrefRaw || /^(#|mailto:|tel:|javascript:|sms:|whatsapp:)/i.test(hrefRaw)) return;
      let resolved: URL;
      try {
        resolved = new URL(hrefRaw, finalUrl);
      } catch {
        return;
      }
      if (!["http:", "https:"].includes(resolved.protocol)) return;
      const host = resolved.hostname.replace(/^www\./i, "").toLowerCase();
      if (host !== originHost) return;
      internalLinkCount++;

      const path = `${resolved.pathname}${resolved.search}`.toLowerCase();
      const anchorText = normalizeText($(el).text());
      const linkContext = normalizeText(
        `${path} ${anchorText} ${$(el).attr("title") || ""} ${$(el).attr("aria-label") || ""}`
      );
      const mentionsCity = cityToken.length >= 2 && linkContext.includes(cityToken);
      const looksLocation = LOCATION_PATH_RE.test(path) || LOCATION_TEXT_RE.test(anchorText);
      if (mentionsCity || looksLocation) cityLocationLinks++;
    });

    const [robots, hasLlmsTxt] = await Promise.all([
      fetchRobots(finalUrl),
      checkLlmsTxt(finalUrl),
    ]);

    const title = $("title").first().text().replace(/\s+/g, " ").trim() || null;
    const metaDescription =
      $('meta[name="description"]').attr("content")?.trim() ||
      $('meta[property="og:description"]').attr("content")?.trim() ||
      null;
    const canonical = $('link[rel="canonical"]').attr("href")?.trim() || null;
    const viewport = $('meta[name="viewport"]').attr("content")?.trim() || null;

    const bodyMentionsPhone = phoneTail ? rawDigits.includes(phoneTail) : false;
    const bodyMentionsAddress = textMentionsAddress(haystack, ctx.gbpAddress);

    return {
      url: finalUrl,
      source,
      reachable: true,
      https: /^https:/i.test(finalUrl),
      title,
      metaDescription,
      h1s,
      canonical,
      viewport,
      schemas: schema.typesAll,
      localBusinessSchema: schema.localBusiness,
      organizationSchema: schema.organization,
      hasFaqSchema: schema.faq,
      schemaName: schema.localBusinessName,
      schemaAddress: schema.localBusinessAddress,
      schemaPhone: schema.localBusinessPhone,
      hasLlmsTxt,
      robotsFetched: robots.fetched,
      blocksAiBots: robots.blocksAiBots,
      blockedAiBots: robots.blockedAiBots,
      bodyWordCount: haystack ? haystack.split(" ").filter(Boolean).length : 0,
      cityMentions,
      bodyMentionsCity: cityMentions > 0,
      bodyMentionsName: textMentionsBusiness(haystack, ctx.requestedName),
      bodyMentionsPhone,
      bodyMentionsAddress,
      nearMeIntent: /\b(near me|near you|nearby|in your area|close to you|around you)\b/i.test(haystack),
      internalLinkCount,
      cityLocationLinks,
    };
  } catch (err: any) {
    console.warn("[fetchWebsiteSignals] parse failed:", safeUrl, err?.message || err);
    return { ...empty, url: finalUrl, reachable: true, https: /^https:/i.test(finalUrl) };
  }
}

// ---------------------------------------------------------------------------
// Core Web Vitals (PageSpeed Insights, mobile)
// ---------------------------------------------------------------------------

export async function fetchCoreWebVitals(url: string, apiKey?: string): Promise<CoreWebVitalsSignals | null> {
  try {
    const params = new URLSearchParams({ url, strategy: "mobile", category: "performance" });
    if (apiKey) params.set("key", apiKey);
    const res = await axios.get(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${params.toString()}`,
      { timeout: PSI_TIMEOUT_MS }
    );
    const lr = res.data?.lighthouseResult;
    const perf = lr?.categories?.performance?.score;
    if (typeof perf !== "number") return null;
    const audits = lr?.audits || {};
    const lcpMs = audits["largest-contentful-paint"]?.numericValue;
    const clsVal = audits["cumulative-layout-shift"]?.numericValue;
    const inpMs =
      audits["interaction-to-next-paint"]?.numericValue ?? audits["total-blocking-time"]?.numericValue;
    const field = res.data?.loadingExperience?.overall_category;
    return {
      performanceScore: Math.round(perf * 100),
      lcpSeconds: typeof lcpMs === "number" ? lcpMs / 1000 : -1,
      cls: typeof clsVal === "number" ? clsVal : -1,
      inpMs: typeof inpMs === "number" ? inpMs : -1,
      fieldCategory: typeof field === "string" ? field : null,
    };
  } catch (err: any) {
    console.warn("[fetchCoreWebVitals] PSI failed:", err?.message || err);
    return null;
  }
}

// ---------------------------------------------------------------------------
// Orchestration
// ---------------------------------------------------------------------------

export interface CollectAuditInput {
  businessName: string;
  city: string;
  websiteUrl?: string;
  placesApiKey: string;
  pagespeedApiKey?: string;
}

export interface CollectAuditOutput {
  evidence: AuditEvidence;
  diagnostics: {
    placesSource: "city_query" | "name_query" | "maps_web" | "none";
    placesError: boolean;
    websiteSource: WebsiteSignals["source"];
    psiMeasured: boolean;
    kgmidSource: string;
  };
}

function mapsWebPlaceToGbpSignals(place: MapsWebPlace, city: string): GbpSignals {
  return {
    found: true,
    status: null, // public Maps embed confirms existence but not operational status
    name: place.name,
    primaryCategory: place.category,
    address: null,
    phone: place.phone,
    website: place.website,
    rating: place.rating,
    reviewCount: place.reviewCount,
    hasHours: false,
    photosCount: 0,
    hasDescription: false,
    mapsUrl: place.mapsUrl,
    placeId: place.placeId,
    types: place.category ? [place.category] : [],
    // A maps-web hit came from a "<name> <city>" query; treat as a city match
    // when the user supplied a meaningful city. Address is not exposed by embed.
    cityMatch: hasMeaningfulCity(city),
  };
}

export async function collectAuditEvidence(input: CollectAuditInput): Promise<CollectAuditOutput> {
  const requestedName = input.businessName;
  const city = input.city || "South Africa";
  const pKey = input.placesApiKey;
  const psiKey = input.pagespeedApiKey || pKey;

  // 1. Places lookup: city-qualified query first; fall back to name-only so a
  //    wrong-city hit / competitor is still surfaced and flagged as a mismatch.
  let places: PlaceRecord[] = await searchPlaces(`${requestedName} in ${city}`, pKey);
  let placesSource: CollectAuditOutput["diagnostics"]["placesSource"] = places.length ? "city_query" : "none";
  if (!places.length) {
    places = await searchPlaces(requestedName, pKey);
    if (places.length) placesSource = "name_query";
  }
  let place = pickBestPlace(places, requestedName);
  let gbp = placeToGbpSignals(place, city);

  // 1b. Fallback: some real listings (notably service-area businesses) are
  // visible on Google Maps but not returned by Places Text Search (New). Use a
  // public Maps embed lookup and only accept a confident name match.
  if (!gbp.found) {
    const webPlace = await searchPlacesWebFallback(requestedName, city);
    if (webPlace) {
      gbp = mapsWebPlaceToGbpSignals(webPlace, city);
      placesSource = "maps_web";
    }
  }

  // 2. Website source: GBP linked site takes priority; explicit user URL is fallback.
  const userWebsiteRaw = String(input.websiteUrl || "").trim();
  const normalizedUser = normalizeWebsiteUrl(userWebsiteRaw);
  const websiteUrl = gbp.website || normalizedUser;
  const websiteSource: WebsiteSignals["source"] = gbp.website ? "gbp" : normalizedUser ? "user" : "none";

  // 3. Fetch website, PSI and KGMID in parallel; all fail soft.
  const kgmidPromise: Promise<KgmidResult> = gbp.found
    ? resolveKgmid(requestedName, city, pKey)
    : Promise.resolve({ kgmid: null, name: null, cid: null, source: "NO_GBP" });

  const safeWebsiteUrl = websiteUrl && isSafeHttpUrl(websiteUrl) ? websiteUrl : null;

  const [website, cwv, kgmid] = await Promise.all([
    fetchWebsiteSignals(websiteUrl, websiteSource, {
      requestedName,
      city,
      gbpPhone: gbp.phone ?? null,
      gbpAddress: gbp.address ?? null,
    }),
    safeWebsiteUrl
      ? fetchCoreWebVitals(safeWebsiteUrl, psiKey)
      : Promise.resolve(null),
    kgmidPromise,
  ]);

  const evidence: AuditEvidence = {
    requestedName,
    city,
    gbp,
    website,
    cwv: cwv || null,
    kgmid: {
      kgmid: kgmid?.kgmid ?? null,
      name: kgmid?.name ?? null,
      source: kgmid?.source ?? null,
    },
  };

  return {
    evidence,
    diagnostics: {
      placesSource,
      placesError: false,
      websiteSource,
      psiMeasured: Boolean(cwv),
      kgmidSource: kgmid?.source || "ERROR",
    },
  };
}
