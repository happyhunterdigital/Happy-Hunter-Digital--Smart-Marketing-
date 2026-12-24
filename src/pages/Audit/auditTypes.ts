// src/pages/Audit/auditTypes.ts
// Shared response/result types for the free Local SEO / GBP health check.

export type AuditCheckStatus = 'pass' | 'warn' | 'fail' | 'info';
export type AuditTier = 'FATAL' | 'REVENUE' | 'COMPOUNDING' | 'FLUFF';

export interface AuditCheck {
  id: string;
  label: string;
  status: AuditCheckStatus;
  detail: string;
  tier?: AuditTier;
  fix?: string;
}

export interface AuditPillar {
  key: string;
  label: string;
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

export interface AuditTelemetry {
  mapsStatus: string;
  mapsName?: string;
  rating?: number;
  reviewCount?: number;
  gbpOnly: boolean;
  gbpUrl: string;
  website: string;
  schema: boolean;
  schemasDetected: string[];
  kgmid?: string | null;
  kgmidName?: string | null;
  kgmidSource?: string | null;
  title?: string;
  description?: string;
  viewport?: string;
  city?: string;
  localBusinessSchema?: boolean;
  https?: boolean;
}

export interface AuditData {
  success: boolean;
  score: number;
  summary: string;
  truths: string[];
  verdict?: string;
  match?: 'VERIFIED' | 'MISMATCH' | 'GHOST';
  pillars?: AuditPillar[];
  fixes?: AuditFix[];
  telemetry: AuditTelemetry;
}
