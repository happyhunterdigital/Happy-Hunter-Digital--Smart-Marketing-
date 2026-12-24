import React from 'react';
import {
  Shield,
  Globe,
  Code2,
  Fingerprint,
  AlertTriangle,
  CheckCircle,
  RotateCcw,
  Info,
  XCircle,
  Wrench,
  MapPin,
} from 'lucide-react';
import type { AuditCheck, AuditData, AuditFix, AuditPillar, AuditTier } from './auditTypes';

interface AuditResultsProps {
  result: AuditData;
  onReset: () => void;
}

const TILE = 'p-6 bg-graphite rounded-lg border border-line';
const TILE_LABEL = 'text-[10px] text-ash font-bold uppercase tracking-widest';

const TIER_ORDER: AuditTier[] = ['FATAL', 'REVENUE', 'COMPOUNDING', 'FLUFF'];

const TIER_STYLES: Record<AuditTier, string> = {
  FATAL: 'bg-red-500/15 text-red-300 border-red-500/40',
  REVENUE: 'bg-signal/15 text-signal border-signal/40',
  COMPOUNDING: 'bg-sky-500/15 text-sky-300 border-sky-500/40',
  FLUFF: 'bg-graphite text-ash border-line',
};

const TIER_MEANING: Record<AuditTier, string> = {
  FATAL: 'Fix first — blocks visibility',
  REVENUE: 'High revenue impact',
  COMPOUNDING: 'Builds momentum',
  FLUFF: 'Nice to have',
};

const StatusIcon: React.FC<{ status: AuditCheck['status'] }> = ({ status }) => {
  if (status === 'pass') return <CheckCircle size={14} className="text-emerald-400 shrink-0 mt-0.5" />;
  if (status === 'fail') return <XCircle size={14} className="text-red-400 shrink-0 mt-0.5" />;
  if (status === 'warn') return <AlertTriangle size={14} className="text-signal shrink-0 mt-0.5" />;
  return <Info size={14} className="text-ash shrink-0 mt-0.5" />;
};

const scoreColor = (score: number | null): string => {
  if (score === null) return 'text-ash';
  if (score >= 70) return 'text-emerald-400';
  if (score >= 40) return 'text-signal';
  return 'text-red-400';
};

const barColor = (score: number | null): string => {
  if (score === null) return 'bg-line-strong';
  if (score >= 70) return 'bg-emerald-500';
  if (score >= 40) return 'bg-signal';
  return 'bg-red-500';
};

const PillarCard: React.FC<{ pillar: AuditPillar }> = ({ pillar }) => {
  const scored = pillar.checks.filter((c) => c.status !== 'info');
  return (
    <div className="p-4 rounded-lg border border-line bg-ink">
      <div className="flex items-start justify-between gap-3 mb-2">
        <div>
          <p className="text-paper text-xs font-black uppercase tracking-wider">{pillar.label}</p>
          <p className="text-ash text-[10px] mt-0.5">
            Weight {pillar.weight}%{scored.length ? ` · ${scored.filter((c) => c.status === 'pass').length}/${scored.length} checks passed` : ''}
          </p>
        </div>
        <span className={`text-sm font-black shrink-0 ${scoreColor(pillar.score)}`}>
          {pillar.score === null ? 'N/A' : `${pillar.score}`}
        </span>
      </div>
      <div className="h-1.5 w-full bg-graphite rounded-full overflow-hidden mb-3">
        <div
          className={`h-full rounded-full ${barColor(pillar.score)}`}
          style={{ width: `${pillar.score === null ? 0 : pillar.score}%` }}
        />
      </div>
      <ul className="space-y-2">
        {pillar.checks.map((c) => (
          <li key={c.id} className="flex items-start gap-2">
            <StatusIcon status={c.status} />
            <div className="min-w-0">
              <p className={`text-xs font-bold ${c.status === 'pass' ? 'text-paper' : c.status === 'fail' ? 'text-red-300' : c.status === 'warn' ? 'text-signal' : 'text-ash'}`}>
                {c.label}
              </p>
              <p className="text-ash text-[11px] leading-snug break-words">{c.detail}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

const FixRow: React.FC<{ fix: AuditFix; index: number }> = ({ fix, index }) => (
  <li className="flex items-start gap-3 p-3 bg-ink rounded-lg border border-line">
    <div className="w-7 h-7 rounded-md bg-graphite border border-line flex items-center justify-center shrink-0 text-xs font-black text-paper">
      {index + 1}
    </div>
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2 mb-1">
        <span className={`px-1.5 py-0.5 rounded border text-[9px] font-black uppercase tracking-widest ${TIER_STYLES[fix.tier]}`}>
          {fix.tier}
        </span>
        <span className="text-[10px] text-ash uppercase tracking-wider">{TIER_MEANING[fix.tier]}</span>
      </div>
      <p className="text-paper text-sm font-bold">{fix.title}</p>
      <p className="text-ash text-xs leading-relaxed mt-0.5 break-words">{fix.detail}</p>
    </div>
  </li>
);

export const AuditResults: React.FC<AuditResultsProps> = ({ result, onReset }) => {
  const score = Number.isFinite(result.score) ? result.score : 0;
  const isGood = score >= 70;
  const isGhost = result.match === 'GHOST' || result.telemetry.mapsStatus.includes('GHOST');
  const isHijacked = result.match === 'MISMATCH' || result.telemetry.mapsStatus.includes('HIJACKED');
  const schemas = result.telemetry.schemasDetected || [];
  const pillars = result.pillars || [];
  const fixes = result.fixes || [];
  const groupedFixes = TIER_ORDER.flatMap((tier) => fixes.filter((f) => f.tier === tier));

  return (
    <div className="max-w-4xl mx-auto animate-fade-in">
      <h1 className="text-3xl md:text-4xl font-black uppercase tracking-tight text-paper mb-6 text-center">
        Your Health Check <span className="text-signal">Results</span>
      </h1>
      <div className="bg-graphite border border-line rounded-xl overflow-hidden">
        <div className="p-8 md:p-12 text-center relative overflow-hidden bg-ink border-b border-line">
          <div className={`absolute top-0 left-0 w-full h-1 ${isGood ? 'bg-emerald-500' : isGhost ? 'bg-line-strong' : 'bg-signal'}`}></div>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-graphite border border-line text-xs uppercase tracking-widest mb-6 text-ash">
            {isGood ? <CheckCircle size={14} className="text-emerald-500" /> : <AlertTriangle size={14} className="text-signal" />}
            Audit Complete — {result.telemetry.mapsStatus}
          </div>

          <h2 className="text-5xl md:text-7xl font-black text-paper mb-2">{score}<span className="text-2xl text-ash">/100</span></h2>
          <p className={`text-lg font-bold ${isGood ? 'text-emerald-400' : 'text-signal'}`}>
            {isGhost ? 'Business Not Found Online' : isHijacked ? 'Name Mismatch — Customers Sent Elsewhere' : isGood ? 'Local Foundation Verified' : 'Local Visibility Needs Work'}
          </p>
          {result.telemetry.city && (
            <p className="inline-flex items-center gap-1.5 text-ash text-xs mt-3">
              <MapPin size={12} /> Checked in {result.telemetry.city}
            </p>
          )}
        </div>

        <div className="p-8 md:p-12 border-b border-line">
          <h3 className={TILE_LABEL + ' mb-4'}>The Blunt Verdict</h3>
          {result.verdict && (
            <p className="text-paper leading-relaxed text-lg font-bold mb-3">{result.verdict}</p>
          )}
          <p className="text-ash leading-relaxed text-sm md:text-base">{result.summary}</p>
        </div>

        {fixes.length > 0 && (
          <div className="p-8 md:p-12 border-b border-line">
            <div className="flex items-center gap-2 mb-5">
              <Wrench size={16} className="text-signal" />
              <h3 className={TILE_LABEL}>Priority Fixes — Work Top-Down</h3>
            </div>
            <ol className="space-y-3">
              {groupedFixes.map((fix, i) => (
                <FixRow key={`${fix.tier}-${fix.id}`} fix={fix} index={i} />
              ))}
            </ol>
          </div>
        )}

        {pillars.length > 0 && (
          <div className="p-8 md:p-12 border-b border-line">
            <h3 className={TILE_LABEL + ' mb-5'}>Local SEO Breakdown — 7 Pillars</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pillars.map((pillar) => (
                <PillarCard key={pillar.key} pillar={pillar} />
              ))}
            </div>
            <p className="text-ash text-[11px] mt-4">
              Pillars marked N/A need private access (Google Business Profile Manager, LocalRank geo-grid or Search Console/GA4) and are not guessed from public data.
            </p>
          </div>
        )}

        <div className="p-8 md:p-12 border-b border-line">
          <h3 className={TILE_LABEL + ' mb-6'}>Key Findings</h3>
          <div className="space-y-3">
            {result.truths.map((truth, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-ink rounded-lg border border-line">
                <div className="w-8 h-8 rounded-md bg-signal/10 text-signal flex items-center justify-center shrink-0 font-bold">
                  {i + 1}
                </div>
                <p className="text-ash text-sm leading-relaxed pt-1 break-words">{truth}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className={TILE}>
            <div className="flex items-center gap-3 mb-3">
              <Shield size={18} className={isGhost ? 'text-ash' : 'text-emerald-500'} />
              <span className={TILE_LABEL}>Google Maps Listing</span>
            </div>
            <p className="text-paper text-sm">{result.telemetry.mapsStatus}</p>
            {result.telemetry.mapsName && (
              <p className="text-ash text-xs mt-1">Found: {result.telemetry.mapsName}</p>
            )}
            {(result.telemetry.rating != null || result.telemetry.reviewCount != null) ? (
              <p className="text-ash text-xs mt-1">
                {result.telemetry.rating != null ? `Rating: ${result.telemetry.rating}` : 'Rating: not returned'}
                {result.telemetry.reviewCount != null ? ` (${result.telemetry.reviewCount} review${result.telemetry.reviewCount === 1 ? '' : 's'})` : ''}
              </p>
            ) : null}
          </div>

          <div className={TILE}>
            <div className="flex items-center gap-3 mb-3">
              <Globe size={18} className={result.telemetry.website !== 'None Linked' ? 'text-signal' : 'text-ash'} />
              <span className={TILE_LABEL}>Website</span>
            </div>
            <p className="text-paper text-sm truncate">{result.telemetry.website}</p>
            {result.telemetry.title && (
              <p className="text-ash text-xs mt-1 truncate">Title: {result.telemetry.title}</p>
            )}
          </div>

          <div className={TILE}>
            <div className="flex items-center gap-3 mb-3">
              <Fingerprint size={18} className={result.telemetry.kgmid ? 'text-signal' : 'text-ash'} />
              <span className={TILE_LABEL}>Knowledge Graph ID (KGMID)</span>
            </div>
            {result.telemetry.kgmid ? (
              <>
                <p className="text-paper text-sm break-all">/g/{result.telemetry.kgmid}</p>
                {result.telemetry.kgmidName && (
                  <p className="text-ash text-xs mt-1">Trust anchor: {result.telemetry.kgmidName}</p>
                )}
              </>
            ) : (
              <p className="text-ash text-sm">Not resolved</p>
            )}
          </div>

          <div className={TILE + ' md:col-span-2'}>
            <div className="flex items-center gap-3 mb-3">
              <Code2 size={18} className={schemas.length ? 'text-signal' : 'text-ash'} />
              <span className={TILE_LABEL}>Website Code — Structured Data</span>
            </div>
            <p className="text-paper text-sm mb-2">
              {schemas.length
                ? `Found ${schemas.length} schema type${schemas.length === 1 ? '' : 's'}${result.telemetry.localBusinessSchema ? ' (LocalBusiness present)' : ' (no LocalBusiness subtype)'}`
                : 'No JSON-LD structured data detected'}
            </p>
            {schemas.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {schemas.map((s, i) => (
                  <span key={i} className="px-2 py-1 bg-signal/10 border border-signal/20 rounded text-xs text-signal">
                    {s}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-8 md:p-12 border-t border-line text-center bg-ink">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <button onClick={onReset}
              className="inline-flex items-center gap-3 px-8 py-4 bg-signal rounded-lg font-black uppercase text-ink hover:bg-signal-hover transition-colors">
              <RotateCcw size={18} /> Run Another Check
            </button>
            <a
              href="https://wa.me/27601016673?text=Hi%20Thabo%2C%20I%20just%20ran%20the%20free%20health%20check%20and%20have%20a%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 border border-line rounded-lg font-black uppercase text-paper hover:border-line-strong hover:text-signal transition-colors"
            >
              Talk about this report
            </a>
          </div>
          <p className="text-ash text-xs mt-4">Your report and your 2026 AI Marketing Playbook are on their way — check your inbox and WhatsApp.</p>
        </div>
      </div>
    </div>
  );
};
