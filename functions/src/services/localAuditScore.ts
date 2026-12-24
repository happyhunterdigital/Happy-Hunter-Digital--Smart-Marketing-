// functions/src/services/localAuditScore.ts
// Pure, dependency-free Local SEO / GBP audit scoring.
//
// Aligned with the Local SEO Operator Playbook taxonomy:
//   Technical Local SEO, On-Page Local SEO, Off-Page Local SEO,
//   Local Content SEO, Local Pack Rankings, Local AI Search, Local Analytics.
//
// Rules:
//  - Never invent metrics. Every check derives from evidence supplied by localAudit.ts.
//  - Checks are triaged FATAL -> REVENUE -> COMPOUNDING -> FLUFF (top-down execution order).
//  - Pillars that need private access (Local Analytics) stay unscored and are reported as info.

export type AuditTier = "FATAL" | "REVENUE" | "COMPOUNDING" | "FLUFF";
export type CheckStatus = "pass" | "warn" | "fail" | "info";
export type PillarKey =
  | "technical"
  | "onpage"
  | "offpage"
  | "content"
  | "pack"
  | "ai"
  | "analytics";
export type AuditMatch = "VERIFIED" | "MISMATCH" | "GHOST";

export interface AuditCheck {
  id: string;
  label: string;
  status: CheckStatus;
  detail: string;
  /** Action tier for failed/warned checks (drives the priority fixes list). */
  tier?: AuditTier;
  /** Concrete fix to ship. */
  fix?: string;
}

export interface AuditPillar {
  key: PillarKey;
  label: string;
  /** 0-100, or null when the pillar cannot be measured from public data. */
  score: number | null;
  weight: number;
  checks: AuditCheck[];
}

export interface AuditFix {
  tier: AuditTier;
  id: string;
  title: string;
  detail: string;
}

export interface GbpSignals {
  found: boolean;
  status?: string | null;
  name?: string | null;
  primaryCategory?: string | null;
  address?: string | null;
  phone?: string | null;
  website?: string | null;
  rating?: number | null;
  reviewCount?: number | null;
  hasHours: boolean;
  photosCount: number;
  hasDescription: boolean;
  mapsUrl?: string | null;
  placeId?: string | null;
  types: string[];
  /** Whether the returned address mentions the searched city (only meaningful when a city was supplied). */
  cityMatch: boolean;
}

export interface WebsiteSignals {
  url?: string | null;
  source: "gbp" | "user" | "none";
  reachable: boolean;
  https: boolean;
  title?: string | null;
  metaDescription?: string | null;
  h1s: string[];
  canonical?: string | null;
  viewport?: string | null;
  schemas: string[];
  localBusinessSchema: boolean;
  organizationSchema: boolean;
  hasFaqSchema: boolean;
  schemaName?: string | null;
  schemaAddress?: string | null;
  schemaPhone?: string | null;
  hasLlmsTxt: boolean;
  robotsFetched: boolean;
  blocksAiBots: boolean;
  blockedAiBots: string[];
  bodyWordCount: number;
  cityMentions: number;
  bodyMentionsCity: boolean;
  bodyMentionsName: boolean;
  bodyMentionsPhone: boolean;
  bodyMentionsAddress: boolean;
  nearMeIntent: boolean;
  internalLinkCount: number;
  cityLocationLinks: number;
}

export interface CoreWebVitalsSignals {
  performanceScore: number;
  lcpSeconds: number;
  cls: number;
  inpMs: number;
  fieldCategory?: string | null;
}

export interface AuditEvidence {
  requestedName: string;
  city: string;
  gbp: GbpSignals;
  website: WebsiteSignals;
  cwv?: CoreWebVitalsSignals | null;
  kgmid?: { kgmid: string | null; name?: string | null; source?: string | null };
}

export interface LocalAuditResult {
  score: number;
  match: AuditMatch;
  verdict: string;
  summary: string;
  truths: string[];
  pillars: AuditPillar[];
  fixes: AuditFix[];
}

export const PILLAR_WEIGHTS: Record<PillarKey, number> = {
  offpage: 25,
  technical: 15,
  onpage: 15,
  content: 15,
  pack: 15,
  ai: 15,
  analytics: 0,
};

export const PILLAR_LABELS: Record<PillarKey, string> = {
  technical: "Technical Local SEO",
  onpage: "On-Page Local SEO",
  offpage: "Off-Page Local SEO (Google Business Profile)",
  content: "Local Content SEO",
  pack: "Local Pack Rankings",
  ai: "Local AI Search",
  analytics: "Local Analytics",
};

const TIER_ORDER: AuditTier[] = ["FATAL", "REVENUE", "COMPOUNDING", "FLUFF"];

// Subtypes that count as real LocalBusiness schema (Schema.org LocalBusiness hierarchy).
const LOCAL_BUSINESS_TYPES = new Set([
  "LocalBusiness",
  "ProfessionalService",
  "Plumber",
  "Electrician",
  "HVACBusiness",
  "RoofingContractor",
  "GeneralContractor",
  "HousePainter",
  "Locksmith",
  "MovingCompany",
  "PestControlService",
  "SecuritySystemInstallationService",
  "Contractor",
  "HomeAndConstructionBusiness",
  "Dentist",
  "MedicalBusiness",
  "MedicalClinic",
  "Physician",
  "Physiotherapy",
  "Optician",
  "VeterinaryCare",
  "HealthAndBeautyBusiness",
  "BeautySalon",
  "HairSalon",
  "NailSalon",
  "DaySpa",
  "LegalService",
  "Attorney",
  "Notary",
  "AccountingService",
  "FinancialService",
  "InsuranceAgency",
  "RealEstateAgent",
  "AutoRepair",
  "AutomotiveBusiness",
  "EmergencyService",
  "Store",
  "Restaurant",
  "FoodEstablishment",
  "LodgingBusiness",
  "TravelAgency",
  "SportsActivityLocation",
  "EntertainmentBusiness",
  "ChildCare",
  "EducationalOrganization",
  "School",
  "Preschool",
  "CollegeOrUniversity",
  "DryCleaningOrLaundry",
  "ProfessionalService",
  "LocalBusiness",
]);

export function isLocalBusinessType(type: string): boolean {
  const clean = String(type || "").replace(/^https?:\/\/schema\.org\//i, "");
  return LOCAL_BUSINESS_TYPES.has(clean);
}

export function normalizeText(value: string | null | undefined): string {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const LEGAL_SUFFIXES = new Set([
  "inc",
  "llc",
  "ltd",
  "pty",
  "cc",
  "pllc",
  "corp",
  "corporation",
  "company",
  "co",
  "limited",
  "proprietary",
  "plc",
  "gmbh",
  "lp",
  "llp",
  "the",
  "and",
]);

export function normalizeBusinessName(name: string | null | undefined): string {
  return normalizeText(name)
    .split(" ")
    .filter(Boolean)
    .filter((t) => !LEGAL_SUFFIXES.has(t))
    .join(" ");
}

function levenshtein(a: string, b: string): number {
  if (a === b) return 0;
  if (!a.length) return b.length;
  if (!b.length) return a.length;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const curr = [i];
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    prev = curr;
  }
  return prev[b.length];
}

/**
 * Matches the requested business name against the Google Maps returned name.
 * Accepts: exact token match, legal-suffix variants, the shorter name contained
 * in the longer one ("Happy Hunter" vs "Happy Hunter Digital"), or a close
 * spelling (>= 82% character similarity) to tolerate user typos.
 */
export function businessNamesMatch(
  requested: string | null | undefined,
  returned: string | null | undefined
): boolean {
  const a = normalizeBusinessName(requested);
  const b = normalizeBusinessName(returned);
  if (!a || !b) return false;
  if (a === b) return true;

  const tokensA = a.split(" ").filter(Boolean);
  const tokensB = b.split(" ").filter(Boolean);
  const setA = new Set(tokensA);
  const setB = new Set(tokensB);
  const shorter = setA.size <= setB.size ? setA : setB;
  const longer = setA.size <= setB.size ? setB : setA;
  if ([...shorter].every((t) => longer.has(t))) return true;

  const maxLen = Math.max(a.length, b.length);
  const similarity = 1 - levenshtein(a, b) / maxLen;
  return similarity >= 0.82;
}

export function digitsOnly(value: string | null | undefined): string {
  return String(value || "").replace(/\D+/g, "");
}

/** Compares the last 9 digits so local and international formats match. */
export function phonesMatch(
  a: string | null | undefined,
  b: string | null | undefined
): boolean {
  const da = digitsOnly(a);
  const db = digitsOnly(b);
  if (da.length < 7 || db.length < 7) return false;
  const n = Math.min(9, Math.min(da.length, db.length));
  return da.slice(-n) === db.slice(-n);
}

const ADDRESS_STOP = new Set([
  "street",
  "st",
  "road",
  "rd",
  "avenue",
  "ave",
  "drive",
  "dr",
  "lane",
  "ln",
  "way",
  "court",
  "ct",
  "place",
  "pl",
  "boulevard",
  "blvd",
  "crescent",
  "cr",
  "close",
  "cl",
  "square",
  "sq",
  "highway",
  "hwy",
  "suite",
  "ste",
  "unit",
  "floor",
  "building",
  "bldg",
  "office",
  "the",
  "and",
  "of",
  "at",
  "in",
  "on",
  "for",
  "po",
  "box",
  "postal",
  "code",
  "zip",
  "province",
  "state",
  "country",
  "south",
  "africa",
  "republic",
]);

export function addressTokens(address: string | null | undefined): string[] {
  return normalizeText(address)
    .split(" ")
    .filter((t) => t.length > 1 && !ADDRESS_STOP.has(t));
}

/** Loose address comparison: >= half of the shorter address's meaningful tokens overlap. */
export function addressesMatch(
  a: string | null | undefined,
  b: string | null | undefined
): boolean {
  const ta = addressTokens(a);
  const tb = addressTokens(b);
  if (!ta.length || !tb.length) return false;
  const smaller = ta.length <= tb.length ? ta : tb;
  const largerSet = new Set(ta.length <= tb.length ? tb : ta);
  const overlap = smaller.filter((t) => largerSet.has(t)).length;
  return overlap >= Math.max(2, Math.ceil(smaller.length * 0.5));
}

export function countPhrase(haystackNormalized: string, phrase: string): number {
  if (!haystackNormalized || !phrase) return 0;
  let count = 0;
  let idx = 0;
  while ((idx = haystackNormalized.indexOf(phrase, idx)) !== -1) {
    count++;
    idx += phrase.length;
  }
  return count;
}

/** The main city name without region/country qualifiers. */
export function primaryCityToken(city: string | null | undefined): string {
  return normalizeText(String(city || "").split(",")[0] || "");
}

export function hasMeaningfulCity(city: string | null | undefined): boolean {
  const token = primaryCityToken(city);
  return Boolean(token) && token !== "south africa" && token.length >= 2;
}

export function textMentionsBusiness(
  normalizedHaystack: string,
  businessName: string | null | undefined
): boolean {
  const tokens = normalizeBusinessName(businessName).split(" ").filter((t) => t.length > 2);
  if (!tokens.length) return false;
  const hits = tokens.filter((t) => normalizedHaystack.includes(t)).length;
  return hits >= Math.min(2, tokens.length);
}

/** True when enough meaningful address tokens (street number, street name, suburb) appear in page text. */
export function textMentionsAddress(
  normalizedHaystack: string,
  address: string | null | undefined
): boolean {
  const tokens = addressTokens(address);
  if (!tokens.length) return false;
  const hits = tokens.filter((t) => normalizedHaystack.includes(t)).length;
  return hits >= Math.min(2, tokens.length);
}

export function primaryCityMentionCount(normalizedHaystack: string, city: string): number {
  const token = primaryCityToken(city);
  if (!token) return 0;
  return countPhrase(normalizedHaystack, token);
}

function check(
  id: string,
  label: string,
  status: CheckStatus,
  detail: string,
  tier?: AuditTier,
  fix?: string
): AuditCheck {
  return { id, label, status, detail, tier, fix };
}

function info(id: string, label: string, detail: string): AuditCheck {
  return { id, label, status: "info", detail };
}

function scoreChecks(checks: AuditCheck[]): number | null {
  const scored = checks.filter((c) => c.status !== "info");
  if (!scored.length) return null;
  const points = scored.reduce(
    (sum, c) => sum + (c.status === "pass" ? 1 : c.status === "warn" ? 0.5 : 0),
    0
  );
  return Math.round((points / scored.length) * 100);
}

function pillar(key: PillarKey, checks: AuditCheck[]): AuditPillar {
  return {
    key,
    label: PILLAR_LABELS[key],
    weight: PILLAR_WEIGHTS[key],
    score: scoreChecks(checks),
    checks,
  };
}

function humanizeStatus(status: string | null | undefined): string {
  if (!status) return "unknown";
  return status.toLowerCase().replace(/_/g, " ");
}

function pctRange(value: string | null | undefined, min: number, max: number): CheckStatus {
  const len = String(value || "").trim().length;
  if (len === 0) return "fail";
  return len >= min && len <= max ? "pass" : "warn";
}

function buildTechnicalChecks(evidence: AuditEvidence, site: WebsiteSignals): AuditCheck[] {
  if (!site.url) {
    return [
      check(
        "site-url",
        "Website linked",
        "fail",
        "No website is linked on the Google Business Profile and none was provided.",
        "FATAL",
        "Add the canonical https:// website URL to the Google Business Profile website field — it is a core relevance and trust signal."
      ),
    ];
  }

  if (!site.reachable) {
    return [
      check(
        "site-reachable",
        "Website reachable",
        "fail",
        `The website ${site.url} could not be fetched (timeout, block, or server error).`,
        "FATAL",
        "Confirm the site returns HTTP 200 over HTTPS for real visitors and Googlebot, then re-run the audit."
      ),
    ];
  }

  const checks: AuditCheck[] = [
    check(
      "site-reachable",
      "Website reachable",
      "pass",
      `Fetched ${site.url} successfully.`
    ),
    check(
      "site-https",
      "HTTPS",
      site.https ? "pass" : "fail",
      site.https ? "The website is served over HTTPS." : "The website is not served over HTTPS.",
      "REVENUE",
      "Serve the site over HTTPS and 301-redirect all HTTP requests to HTTPS."
    ),
    check(
      "site-title",
      "Title tag",
      pctRange(site.title, 15, 65),
      site.title
        ? `Title is ${String(site.title).trim().length} characters: "${site.title.trim()}".`
        : "The page has no <title> tag.",
      "REVENUE",
      "Write a unique title tag under 65 characters: primary service + city + brand (e.g. \"Emergency Plumber Austin TX | Apex Plumbing\")."
    ),
    check(
      "site-meta-description",
      "Meta description",
      pctRange(site.metaDescription, 50, 160),
      site.metaDescription
        ? `Meta description is ${String(site.metaDescription).trim().length} characters.`
        : "The page has no meta description.",
      "COMPOUNDING",
      "Write a 50-160 character meta description stating the service, city and proof point."
    ),
    check(
      "site-h1",
      "Single H1",
      site.h1s.length === 1 ? "pass" : site.h1s.length === 0 ? "fail" : "warn",
      site.h1s.length === 1
        ? `Exactly one H1 found: "${site.h1s[0]}".`
        : site.h1s.length === 0
          ? "No H1 found on the page."
          : `${site.h1s.length} H1 tags found; use exactly one.`,
      "REVENUE",
      "Use exactly one H1 per page matching the primary service + city (never \"Welcome to Our Website\")."
    ),
    check(
      "site-canonical",
      "Canonical URL",
      site.canonical ? "pass" : "warn",
      site.canonical ? `Canonical set to ${site.canonical}.` : "No canonical link tag found.",
      "COMPOUNDING",
      "Add a self-referencing <link rel=\"canonical\"> on every indexable page."
    ),
    check(
      "site-viewport",
      "Mobile viewport",
      site.viewport ? "pass" : "fail",
      site.viewport ? "Viewport meta tag present." : "No viewport meta tag found (mobile rendering risk).",
      "REVENUE",
      "Add <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">."
    ),
    check(
      "site-schema",
      "LocalBusiness JSON-LD",
      site.localBusinessSchema ? "pass" : site.organizationSchema ? "warn" : "fail",
      site.localBusinessSchema
        ? `LocalBusiness schema present${site.schemas.length ? ` (${site.schemas.join(", ")})` : ""}.`
        : site.organizationSchema
          ? `Only Organization schema found (${site.schemas.join(", ")}); add a LocalBusiness/industry subtype.`
          : "No LocalBusiness or Organization JSON-LD found.",
      "REVENUE",
      "Add validated LocalBusiness (or exact industry subtype) JSON-LD with name, address, phone, geo, hours and sameAs URLs."
    ),
  ];

  if (site.localBusinessSchema || site.organizationSchema) {
    const hasAddr = Boolean(site.schemaAddress);
    const hasPhone = Boolean(site.schemaPhone);
    checks.push(
      check(
        "site-schema-nap",
        "Schema NAP complete",
        hasAddr && hasPhone ? "pass" : hasAddr || hasPhone ? "warn" : "fail",
        hasAddr && hasPhone
          ? "Schema includes both address and telephone."
          : `Schema is missing ${[!hasAddr ? "address" : "", !hasPhone ? "telephone" : ""].filter(Boolean).join(" and ")}.`,
        "REVENUE",
        "Populate the LocalBusiness schema with the exact canonical address and local phone number."
      )
    );
  }

  if (evidence.cwv) {
    const cwv = evidence.cwv;
    checks.push(
      check(
        "site-cwv-performance",
        "Mobile performance score",
        cwv.performanceScore >= 50 ? "pass" : cwv.performanceScore >= 30 ? "warn" : "fail",
        `Lighthouse mobile performance ${Math.round(cwv.performanceScore)}/100${cwv.fieldCategory ? ` (field data: ${cwv.fieldCategory})` : ""}.`,
        "COMPOUNDING",
        "Cut render-blocking JS/CSS, compress and serve responsive images, and set long-lived cache headers."
      )
    );
    if (cwv.lcpSeconds >= 0) {
      checks.push(
        check(
          "site-cwv-lcp",
          "LCP under 2.5s",
          cwv.lcpSeconds <= 2.5 ? "pass" : cwv.lcpSeconds <= 4 ? "warn" : "fail",
          `Largest Contentful Paint ${cwv.lcpSeconds.toFixed(2)}s.`,
          "COMPOUNDING",
          "Optimise the hero image/fonts: preload the LCP element, serve AVIF/WebP, and remove render-blocking scripts."
        )
      );
    }
    if (cwv.cls >= 0) {
      checks.push(
        check(
          "site-cwv-cls",
          "CLS under 0.1",
          cwv.cls <= 0.1 ? "pass" : cwv.cls <= 0.25 ? "warn" : "fail",
          `Cumulative Layout Shift ${cwv.cls.toFixed(3)}.`,
          "COMPOUNDING",
          "Set explicit width/height on media, reserve space for embeds, and avoid injecting content above existing content."
        )
      );
    }
  } else {
    checks.push(
      info(
        "site-cwv",
        "Core Web Vitals",
        "Not measured — Google PageSpeed Insights did not respond in time. Re-run or test at pagespeed.web.dev."
      )
    );
  }

  return checks;
}

function buildOnPageChecks(evidence: AuditEvidence, site: WebsiteSignals): AuditCheck[] {
  if (!site.reachable) {
    return [
      check(
        "onpage-site",
        "On-page signals readable",
        "fail",
        "The website could not be read, so on-page local signals (city, NAP, titles) cannot be verified.",
        "FATAL",
        "Get the website online and reachable, then re-run the audit."
      ),
    ];
  }

  const { gbp } = evidence;
  const city = evidence.city;
  const cityToken = primaryCityToken(city);
  const hasCity = hasMeaningfulCity(city);
  const titleH1 = normalizeText(
    [site.title || "", ...(site.h1s || [])].join(" ")
  );
  const checks: AuditCheck[] = [];

  if (hasCity) {
    checks.push(
      check(
        "onpage-city-title",
        "City in title or H1",
        titleH1.includes(cityToken) ? "pass" : "fail",
        titleH1.includes(cityToken)
          ? `"${cityToken}" appears in the title/H1.`
          : `The city "${cityToken}" does not appear in the title or H1.`,
        "REVENUE",
        `Put the primary service + ${cityToken} in the title tag and single H1 (e.g. "${gbp.primaryCategory || "Service"} ${cityToken} | ${evidence.requestedName}").`
      ),
      check(
        "onpage-city-body",
        "City mentioned in page copy",
        site.bodyMentionsCity ? "pass" : "fail",
        site.bodyMentionsCity
          ? `The page mentions the city ${site.cityMentions} time(s).`
          : `The page copy never mentions "${cityToken}".`,
        "REVENUE",
        "Work the city and real served neighbourhoods naturally into the opening 80-120 words, service sections and FAQs."
      )
    );
  }

  checks.push(
    check(
      "onpage-name-title",
      "Business name in title or H1",
      textMentionsBusiness(titleH1, evidence.requestedName) ? "pass" : "warn",
      textMentionsBusiness(titleH1, evidence.requestedName)
        ? "The business name appears in the title/H1."
        : "The business name does not appear in the title or H1.",
      "COMPOUNDING",
      "Include the brand name in the title tag so entity and brand signals match the Google Business Profile."
    )
  );

  if (gbp.phone) {
    checks.push(
      check(
        "onpage-phone-visible",
        "Phone visible on website",
        site.bodyMentionsPhone ? "pass" : "fail",
        site.bodyMentionsPhone
          ? "The Google Business Profile phone number appears on the website."
          : "The profile phone number does not appear in the website HTML.",
        "REVENUE",
        "Show the same local area-code phone number in crawlable text (header/footer/contact block), not inside an image."
      )
    );
  }

  if (gbp.address) {
    checks.push(
      check(
        "onpage-address-visible",
        "Address visible on website",
        site.bodyMentionsAddress ? "pass" : "warn",
        site.bodyMentionsAddress
          ? "The street address appears on the website."
          : "The Google Business Profile street address was not found in the page text.",
        "REVENUE",
        "Publish the exact canonical street address in crawlable HTML and match punctuation with the Google Business Profile."
      )
    );
  }

  const hasSchemaNap = Boolean(site.schemaAddress || site.schemaPhone);
  if (hasSchemaNap) {
    const comparePhone = Boolean(gbp.phone);
    const compareAddr = Boolean(gbp.address);
    const phoneOk = comparePhone ? phonesMatch(site.schemaPhone, gbp.phone) : true;
    const addrOk = compareAddr ? addressesMatch(site.schemaAddress, gbp.address) : true;
    const comparable = comparePhone || compareAddr;
    const allOk = comparable && phoneOk && addrOk;
    const anyOk = (comparePhone && phoneOk) || (compareAddr && addrOk);
    checks.push(
      check(
        "onpage-nap-schema",
        "Schema NAP matches Google Business Profile",
        allOk ? "pass" : anyOk || !comparable ? "warn" : "fail",
        !comparable
          ? "The profile has no phone or address to compare against the schema."
          : `${comparePhone ? (phoneOk ? "Schema phone matches" : "Schema phone differs from the profile") : "Profile phone missing"}; ${compareAddr ? (addrOk ? "schema address matches" : "schema address differs from the profile") : "profile address missing"}.`,
        "REVENUE",
        "Copy the exact canonical NAP (name, address, local phone) from the Google Business Profile into the LocalBusiness schema and site footer."
      )
    );
  } else {
    checks.push(
      check(
        "onpage-nap-schema",
        "Schema NAP matches Google Business Profile",
        "fail",
        "No schema address or phone found to compare with the Google Business Profile.",
        "REVENUE",
        "Add LocalBusiness JSON-LD with the exact canonical address and phone, matching the profile character-for-character."
      )
    );
  }

  checks.push(
    check(
      "onpage-near-me",
      "\"Near me\" / local intent copy",
      site.nearMeIntent ? "pass" : "warn",
      site.nearMeIntent
        ? "The page contains natural near-me / near-you location copy."
        : "No natural \"near me\" / \"near you\" / \"nearby\" language found.",
      "COMPOUNDING",
      "Add one natural proximity sentence (e.g. \"Looking for a [service] near you in [city]?\") without keyword stuffing."
    ),
    check(
      "onpage-location-links",
      "Location/service pages linked",
      site.cityLocationLinks >= 1 ? "pass" : "fail",
      site.cityLocationLinks >= 1
        ? `${site.cityLocationLinks} internal link(s) point to service or location pages.`
        : "No service or location links found in the homepage HTML.",
      "REVENUE",
      "Link to dedicated service and Service x City pages from the header/footer/nav within 3 clicks of the homepage."
    )
  );

  return checks;
}

function buildOffPageChecks(evidence: AuditEvidence): AuditCheck[] {
  const { gbp } = evidence;
  const requested = evidence.requestedName.trim();
  const city = evidence.city.trim();
  const hasCity = hasMeaningfulCity(city);
  const where = hasCity ? ` in ${city}` : "";

  if (!gbp.found) {
    return [
      check(
        "gbp-found",
        "Google Business Profile found",
        "fail",
        `No Google Maps listing was found for "${requested}"${where}.`,
        "FATAL",
        "Claim or create a verified Google Business Profile at a real, visible office address matching your legal business name. Until that listing exists the Map Pack cannot rank you."
      ),
      info(
        "gbp-other",
        "Other GBP checks",
        "Category, address, phone, hours, photos and review checks are blocked until a live profile is found."
      ),
    ];
  }

  if (!businessNamesMatch(requested, gbp.name || "")) {
    return [
      check(
        "gbp-found",
        "Google Business Profile found",
        "pass",
        `Found a Google Maps listing: "${gbp.name}".`
      ),
      check(
        "gbp-name-match",
        "Profile name matches business",
        "fail",
        `Google Maps returned "${gbp.name}" for "${requested}"${where} — a different business name.`,
        "FATAL",
        "Disambiguate the entity: align the Google Business Profile name with the real legal/DBA name and build matching website, schema and citation signals so Maps stops routing customers to the competitor."
      ),
      info(
        "gbp-other",
        "Other GBP checks",
        "Fix the name/entity mismatch first; category, address, review and citation work should target the correct listing."
      ),
    ];
  }

  const statusOk = !gbp.status || gbp.status === "OPERATIONAL";
  const checks: AuditCheck[] = [
    check(
      "gbp-found",
      "Google Business Profile found",
      "pass",
      `Google Maps listing found: "${gbp.name || requested}"${gbp.address ? ` (${gbp.address})` : ""}.`
    ),
    check(
      "gbp-operational",
      "Profile operational",
      statusOk ? "pass" : "fail",
      statusOk
        ? (gbp.status === "OPERATIONAL"
          ? "The profile is marked operational on Google Maps."
          : "Listing is visible on Google Maps (operational status not exposed by this public lookup).")
        : `The profile is marked ${humanizeStatus(gbp.status)} on Google Maps.`,
      "FATAL",
      "Restore the profile to OPERATIONAL (revert an incorrect name/address edit, then appeal with signage and registration proof if suspended)."
    ),
    check(
      "gbp-primary-category",
      "Primary category set",
      gbp.primaryCategory ? "pass" : "fail",
      gbp.primaryCategory
        ? `Primary category: ${gbp.primaryCategory}.`
        : "No primary category was returned for the profile.",
      "REVENUE",
      "Mirror the exact primary category used by the top 1-3 Map Pack leaders for the primary money keyword, then add 2-5 relevant secondary categories."
    ),
    check(
      "gbp-address",
      "Visible street address",
      gbp.address ? "pass" : "fail",
      gbp.address
        ? `Address: ${gbp.address}.`
        : "No street address is shown on the profile (hidden service-area business or incomplete).",
      "FATAL",
      "Show a real, visible address (a home-based SAB can display the building street address without the unit number; otherwise rent a small central office). Hidden addresses rank ~10x harder in competitive cities."
    ),
    check(
      "gbp-phone",
      "Phone number on profile",
      gbp.phone ? "pass" : "fail",
      gbp.phone ? `Phone: ${gbp.phone}.` : "No phone number returned on the profile.",
      "REVENUE",
      "Add a local area-code phone number as the primary contact on the Google Business Profile."
    ),
    check(
      "gbp-website",
      "Website linked on profile",
      gbp.website ? "pass" : "fail",
      gbp.website ? `Website linked: ${gbp.website}.` : "No website URL is linked to the profile.",
      "REVENUE",
      "Add the canonical https:// website URL (or the dedicated city location page for multi-location businesses)."
    ),
    check(
      "gbp-hours",
      "Opening hours set",
      gbp.hasHours ? "pass" : "fail",
      gbp.hasHours
        ? "Opening hours are listed on the profile."
        : "No opening hours returned on the profile.",
      "REVENUE",
      "Add exact opening hours plus upcoming holiday hours — Map Pack visibility dips while a profile shows as closed."
    ),
    check(
      "gbp-photos",
      "Profile photos",
      gbp.photosCount > 0 ? "pass" : "fail",
      gbp.photosCount > 0
        ? `${gbp.photosCount}+ photo(s) returned for the profile.`
        : "No photos returned for the profile.",
      "REVENUE",
      "Upload 10+ real photos: logo, cover, exterior signage, interior, team and completed work; add a few fresh photos every month."
    ),
    check(
      "gbp-description",
      "Business description",
      gbp.hasDescription ? "pass" : "warn",
      gbp.hasDescription
        ? "Business description present."
        : "No business description returned on the profile.",
      "COMPOUNDING",
      "Write a 750-character description weaving in primary services, city, served neighbourhoods and your differentiator."
    ),
  ];

  if (hasCity) {
    checks.push(
      check(
        "gbp-city-match",
        "Profile located in searched city",
        gbp.cityMatch ? "pass" : "warn",
        gbp.cityMatch
          ? `The returned address mentions ${primaryCityToken(city)}.`
          : `The returned address does not mention "${primaryCityToken(city)}" — verify the pin and the location searched.`,
        "REVENUE",
        "Confirm the pin sits inside the target city's searcher core; update the address or run the search with the correct city."
      )
    );
  }

  const rating = typeof gbp.rating === "number" ? gbp.rating : null;
  const reviews = typeof gbp.reviewCount === "number" ? gbp.reviewCount : 0;
  checks.push(
    check(
      "gbp-rating",
      "Rating at or above 4.0",
      rating !== null && rating >= 4 ? "pass" : rating !== null && rating >= 3.5 ? "warn" : "fail",
      rating !== null
        ? `${rating.toFixed(1)}★ from ${reviews} review(s) (target 4.0★+; 55% of people refuse to call under 4.0★).`
        : "No rating yet — the profile has no reviews.",
      "REVENUE",
      "Run the review ask after every completed job, reply to 100% of reviews within 8 hours, and ask happy customers to mention the service + city."
    ),
    check(
      "gbp-reviews",
      "Review count & velocity",
      reviews >= 50 ? "pass" : reviews >= 10 ? "warn" : "fail",
      `${reviews} review(s) returned (10+ is the trust floor; 50+ is strong; active metros add 10-30 new reviews/month).`,
      "REVENUE",
      "Get 10+ reviews immediately, then sustain 10-30/month with direct review links, QR codes on invoices/receipts and staff incentives (never pay customers for 5-star reviews)."
    )
  );

  return checks;
}

function buildContentChecks(evidence: AuditEvidence, site: WebsiteSignals): AuditCheck[] {
  if (!site.reachable) {
    return [
      check(
        "content-readable",
        "Local content readable",
        "fail",
        "The website could not be read, so local content signals cannot be verified.",
        "REVENUE",
        "Bring the website online before planning Service x City content."
      ),
    ];
  }

  const hasCity = hasMeaningfulCity(evidence.city);
  const checks: AuditCheck[] = [];

  if (hasCity) {
    checks.push(
      check(
        "content-city-mentions",
        "City appears in page copy",
        site.cityMentions >= 2 ? "pass" : site.cityMentions === 1 ? "warn" : "fail",
        site.cityMentions > 0
          ? `The city is mentioned ${site.cityMentions} time(s) in the page text.`
          : "The city is never mentioned in the page copy.",
        "REVENUE",
        `Mention ${primaryCityToken(evidence.city)} plus real served suburbs in the hero, service sections and FAQs — naturally, not as a keyword list.`
      )
    );
  }

  checks.push(
    check(
      "content-location-pages",
      "Service x City page architecture",
      site.cityLocationLinks >= 1 ? "pass" : "fail",
      site.cityLocationLinks >= 1
        ? `${site.cityLocationLinks} internal link(s) to service/location pages detected.`
        : "No links to service or location pages found on the homepage.",
      "REVENUE",
      "Build one dedicated page per distinct-SERP service x real served city/suburb, hub-and-spoke linked (no mass spam pages for unserved towns)."
    ),
    check(
      "content-internal-links",
      "Internal linking depth",
      site.internalLinkCount >= 5 ? "pass" : site.internalLinkCount >= 1 ? "warn" : "fail",
      `${site.internalLinkCount} internal link(s) found on the homepage.`,
      "COMPOUNDING",
      "Link core services, city hubs and suburbs within 3 clicks of the homepage using descriptive anchor text."
    ),
    check(
      "content-body-depth",
      "Useful page content depth",
      site.bodyWordCount >= 300 ? "pass" : site.bodyWordCount >= 100 ? "warn" : "fail",
      `${site.bodyWordCount} words of visible body copy on the homepage.`,
      "COMPOUNDING",
      "Add real service detail, pricing ranges, turnaround times, neighbourhood landmarks and cost FAQs (match top-3 competitors x 1.2 for city pages)."
    )
  );

  return checks;
}

function buildPackChecks(evidence: AuditEvidence): AuditCheck[] {
  const { gbp } = evidence;
  const match = !gbp.found
    ? "GHOST"
    : businessNamesMatch(evidence.requestedName, gbp.name || "")
      ? "VERIFIED"
      : "MISMATCH";
  const hasCity = hasMeaningfulCity(evidence.city);
  const reviews = typeof gbp.reviewCount === "number" ? gbp.reviewCount : 0;
  const rating = typeof gbp.rating === "number" ? gbp.rating : null;
  const titleH1BodyCity =
    evidence.website.reachable &&
    (!hasCity || evidence.website.bodyMentionsCity || evidence.website.cityMentions > 0);

  const checks: AuditCheck[] = [
    check(
      "pack-entity",
      "Entity verified in Google Maps",
      match === "VERIFIED" && gbp.status !== "CLOSED_TEMPORARILY" && gbp.status !== "CLOSED_PERMANENTLY"
        ? "pass"
        : "fail",
      match === "VERIFIED"
        ? `"${gbp.name}" matches the requested business in Google Maps.`
        : match === "MISMATCH"
          ? `Google Maps returns "${gbp.name}" instead of "${evidence.requestedName}".`
          : `No Google Maps entity found for "${evidence.requestedName}".`,
      "FATAL",
      match === "GHOST"
        ? "Create and verify the Google Business Profile first."
        : match === "MISMATCH"
          ? "Align the Google Business Profile name, website and schema with the real business name so Maps stops returning a competitor."
          : "Fix the profile status so the listing is operational."
    ),
    check(
      "pack-relevance",
      "Relevance signals (category + city + schema)",
      gbp.primaryCategory && titleH1BodyCity ? "pass" : gbp.primaryCategory || titleH1BodyCity ? "warn" : "fail",
      gbp.primaryCategory && titleH1BodyCity
        ? `Category "${gbp.primaryCategory}" plus city-relevant website content detected.`
        : "Category, city content or LocalBusiness signals are incomplete.",
      "REVENUE",
      "Match the top-3 Map Pack category, add LocalBusiness schema, and put the primary service + city in the title/H1/copy."
    ),
    check(
      "pack-prominence",
      "Prominence signals (reviews + rating)",
      rating !== null && rating >= 4 && reviews >= 50
        ? "pass"
        : rating !== null && rating >= 4 && reviews >= 10
          ? "warn"
          : "fail",
      rating !== null
        ? `${rating.toFixed(1)}★ from ${reviews} review(s); prominence benchmark is 4.0★+ with 50+ reviews and steady 30-day velocity.`
        : "No rating/review data returned from Google Maps.",
      "REVENUE",
      "Drive 10-30 new reviews/month with the exact service + city phrasing, reply to every review within 8 hours, and never buy cheap global reviews."
    ),
    info(
      "pack-proximity",
      "Proximity (geo-grid)",
      "Not measured from public data — proximity depends on search-location distance from the pin. Run a 9x9 or 13x13 geo-grid scan from the GBP share link on the same weekday/hour during open hours (LocalRank)."
    ),
    info(
      "pack-citations",
      "Indexed citations benchmark",
      "Not measured here — quote the #1 Map Pack leader's phone number on Google to count indexed citations, then build past the leader with an indexed canonical-NAP ladder."
    ),
  ];

  return checks;
}

function buildAiChecks(evidence: AuditEvidence, site: WebsiteSignals): AuditCheck[] {
  const { gbp } = evidence;
  const checks: AuditCheck[] = [];

  if (!site.reachable) {
    checks.push(
      check(
        "ai-readable",
        "AI-citable website signals",
        "fail",
        "The website could not be read, so structured data and AI-crawler access cannot be verified.",
        "REVENUE",
        "Get the website reachable, then add LocalBusiness/FAQ schema and publish an llms.txt."
      )
    );
  } else {
    checks.push(
      check(
        "ai-local-schema",
        "AI-readable LocalBusiness entity",
        site.localBusinessSchema ? "pass" : site.organizationSchema ? "warn" : "fail",
        site.localBusinessSchema
          ? "LocalBusiness JSON-LD is present for AI engines to cite."
          : site.organizationSchema
            ? "Only generic Organization schema found — add LocalBusiness/industry subtype."
            : "No LocalBusiness structured data found.",
        "REVENUE",
        "Add validated LocalBusiness JSON-LD with NAP, geo, hours, priceRange and sameAs URLs so AI answers can verify the entity."
      ),
      check(
        "ai-faq-schema",
        "FAQ / pricing schema",
        site.hasFaqSchema ? "pass" : "warn",
        site.hasFaqSchema
          ? "FAQPage schema found."
          : "No FAQPage schema found — AI Mode in Maps and LLMs lean on structured cost/service Q&As.",
        "COMPOUNDING",
        "Add a crawlable FAQ block + FAQPage schema answering \"How much does [service] cost in [city]?\" and turnaround questions."
      ),
      check(
        "ai-llms-txt",
        "llms.txt present",
        site.hasLlmsTxt ? "pass" : "warn",
        site.hasLlmsTxt
          ? "llms.txt found at the site root."
          : "No llms.txt found at the site root (optional AEO asset).",
        "COMPOUNDING",
        "Publish /llms.txt listing your services, locations, key page URLs and business summary for AI crawlers."
      ),
      check(
        "ai-crawlers",
        "AI crawlers allowed",
        !site.robotsFetched ? "warn" : site.blocksAiBots ? "warn" : "pass",
        !site.robotsFetched
          ? "robots.txt could not be fetched — verify AI crawler access manually."
          : site.blocksAiBots
            ? `robots.txt blocks AI crawlers: ${site.blockedAiBots.join(", ")}.`
            : "robots.txt does not block AI crawlers.",
        "REVENUE",
        "If you want AI recommendations, remove Disallow: / rules for OAI-SearchBot, GPTBot, PerplexityBot and Google-Extended (unless you are intentionally opting out)."
      )
    );
  }

  const comparePhone = Boolean(gbp.phone);
  const compareAddr = Boolean(gbp.address);
  const phoneOk = comparePhone ? phonesMatch(site.schemaPhone, gbp.phone) : true;
  const addrOk = compareAddr ? addressesMatch(site.schemaAddress, gbp.address) : true;
  const comparable = comparePhone || compareAddr;
  checks.push(
    check(
      "ai-nap-consistency",
      "Cross-engine NAP consistency",
      comparable && phoneOk && addrOk ? "pass" : (comparePhone && phoneOk) || (compareAddr && addrOk) || !comparable ? "warn" : "fail",
      comparable && phoneOk && addrOk
        ? "Schema NAP matches the Google Business Profile for AI verification."
        : "Schema NAP does not fully match the Google Business Profile; AI engines see conflicting entity data.",
      "REVENUE",
      "Use one canonical Master NAP string everywhere: GBP, LocalBusiness schema, website footer, BBB, Yelp, Bing Places, Apple Business Connect and Facebook."
    ),
    gbp.found
      ? check(
          "ai-kgmid",
          "Knowledge Graph entity (KGMID)",
          evidence.kgmid?.kgmid ? "pass" : "warn",
          evidence.kgmid?.kgmid
            ? `Resolved Knowledge Graph ID /g/${evidence.kgmid.kgmid}${evidence.kgmid.name ? ` (${evidence.kgmid.name})` : ""}.`
            : `KGMID not resolved (source: ${evidence.kgmid?.source || "unavailable"}).`,
          "COMPOUNDING",
          "Strengthen entity signals: consistent NAP citations, Organization/LocalBusiness sameAs links, and an About page with the same legal name and address."
        )
      : info(
          "ai-kgmid",
          "Knowledge Graph entity (KGMID)",
          "No Google Maps entity to resolve a KGMID against yet."
        )
  );

  return checks;
}

function buildAnalyticsChecks(): AuditCheck[] {
  return [
    info(
      "analytics-gbp-insights",
      "GBP Insights",
      "Requires Manager access to the Google Business Profile — pull calls, direction requests, profile views and messages monthly."
    ),
    info(
      "analytics-geo-grid",
      "Geo-grid tracking",
      "Requires LocalRank (or LocalSEO.to): run 9x9/13x13 scans on the same weekday/hour during open hours and read central pins, not just the average."
    ),
    info(
      "analytics-roi",
      "Local ROI",
      "Connect Google Search Console, GA4 and call tracking to tie leads, calls and revenue to the local pages."
    ),
    info(
      "analytics-review-ops",
      "Review reply & velocity ops",
      "Requires GBP access — verify 100% owner replies within 8 hours and 10-30 new reviews/month in competitive metros."
    ),
  ];
}

export function scoreLocalAudit(evidence: AuditEvidence): LocalAuditResult {
  const requested = String(evidence.requestedName || "").trim();
  const city = String(evidence.city || "").trim();
  const { gbp, website: site } = evidence;

  const match: AuditMatch = !gbp.found
    ? "GHOST"
    : businessNamesMatch(requested, gbp.name || "")
      ? "VERIFIED"
      : "MISMATCH";

  const pillars: AuditPillar[] = [
    pillar("technical", buildTechnicalChecks(evidence, site)),
    pillar("onpage", buildOnPageChecks(evidence, site)),
    pillar("offpage", buildOffPageChecks(evidence)),
    pillar("content", buildContentChecks(evidence, site)),
    pillar("pack", buildPackChecks(evidence)),
    pillar("ai", buildAiChecks(evidence, site)),
    pillar("analytics", buildAnalyticsChecks()),
  ];

  let weighted = 0;
  let weightTotal = 0;
  for (const p of pillars) {
    if (p.score !== null && p.weight > 0) {
      weighted += p.score * p.weight;
      weightTotal += p.weight;
    }
  }
  let score = weightTotal > 0 ? Math.round(weighted / weightTotal) : 0;
  if (match === "MISMATCH") score = 0;
  else if (match === "GHOST") score = Math.min(score, 25);

  const allChecks = pillars.flatMap((p) => p.checks);
  const actionable = allChecks
    .filter((c) => (c.status === "fail" || c.status === "warn") && c.tier)
    .map<AuditFix>((c) => ({
      tier: c.tier as AuditTier,
      id: c.id,
      title: c.label,
      detail: c.fix || c.detail,
    }));
  actionable.sort((a, b) => TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier));
  // Preserve check order inside each tier.
  const fixes: AuditFix[] = [];
  for (const tier of TIER_ORDER) {
    for (const fix of actionable) if (fix.tier === tier) fixes.push(fix);
  }
  // De-duplicate fixes with the same title (some checks appear in two pillars).
  const seen = new Set<string>();
  const uniqueFixes = fixes.filter((f) => {
    const key = f.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  const fatal = uniqueFixes.find((f) => f.tier === "FATAL");
  const revenue = uniqueFixes.find((f) => f.tier === "REVENUE");
  const firstFix = uniqueFixes[0];

  // ---- Blunt verdict (never a score-only summary) ----
  let verdict: string;
  if (match === "MISMATCH") {
    verdict = `TRAFFIC HIJACK: Google Maps returns "${gbp.name}" for "${requested}"${hasMeaningfulCity(city) ? ` in ${city}` : ""}. High-intent customers are being routed to a different business until the name and entity match.`;
  } else if (match === "GHOST") {
    verdict = `GHOST: Google Maps has no listing for "${requested}"${hasMeaningfulCity(city) ? ` in ${city}` : ""}. Nothing else moves the Map Pack until a verified, visible Google Business Profile is live.`;
  } else if (gbp.status && gbp.status !== "OPERATIONAL") {
    verdict = `"${gbp.name}" is marked ${humanizeStatus(gbp.status)} on Google Maps. Fix the profile status before any other local SEO work.`;
  } else if (fatal) {
    verdict = `${fatal.title} is the blocker: ${fatal.detail}`;
  } else if (revenue) {
    verdict = `"${gbp.name}" is live on Google Maps, but the biggest revenue leak is ${revenue.title.toLowerCase()}: ${revenue.detail}`;
  } else {
    verdict = `"${gbp.name}" has a solid local foundation — keep review velocity at 10-30/month and re-check the geo-grid monthly.`;
  }

  // ---- Plain-language summary ----
  const gbpLine =
    match === "GHOST"
      ? "No Google Business Profile was found in Google Maps."
      : match === "MISMATCH"
        ? `Google Maps returned "${gbp.name}" instead of the requested business — a name mismatch that sends customers to a competitor.`
        : `Profile found: "${gbp.name}"${gbp.primaryCategory ? `, ${gbp.primaryCategory}` : ""}${typeof gbp.rating === "number" ? `, ${gbp.rating.toFixed(1)}★ from ${gbp.reviewCount || 0} reviews` : ", no reviews yet"}.`;

  const siteLine = !site.url
    ? "No website is linked to the profile and none was provided."
    : !site.reachable
      ? `The website ${site.url} could not be fetched.`
      : `Website ${site.url} is reachable (${site.https ? "HTTPS" : "no HTTPS"}); ${site.localBusinessSchema ? "LocalBusiness schema present" : site.organizationSchema ? "only Organization schema found" : "no LocalBusiness schema"}; ${site.schemas.length ? `detected ${site.schemas.join(", ")}` : "no JSON-LD detected"}.`;

  const summaryParts = [gbpLine, siteLine];
  if (firstFix) {
    summaryParts.push(
      `Top priority (${firstFix.tier}): ${firstFix.title} — ${firstFix.detail}`
    );
  }
  const summary = summaryParts.join(" ");

  // ---- Key findings (truths) ----
  const truths: string[] = [];

  if (match === "GHOST") {
    truths.push(`Google Business Profile: NOT FOUND — no Google Maps listing was returned for "${requested}"${hasMeaningfulCity(city) ? ` in ${city}` : ""}.`);
  } else if (match === "MISMATCH") {
    truths.push(`Google Business Profile: NAME MISMATCH — Google Maps returned "${gbp.name}" for "${requested}". Customers searching your name are being shown a different business.`);
  } else {
    truths.push(
      `Google Business Profile: VERIFIED — "${gbp.name}"${gbp.primaryCategory ? ` (${gbp.primaryCategory})` : ""}, ${gbp.status ? humanizeStatus(gbp.status) : "status unknown"}, ${gbp.address ? `address on file` : "address hidden"}, ${gbp.phone ? "phone on file" : "no phone"}, ${gbp.website ? "website linked" : "no website linked"}.`
    );
  }

  if (gbp.found && match === "VERIFIED") {
    const rating = typeof gbp.rating === "number" ? gbp.rating : null;
    const reviews = typeof gbp.reviewCount === "number" ? gbp.reviewCount : 0;
    truths.push(
      rating !== null
        ? `Reviews: ${rating.toFixed(1)}★ from ${reviews} review(s) — ${reviews >= 50 ? "strong prominence" : reviews >= 10 ? "above the 10-review trust floor; sustain 10-30 new reviews/month" : "below the 10-review trust floor; 30-day review velocity is the #1 Maps lever"}.`
        : "Reviews: no rating or reviews yet — the 10-review trust floor and steady 30-day velocity are the first Map Pack levers."
    );
  }

  truths.push(
    site.reachable
      ? `Website: ${site.https ? "HTTPS" : "no HTTPS"}, title ${site.title ? `"${site.title}" (${site.title.trim().length} chars)` : "missing"}, ${site.metaDescription ? "meta description present" : "no meta description"}, ${site.h1s.length} H1 tag(s), ${site.localBusinessSchema ? "LocalBusiness schema present" : site.organizationSchema ? "only Organization schema (no LocalBusiness)" : "no LocalBusiness schema"}.`
      : site.url
        ? `Website: ${site.url} could not be fetched.`
        : "Website: no website linked on the profile and none provided."
  );

  if (site.reachable) {
    const schemaNap = site.schemaPhone || site.schemaAddress;
    if (schemaNap) {
      const phoneOk = gbp.phone ? phonesMatch(site.schemaPhone, gbp.phone) : false;
      const addrOk = gbp.address ? addressesMatch(site.schemaAddress, gbp.address) : false;
      truths.push(
        `NAP consistency: schema ${phoneOk && addrOk ? "matches" : phoneOk || addrOk ? "partially matches" : "does not match"} the Google Business Profile${gbp.phone ? ` (phone ${phonesMatch(site.schemaPhone, gbp.phone) ? "matches" : "differs"})` : ""}${gbp.address ? ` (address ${addressesMatch(site.schemaAddress, gbp.address) ? "matches" : "differs"})` : ""}.`
      );
    } else {
      truths.push("NAP consistency: no LocalBusiness schema NAP was found to verify against the profile.");
    }

    truths.push(
      `AI search readiness: ${site.schemas.length ? site.schemas.join(", ") : "no JSON-LD schemas"}, ${site.hasFaqSchema ? "FAQPage schema present" : "no FAQPage schema"}, ${site.hasLlmsTxt ? "llms.txt found" : "no llms.txt"}, ${!site.robotsFetched ? "robots.txt unavailable" : site.blocksAiBots ? `robots.txt blocks ${site.blockedAiBots.join(", ")}` : "AI crawlers allowed"}.`
    );
  }

  truths.push(
    "Not measurable from public data: geo-grid proximity, indexed citation count, review-reply rate, 30-day review velocity and GBP Insights — these require LocalRank + Google Business Profile Manager access."
  );

  return { score, match, verdict, summary, truths, pillars, fixes: uniqueFixes };
}
