import React, { useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AuditForm } from './AuditForm';
import {
  scoreLocalAudit,
  AuditEvidence,
  businessNamesMatch,
  phonesMatch,
  addressesMatch,
} from '../../../functions/src/services/localAuditScore';
import { extractMapsEmbedPlace } from '../../../functions/src/services/localAudit';

const baseWebsite = {
  url: 'https://example.com',
  source: 'gbp' as const,
  reachable: true,
  https: true,
  title: 'Emergency Plumber Johannesburg | Apex Plumbing',
  metaDescription: '24/7 emergency plumbing in Johannesburg. Fast arrival, upfront pricing and a 10-year workmanship guarantee.',
  h1s: ['Emergency Plumber Johannesburg'],
  canonical: 'https://example.com/',
  viewport: 'width=device-width, initial-scale=1',
  schemas: ['LocalBusiness', 'FAQPage'],
  localBusinessSchema: true,
  organizationSchema: false,
  hasFaqSchema: true,
  schemaName: 'Apex Plumbing',
  schemaAddress: '12 Main Road, Johannesburg, 2001',
  schemaPhone: '+27 11 555 1234',
  hasLlmsTxt: true,
  robotsFetched: true,
  blocksAiBots: false,
  blockedAiBots: [],
  bodyWordCount: 600,
  cityMentions: 4,
  bodyMentionsCity: true,
  bodyMentionsName: true,
  bodyMentionsPhone: true,
  bodyMentionsAddress: true,
  nearMeIntent: true,
  internalLinkCount: 12,
  cityLocationLinks: 4,
};

const baseGbp = {
  found: true,
  status: 'OPERATIONAL',
  name: 'Apex Plumbing',
  primaryCategory: 'Plumber',
  address: '12 Main Road, Johannesburg, 2001',
  phone: '+27 11 555 1234',
  website: 'https://example.com',
  rating: 4.7,
  reviewCount: 86,
  hasHours: true,
  photosCount: 20,
  hasDescription: true,
  mapsUrl: 'https://maps.google.com/?cid=123',
  placeId: 'places/abc',
  types: ['plumber'],
  cityMatch: true,
};

const evidence = (overrides: Partial<AuditEvidence> = {}): AuditEvidence => ({
  requestedName: 'Apex Plumbing',
  city: 'Johannesburg',
  gbp: { ...baseGbp },
  website: { ...baseWebsite },
  cwv: { performanceScore: 82, lcpSeconds: 1.9, cls: 0.04, inpMs: 180, fieldCategory: 'FAST' },
  kgmid: { kgmid: 'abc123', name: 'Apex Plumbing', source: 'MAPS_SHEET' },
  ...overrides,
});

describe('localAuditScore', () => {
  it('scores a verified business with strong public signals highly', () => {
    const result = scoreLocalAudit(evidence());
    expect(result.match).toBe('VERIFIED');
    expect(result.score).toBeGreaterThanOrEqual(80);
    expect(result.pillars).toHaveLength(7);
    const analytics = result.pillars.find((p) => p.key === 'analytics');
    expect(analytics?.score).toBeNull();
    expect(result.truths.join(' ')).toMatch(/VERIFIED/);
  });

  it('flags a ghost entity when Google Maps returns no listing', () => {
    const result = scoreLocalAudit(
      evidence({
        gbp: {
          ...baseGbp,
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
        },
      })
    );
    expect(result.match).toBe('GHOST');
    expect(result.score).toBeLessThanOrEqual(25);
    expect(result.verdict).toMatch(/GHOST/);
    expect(result.fixes[0]?.tier).toBe('FATAL');
  });

  it('scores 0 for a name-mismatch traffic hijack', () => {
    const result = scoreLocalAudit(
      evidence({
        gbp: { ...baseGbp, name: 'Competitor Plumbing Bros' },
      })
    );
    expect(result.match).toBe('MISMATCH');
    expect(result.score).toBe(0);
    expect(result.verdict).toMatch(/TRAFFIC HIJACK/);
    expect(result.verdict).toContain('Competitor Plumbing Bros');
  });

  it('ignores unavailable LCP/CLS rather than reporting negative numbers', () => {
    const result = scoreLocalAudit(
      evidence({ cwv: { performanceScore: 60, lcpSeconds: -1, cls: -1, inpMs: -1 } })
    );
    const technical = result.pillars.find((p) => p.key === 'technical');
    const text = technical?.checks.map((c) => c.detail).join(' ') || '';
    expect(text).not.toContain('-1.00s');
    expect(text).not.toContain('-1.000');
  });

  it('matches legal-suffix and punctuation name variants', () => {
    expect(businessNamesMatch('Happy Hunter Digital (Pty) Ltd', 'Happy Hunter Digital')).toBe(true);
    expect(businessNamesMatch('Apex Plumbing', 'Competitor Plumbing Bros')).toBe(false);
  });

  it('compares phone formats by trailing 9 digits and address token overlap', () => {
    expect(phonesMatch('+27 60 101 6673', '060 101 6673')).toBe(true);
    expect(phonesMatch('+27 60 101 6673', '+27 11 555 1234')).toBe(false);
    expect(addressesMatch('12 Main Road, Johannesburg, 2001', '12 Main Rd, Johannesburg')).toBe(true);
  });

  it('extracts a real listing from a Google Maps embed payload (service-area listings missed by Places API)', () => {
    // Shape observed from maps.google.com/maps?q=...&output=embed for a real SAB.
    // place = payload[21][3]
    const placeBlock = [
      ["0xaaa84689078efd5b:0x35feb0c785c246a5", "Happy Hunter Digital", [-26.1159829, 27.426976], "3890741499083769509"], // [0] id block
      "Happy Hunter Digital", // [1] name
      null,                   // [2]
      5,                      // [3] rating
      "3 reviews",            // [4]
      "https://search.google.com/local/reviews?placeid=ChIJW_2OB4lGqKoRpUbChcew_jU&q=Happy+Hunter+Digital+Pretoria&hl=en&gl=ZA", // [5]
      null,                   // [6]
      "060 101 6673",         // [7] phone
      null, null, null,
      ["https://www.happyhunterdigital.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp", "happyhunterdigital.com"], // [11] website
      "Marketing agency",     // [12] category
      null, null, null, null, null, null, null, null, null, null, null, null, null, null,
      "ChIJW_2OB4lGqKoRpUbChcew_jU", // [27] placeId
    ];
    const payload: unknown[] = [];
    payload[21] = [null, null, null, placeBlock];

    const place = extractMapsEmbedPlace(payload);
    expect(place).not.toBeNull();
    expect(place?.name).toBe('Happy Hunter Digital');
    expect(place?.placeId).toBe('ChIJW_2OB4lGqKoRpUbChcew_jU');
    expect(place?.phone).toBe('060 101 6673');
    expect(place?.website).toContain('happyhunterdigital.com');
    expect(place?.category).toBe('Marketing agency');
    expect(place?.rating).toBe(5);
    expect(place?.reviewCount).toBe(3);
  });
});

const FormHarness: React.FC<{ onSubmit?: () => void }> = ({ onSubmit }) => {
  const [form, setForm] = useState({
    name: '',
    designation: '',
    biz: '',
    mail: '',
    web: '',
    loc: '',
    wa: '',
    countryCode: '+27',
  });
  return (
    <AuditForm
      step={1}
      form={form}
      setForm={setForm}
      phoneError=""
      handlePhoneChange={() => {}}
      handleCountryCodeChange={() => {}}
      runHealthCheck={onSubmit || (() => {})}
      scanProgress={0}
      loading={false}
    />
  );
};

describe('AuditForm', () => {
  it('requires business name, city/location and email before submitting', () => {
    const onSubmit = vi.fn();
    render(<FormHarness onSubmit={onSubmit} />);

    const button = screen.getByRole('button', { name: /get my free report/i });
    expect(button).toBeDisabled();

    fireEvent.change(screen.getByPlaceholderText(/Happy Hunter Digital/i), { target: { value: 'Apex Plumbing' } });
    fireEvent.change(screen.getByPlaceholderText(/you@company.com/i), { target: { value: 'owner@apex.co.za' } });
    expect(button).toBeDisabled();

    // City field must exist and be required — previously missing entirely.
    const cityInput = screen.getByLabelText(/city \/ location/i);
    expect(cityInput).toBeRequired();
    fireEvent.change(cityInput, { target: { value: 'Johannesburg' } });

    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });

  it('offers an optional website field', () => {
    render(<FormHarness />);
    const website = screen.getByLabelText(/website/i);
    expect(website).not.toBeRequired();
  });
});
