import React from 'react';
import { Shield, Globe, Code2, Fingerprint, AlertTriangle, CheckCircle, RotateCcw } from 'lucide-react';

interface AuditResultsProps {
  result: {
    success: boolean;
    score: number;
    summary: string;
    truths: string[];
    telemetry: {
      mapsStatus: string;
      website: string;
      schema: boolean;
      schemasDetected: string[];
      mapsName?: string;
      rating?: number;
      reviewCount?: number;
      kgmid?: string | null;
      kgmidName?: string | null;
    };
  };
  onReset: () => void;
}

const TILE = 'p-6 bg-graphite rounded-lg border border-line';
const TILE_LABEL = 'text-[10px] text-ash font-bold uppercase tracking-widest';

export const AuditResults: React.FC<AuditResultsProps> = ({ result, onReset }) => {
  const isGood = result.score >= 70;
  const isGhost = result.telemetry.mapsStatus.includes('GHOST');
  const isHijacked = result.telemetry.mapsStatus.includes('HIJACKED');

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

          <h2 className="text-5xl md:text-7xl font-black text-paper mb-2">{result.score}<span className="text-2xl text-ash">/100</span></h2>
          <p className={`text-lg ${isGood ? 'text-emerald-400' : 'text-signal'}`}>
            {isGhost ? 'Business Not Found Online' : isHijacked ? 'Profile Needs Attention' : 'Business Verified — Good Start'}
          </p>
        </div>

        <div className="p-8 md:p-12 border-b border-line">
          <h3 className={TILE_LABEL + ' mb-4'}>What We Found</h3>
          <p className="text-paper leading-relaxed text-lg">{result.summary}</p>
        </div>

        <div className="p-8 md:p-12 border-b border-line">
          <h3 className={TILE_LABEL + ' mb-6'}>Key Findings</h3>
          <div className="space-y-3">
            {result.truths.map((truth, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-ink rounded-lg border border-line">
                <div className="w-8 h-8 rounded-md bg-signal/10 text-signal flex items-center justify-center shrink-0 font-bold">
                  {i + 1}
                </div>
                <p className="text-ash text-sm leading-relaxed pt-1">{truth}</p>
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
            {result.telemetry.rating ? (
              <p className="text-ash text-xs mt-1">Rating: {result.telemetry.rating} ({result.telemetry.reviewCount} reviews)</p>
            ) : null}
          </div>

          <div className={TILE}>
            <div className="flex items-center gap-3 mb-3">
              <Globe size={18} className={result.telemetry.website !== 'None Linked' ? 'text-signal' : 'text-ash'} />
              <span className={TILE_LABEL}>Website</span>
            </div>
            <p className="text-paper text-sm truncate">{result.telemetry.website}</p>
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
              <Code2 size={18} className={result.telemetry.schema ? 'text-signal' : 'text-ash'} />
              <span className={TILE_LABEL}>Website Code</span>
            </div>
            <p className="text-paper text-sm mb-2">
              {result.telemetry.schema ? `Found ${result.telemetry.schemasDetected.length} pieces of structured data` : 'Needs structured data'}
            </p>
            {result.telemetry.schema && (
              <div className="flex flex-wrap gap-2">
                {result.telemetry.schemasDetected.map((s, i) => (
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
