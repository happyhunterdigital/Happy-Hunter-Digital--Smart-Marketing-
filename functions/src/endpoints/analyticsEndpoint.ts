import { onCall, HttpsError } from "firebase-functions/v2/https";
import axios from "axios";

// ── PostHog ─────────────────────────────────────────────────────────
const POSTHOG_KEY = process.env.POSTHOG_API_KEY || "";
const POSTHOG_HOST = process.env.POSTHOG_HOST || "https://us.i.posthog.com";
const POSTHOG_PROJECT_ID = process.env.POSTHOG_PROJECT_ID || "";

// ── Sentry ──────────────────────────────────────────────────────────
const SENTRY_TOKEN = process.env.SENTRY_AUTH_TOKEN || "";
const SENTRY_ORG = process.env.SENTRY_ORG || "";
const SENTRY_PROJECT = process.env.SENTRY_PROJECT || "";

// ── Google Analytics 4 ──────────────────────────────────────────────
import { GoogleAuth } from "google-auth-library";
const GA_SERVICE_ACCOUNT = process.env.GA_SERVICE_ACCOUNT || "";
const GA_PROPERTY_ID = process.env.GA_PROPERTY_ID || "";

/**
 * PostHog insights proxy.
 * Secrets: firebase functions:secrets:set POSTHOG_API_KEY POSTHOG_PROJECT_ID
 */
export const getPostHogMetrics = onCall(
  {
    region: "us-central1",
    secrets: ["POSTHOG_API_KEY", "POSTHOG_PROJECT_ID"],
  },
  async (request) => {
    if (!POSTHOG_KEY || !POSTHOG_PROJECT_ID) {
      return {
        configured: false,
        error:
          "PostHog not configured. Run: firebase functions:secrets:set POSTHOG_API_KEY POSTHOG_PROJECT_ID",
      };
    }
    try {
      const res = await axios.get(
        `${POSTHOG_HOST}/api/projects/${POSTHOG_PROJECT_ID}/insights/`,
        {
          headers: { Authorization: `Bearer ${POSTHOG_KEY}` },
          timeout: 15000,
        }
      );
      return { configured: true, provider: "posthog", data: res.data };
    } catch (err: any) {
      throw new HttpsError(
        "internal",
        `PostHog fetch failed: ${err?.message || err}`
      );
    }
  }
);

/**
 * Sentry issues proxy.
 * Secrets: firebase functions:secrets:set SENTRY_AUTH_TOKEN SENTRY_ORG SENTRY_PROJECT
 */
export const getSentryMetrics = onCall(
  {
    region: "us-central1",
    secrets: ["SENTRY_AUTH_TOKEN", "SENTRY_ORG", "SENTRY_PROJECT"],
  },
  async (request) => {
    if (!SENTRY_TOKEN || !SENTRY_ORG || !SENTRY_PROJECT) {
      return {
        configured: false,
        error:
          "Sentry not configured. Run: firebase functions:secrets:set SENTRY_AUTH_TOKEN SENTRY_ORG SENTRY_PROJECT",
      };
    }
    try {
      const res = await axios.get(
        `https://sentry.io/api/0/projects/${SENTRY_ORG}/${SENTRY_PROJECT}/issues/`,
        {
          headers: { Authorization: `Bearer ${SENTRY_TOKEN}` },
          timeout: 15000,
        }
      );
      return { configured: true, provider: "sentry", data: res.data };
    } catch (err: any) {
      throw new HttpsError(
        "internal",
        `Sentry fetch failed: ${err?.message || err}`
      );
    }
  }
);

/**
 * GA4 Data API proxy.
 * Secrets: firebase functions:secrets:set GA_SERVICE_ACCOUNT GA_PROPERTY_ID
 * GA_SERVICE_ACCOUNT must be the full service-account JSON string.
 */
export const getGAMetrics = onCall(
  {
    region: "us-central1",
    secrets: ["GA_SERVICE_ACCOUNT", "GA_PROPERTY_ID"],
  },
  async (request) => {
    if (!GA_SERVICE_ACCOUNT || !GA_PROPERTY_ID) {
      return {
        configured: false,
        error:
          "GA4 not configured. Run: firebase functions:secrets:set GA_SERVICE_ACCOUNT GA_PROPERTY_ID",
      };
    }
    try {
      const auth = new GoogleAuth({
        credentials: JSON.parse(GA_SERVICE_ACCOUNT),
        scopes: ["https://www.googleapis.com/auth/analytics.readonly"],
      });
      const client = await auth.getClient();
      const token = await client.getAccessToken();
      const res = await axios.post(
        `https://analyticsdata.googleapis.com/v1beta/properties/${GA_PROPERTY_ID}:runReport`,
        {
          dateRanges: [{ startDate: "30daysAgo", endDate: "today" }],
          metrics: [
            { name: "sessions" },
            { name: "screenPageViews" },
            { name: "totalUsers" },
            { name: "bounceRate" },
          ],
          dimensions: [{ name: "date" }],
          limit: 30,
        },
        { headers: { Authorization: `Bearer ${token}` }, timeout: 15000 }
      );
      return { configured: true, provider: "ga4", data: res.data };
    } catch (err: any) {
      throw new HttpsError(
        "internal",
        `GA4 fetch failed: ${err?.message || err}`
      );
    }
  }
);
