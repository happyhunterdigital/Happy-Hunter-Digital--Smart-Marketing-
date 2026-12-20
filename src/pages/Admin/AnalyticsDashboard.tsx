import React, { useState, useEffect } from "react";
import { TrendingUp, AlertCircle, Activity, Users, Eye, Clock } from "lucide-react";
import { httpsCallable, getFunctions } from "firebase/functions";
import { functions } from "../../firebaseConfig";

type AnalyticsResult = {
  configured: boolean;
  provider?: string;
  data: any;
  error: string | null;
};

export const AnalyticsDashboard: React.FC = () => {
  const functionsInstance = functions;

  const [postHog, setPostHog] = useState<{
    loading: boolean;
    configured: boolean;
    data: any;
    error: string | null;
  }>({ loading: true, configured: false, data: null, error: null });

  const [sentry, setSentry] = useState<{
    loading: boolean;
    configured: boolean;
    data: any;
    error: string | null;
  }>({ loading: true, configured: false, data: null, error: null });

  const [ga, setGa] = useState<{
    loading: boolean;
    configured: boolean;
    data: any;
    error: string | null;
  }>({ loading: true, configured: false, data: null, error: null });

  useEffect(() => {
    const callPostHog = httpsCallable(functionsInstance, "getPostHogMetrics");
    const callSentry = httpsCallable(functionsInstance, "getSentryMetrics");
    const callGa = httpsCallable(functionsInstance, "getGAMetrics");

    let cancelled = false;

    const load = async () => {
      try {
        const ph = (await callPostHog({})).data as AnalyticsResult;
        if (!cancelled)
          setPostHog({
            loading: false,
            configured: ph.configured,
            data: ph.data,
            error: ph.error ?? null,
          });
      } catch (err: any) {
        if (!cancelled)
          setPostHog({
            loading: false,
            configured: false,
            data: null,
            error: err?.message ?? "PostHog request failed",
          });
      }

      try {
        const se = (await callSentry({})).data as AnalyticsResult;
        if (!cancelled)
          setSentry({
            loading: false,
            configured: se.configured,
            data: se.data,
            error: se.error ?? null,
          });
      } catch (err: any) {
        if (!cancelled)
          setSentry({
            loading: false,
            configured: false,
            data: null,
            error: err?.message ?? "Sentry request failed",
          });
      }

      try {
        const g4 = (await callGa({})).data as AnalyticsResult;
        if (!cancelled)
          setGa({
            loading: false,
            configured: g4.configured,
            data: g4.data,
            error: g4.error ?? null,
          });
      } catch (err: any) {
        if (!cancelled)
          setGa({
            loading: false,
            configured: false,
            data: null,
            error: err?.message ?? "GA4 request failed",
          });
      }
    };

    load();

    return () => {
      cancelled = true;
    };
  }, [functionsInstance]);

  const metricCard = (
    title: string,
    value: React.ReactNode,
    icon: React.ElementType,
    note?: string,
    variant: "default" | "muted" = "default"
  ) => (
    <div className={`bg-gray-900 border border-gray-800 rounded-2xl p-5 md:p-7 ${variant === "muted" ? "bg-gray-800/50 opacity-60" : ""}`}>
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-yellow-500 w-5 h-5 md:w-6 md:h-6 flex items-center justify-center">
            {React.createElement(icon, { className: "w-5 h-5" })}
          </span>
          <span className="text-xs font-black uppercase tracking-widest text-gray-500">{title}</span>
        </div>
      </div>
      <div className="text-3xl md:text-4xl font-black text-white mb-1">{value}</div>
      {note && (
        <p className="text-xs text-gray-500 uppercase tracking-wider">{note}</p>
      )}
    </div>
  );

  const providerPanel = (
    title: string,
    state: { loading: boolean; configured: boolean; data: any; error: string | null },
    renderData: (data: any) => React.ReactNode
  ) => {
    if (state.loading) {
      return (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 text-center">
          <Activity className="text-yellow-500 w-8 h-8 animate-spin mx-auto mb-3" />
          <p className="text-xs text-gray-500 uppercase tracking-widest">Loading {title}…</p>
        </div>
      );
    }
    if (!state.configured) {
      return (
        <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6">
          <AlertCircle className="text-yellow-500 w-6 h-6 mb-3" />
          <h3 className="text-sm font-black text-white uppercase tracking-widest mb-2">{title}</h3>
          <p className="text-xs text-gray-500 mb-3">{state.error ?? "Not configured"}</p>
          <button
            className="text-xs text-yellow-500 font-bold underline decoration-yellow-500/30 hover:decoration-yellow-500"
            onClick={() => navigator.clipboard.writeText(state.error ?? "")}
          >
            Copy setup command
          </button>
        </div>
      );
    }
    return (
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6">
        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4">{title}</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{renderData(state.data)}</div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-10 font-sans selection:bg-yellow-500 selection:text-black animate-fade-in">
      <div className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tighter flex items-center gap-3">
              <Eye className="text-yellow-500" size={32} /> Analytics HQ
            </h1>
            <p className="text-gray-500 text-sm mt-1 uppercase tracking-widest font-bold">
              PostHog • Sentry • Google Analytics
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mb-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {postHog.configured && postHog.data?.results
          ? postHog.data.results.slice(0, 2).map((insight: any, i: number) => (
              metricCard(
                insight.name || `PostHog ${i + 1}`,
                insight.last_run?.value ?? "–",
                TrendingUp,
                "Last 30 days"
              )
            ))
          : metricCard("PostHog", "–", TrendingUp, "Configure to see data", "muted")}
        {sentry.configured && sentry.data
          ? metricCard(
              "Sentry Issues",
              sentry.data.count ?? sentry.data.length ?? "–",
              AlertCircle,
              "Unresolved"
            )
          : metricCard("Sentry", "–", AlertCircle, "Configure to see data", "muted")}
        {ga.configured && ga.data?.reports?.[0]?.data?.rows
          ? metricCard(
              "GA4 Sessions",
              ga.data.reports[0].data.rows.reduce(
                (sum: number, row: any) => sum + Number(row.metrics?.[0]?.values?.[0] ?? 0),
                0
              ),
              Users,
              "Last 30 days"
            )
          : metricCard("GA4", "–", Users, "Configure to see data", "muted")}
        {ga.configured && ga.data?.reports?.[0]?.data?.rows
          ? metricCard(
              "GA4 Page Views",
              ga.data.reports[0].data.rows.reduce(
                (sum: number, row: any) => sum + Number(row.metrics?.[0]?.values?.[1] ?? 0),
                0
              ),
              Clock,
              "Last 30 days"
            )
          : metricCard("GA4 Page Views", "–", Clock, "Configure to see data", "muted")}
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {providerPanel("PostHog", postHog, (data) => {
          const insights = data?.results ?? [];
          return insights.map((insight: any, i: number) => (
            <div key={i} className="bg-gray-800 border border-gray-700 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-black text-white">{insight.name || "Insight"}</span>
                <span className="text-xs text-gray-500">{insight.last_run?.value ?? "–"}</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded h-2 mb-3">
                <div
                  className="bg-yellow-500 h-2 rounded"
                  style={{ width: Math.min(100, (insight.last_run?.value ?? 0) / 1000) + "%" }}
                />
              </div>
              <p className="text-xs text-gray-400">{insight.description || "No description"}</p>
            </div>
          ));
        })}
        {providerPanel("Sentry", sentry, (data) => {
          const issues = data ?? [];
          return issues.slice(0, 5).map((issue: any, i: number) => (
            <div key={i} className="bg-gray-800 border border-gray-700 rounded-xl p-4">
              <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-black text-white truncate max-w-[200px]">
                  {issue.title || "Issue"}
                </span>
                <span className="text-xs font-bold px-2 py-1 rounded bg-red-900/30 text-red-400">
                  {issue.level || "error"}
                </span>
              </div>
              <p className="text-xs text-gray-400">{issue.eventCount ?? 0} events • {issue.metadata?.type ?? ""}</p>
            </div>
          ));
        })}
        {providerPanel("Google Analytics 4", ga, (data) => {
          const report = data?.reports?.[0];
          const rows = report?.data?.rows ?? [];
          return rows.map((row: any, i: number) => (
            <div key={i} className="bg-gray-800 border border-gray-700 rounded-xl p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-black text-white">{row.dimensions?.[0] ?? "–"}</span>
                <span className="text-sm font-black text-yellow-500">
                  {row.metrics?.[0]?.values?.[0] ?? "–"}
                </span>
              </div>
              <div className="w-full bg-gray-700/50 rounded h-1.5 mb-2">
                <div
                  className="bg-green-500 h-1.5 rounded"
                  style={{ width: Math.min(100, Number(row.metrics?.[0]?.values?.[0] ?? 0)) + "%" }}
                />
              </div>
              <p className="text-xs text-gray-400">{row.metrics?.[0]?.values?.[1] ?? ""} page views</p>
            </div>
          ));
        })}
      </div>

      <div className="max-w-7xl mx-auto mt-8 border border-gray-800 rounded-2xl p-6 bg-gray-900/50">
        <h3 className="text-sm font-black text-white uppercase tracking-widest mb-3">Setup commands</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono text-gray-400">
          <div className="bg-black/40 p-3 rounded border border-gray-800">
            firebase functions:secrets:set POSTHOG_API_KEY<br />
            firebase functions:secrets:set POSTHOG_PROJECT_ID
          </div>
          <div className="bg-black/40 p-3 rounded border border-gray-800">
            firebase functions:secrets:set SENTRY_AUTH_TOKEN<br />
            firebase functions:secrets:set SENTRY_ORG<br />
            firebase functions:secrets:set SENTRY_PROJECT
          </div>
          <div className="bg-black/40 p-3 rounded border border-gray-800">
            firebase functions:secrets:set GA_SERVICE_ACCOUNT<br />
            firebase functions:secrets:set GA_PROPERTY_ID
          </div>
        </div>
        <p className="mt-3 text-xs text-gray-500">
          Deploy after adding secrets: <code className="text-yellow-500">firebase deploy --only functions</code>
        </p>
      </div>
    </div>
  );
};
