/**
 * src/lib/schema.ts
 *
 * Whole-site Structured Data center for Boze Titanium Manufacturing Center.
 * Single file -no builder framework, no registry, no separate types.
 *
 * Architecture: JSON-LD Graph with @id-pointer reference model.
 *  - Global entities (Organization, Brand, ManufacturingCenter, WebSite, ImageObject)
 *    are emitted once per page and carry stable @id values.
 *  - Page-level entities (Product, Service, Article, etc.) reference the global
 *    entities by @id, NEVER by inline re-declaration of `name`/`url`/`address`.
 *  - This deduplicates entity nodes across the site graph and lets Google
 *    cleanly resolve the canonical Legal Org, Brands, and Manufacturing Center.
 *
 * Responsibilities:
 *  - Build individual Schema.org entities (Organization, WebSite, WebPage, etc.)
 *  - Compose them into a single @graph per page
 *  - Auto-detect page type from SEO_CONFIG + URL pattern
 *  - Establish consistent @id references across all entities
 *
 * Principles:
 *  - Only Schema.org official types & properties
 *  - Only entities supported by actual page content
 *  - No fabricated values: no fake reviews / ratings / prices. An `Offer` is
 *    emitted ONLY when a real numeric retail price exists. Boze is a B2B
 *    make-to-order machining business with no published list price, so
 *    product-detail / standard-part-detail / part-detail Products carry no
 *    `offers` node at all.
 *
 *    Why (GSC Merchant Listings, 2026-10-21): Google treats any
 *    `Product.offers` node as a retail Merchant Listing and enforces the B2C
 *    field set - ERROR on missing `price`/`priceSpecification`, plus WARNINGs
 *    on `availability` enum, `hasMerchantReturnPolicy` and `shippingDetails`.
 *    Those fields have no meaning for custom-machined B2B parts (no shelf
 *    price, no consumer returns window, no parcel shipping policy). Emitting a
 *    price-less RFQ Offer produced exactly those 4 GSC findings across every
 *    locale mirror, so the Offer block was dropped rather than populated with
 *    invented values. The RFQ relationship remains fully modelled through
 *    `Organization.makesOffer` (itemOffered: Service) and the site-wide
 *    `OfferCatalog` (`OFFER_CATALOG_ID`).
 *  - Every entity with an @id is referenceable across the site
 */

import { SITE } from '@config/site';
import { refsFromIds } from './entity-graph';

// 鈹€鈹€ schema-dts type imports (Phase 1, 2026-10-14) 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
//
// `schema-dts` is Google's official TypeScript type declarations for the
// Schema.org vocabulary. We use it purely as a *type-only* dependency: the
// builders below return objects whose structural shape is enforced at
// compile-time by the Schema.org types. This catches:
//   - field name typos (e.g. `knowsabout` vs `knowsAbout`)
//   - field-type mismatches (e.g. `number` vs `string`)
//   - deprecated / non-existent properties
//
// `schema-dts` does NOT validate JSON-LD values at runtime -it only checks
// TypeScript types at build time. The schema-org-validator / manual
// review of dist JSON-LD is still the runtime safety net.
//
// We import only the subset of Schema.org types actually emitted by the
// builders in this file. Adding a new builder that emits a new entity
// type should add a corresponding `import type` here.
import type {
  Organization,
  Brand,
  Certification,
  WebSite,
  ImageObject,
  WebPage,
  BreadcrumbList,
  CollectionPage,
  ItemList,
  Service,
  Product,
  Offer,
  OfferCatalog,
  Article,
  TechArticle,
  FAQPage,
  Question,
  HowTo,
  PostalAddress,
  Country,
  PropertyValue,
  Person,
  Graph,
} from 'schema-dts';

// 鈹€鈹€ Constants 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
//
// Entity Identity (Single Source of Truth) -EXPORTED so page-level
// supplementary JSON-LD blocks can reference these by @id without ever
// re-declaring the underlying entity fields.
//
//   Legal Entity      鈫?https://www.bozemetal.com/#organization        (Baoji Boze Metal Products Co., Ltd.)
//   Corporate Brand   鈫?https://www.bozemetal.com/#brand-boze-metal    (BOZE Metal)
//   Commercial Brand  鈫?https://www.bozemetal.com/#brand-boze-cnc-ti   (BOZE CNC Ti)
//   Manufacturing Ctr 鈫?https://cnc.bozemetal.com/#manufacturing-center (Boze Titanium Manufacturing Center)
//   WebSite           鈫?https://cnc.bozemetal.com/#website            (Boze Titanium Manufacturing Center)
//
// 鈹€鈹€ FROZEN ENTITY-ARCHITECTURE RED LINES (2026-09-12) 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
// These rules protect an intentional brand-separation design: the
// commercial brand `BOZE CNC Ti` lives under the bozemetal.com namespace
// (alongside the Legal Entity and Corporate Brand `BOZE Metal`); the
// manufacturing center + website live under cnc.bozemetal.com and use the
// neutral name `Boze Titanium Manufacturing Center` so the cnc subdomain
// is not misidentified with the BOZE CNC Ti brand.
//
//  1. cnc.bozemetal.com/#organization MUST NOT exist (no second legal entity).
//  2. WebSite name MUST stay "Boze Titanium Manufacturing Center".
//     DO NOT rename it back to "BOZE CNC Ti Website", "BOZE CNC Ti", or any
//     form that re-merges the cnc subdomain with the commercial brand.
//  3. Organization.alternateName MUST NOT include "BOZE CNC Ti".
//     Brand-level aliases belong on the Brand @ids, not on the Legal Entity.
//  4. DO NOT create a second Organization under cnc.bozemetal.com that
//     claims legalEntity status. The ManufacturingCenter entity is `@type:
//     Organization` purely to use the `parentOrganization` property; it is
//     the physical plant, NOT a second legal entity.
//  5. Namespace split is intentional:
//       bozemetal.com       鈫?#organization (Legal), #brand-* (2 Brands)
//       cnc.bozemetal.com   鈫?#manufacturing-center (Plant), #website, #boze-logo
//     Connections between namespaces MUST go through @id pointers
//     (parentOrganization / publisher / brand), NOT through shared @type.
// 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

const MAIN_SITE = 'https://www.bozemetal.com';
const SITEROOT = SITE.url;
export const ORG_ID     = `${MAIN_SITE}/#organization`;
export const BRAND_BOZE_METAL_ID = `${MAIN_SITE}/#brand-boze-metal`;
export const BRAND_BOZE_CNC_TI_ID = `${MAIN_SITE}/#brand-boze-cnc-ti`;
export const WEBSITE_ID = `${SITEROOT}/#website`;
export const LOGO_ID    = `${SITEROOT}/#boze-logo`;
export const MANUFACTURING_CENTER_ID = `${SITEROOT}/#manufacturing-center`;
// Certification @ids live under the Legal Org namespace (bozemetal.com) since
// the certificate is issued to the corporate entity Baoji Boze Metal
// Products Co., Ltd. (not the manufacturing-center plant).
export const CERT_AS9100_ID = `${MAIN_SITE}/#certification-as9100`;
export const CERT_IATF16949_ID = `${MAIN_SITE}/#certification-iatf-16949`;

// 鈹€鈹€ B2B Export Markets & Offer Catalog (2026-10-15) 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
//
// Entity strategy for the export-only B2B funnel (cnc.bozemetal.com):
//  - The Legal Org declares its nine served markets as schema.org Country
//    nodes (stable @ids under the SITEROOT namespace). Entity-graph
//    builders and LLM crawlers resolve typed Country nodes far better than
//    the opaque Text "Worldwide".
//  - The Org publishes an OfferCatalog enumerating the nine OEM/ODM +
//    wholesale service lines, so a single page crawl exposes the full
//    export catalog without visiting every hub.
//  - Deliberately NOT LocalBusiness: Boze is a Baoji-based manufacturer
//    with no walk-in retail premise in any target market. The Legal Org is
//    modeled as the schema.org Corporation subtype (incorporated for-profit
//    legal entity).

/** Nine declared export markets (ISO 3166-1 alpha-2 code + display name). */
const B2B_EXPORT_MARKETS: { code: string; name: string }[] = [
  { code: 'US', name: 'United States' },
  { code: 'CA', name: 'Canada' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'DE', name: 'Germany' },
  { code: 'FR', name: 'France' },
  { code: 'IT', name: 'Italy' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'JP', name: 'Japan' },
  { code: 'AU', name: 'Australia' },
];

/** Stable per-country @id under the SITEROOT namespace. */
const countryId = (code: string) => `${SITEROOT}/#country-${code.toLowerCase()}`;

/**
 * Shared areaServed @id-reference array -single source of truth used by
 * Organization.areaServed, Organization.makesOffer[0].itemOffered.areaServed,
 * and every OfferCatalog itemOffered Service. The Country nodes themselves
 * are emitted once per page graph by buildMarketCountries().
 */
const B2B_MARKET_AREA_SERVED: { '@id': string }[] = B2B_EXPORT_MARKETS.map((m) => ({
  '@id': countryId(m.code),
}));

/**
 * ISO 3166-1 alpha-2 code array, used as the default `serviceAreaServed`
 * for every service-related page (service-detail / services-hub /
 * industry-detail). This is the simplified string-array form that flows
 * into Service.areaServed when the page does not pass its own override.
 * Mirrors B2B_EXPORT_MARKETS; the two lists must stay in sync.
 */
export const B2B_MARKET_ISO_CODES: string[] = B2B_EXPORT_MARKETS.map((m) => m.code);

/** Stable @id of the site-wide B2B export OfferCatalog. */
export const OFFER_CATALOG_ID = `${SITEROOT}/#offer-catalog`;

// 鈹€鈹€ Page Type 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

export type PageType =
  | 'home'
  | 'services-hub'
  | 'service-detail'
  | 'products-hub'
  | 'product-detail'
  | 'parts-hub'
  | 'part-detail'
  | 'tools-hub'
  | 'tool-detail'
  | 'equipment-detail'
  | 'case-study'
  | 'blog-index'
  | 'blog-post'
  | 'case-studies'
  | 'materials'
  | 'capabilities'
  | 'industries'
  | 'industry-detail'
  | 'resources'
  | 'tech-article'
  | 'rfq'
  | 'standard-parts-hub'
  | 'standard-part-detail'
  | 'mill-products-hub'
  | 'generic';

// 鈹€鈹€ Helpers 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

/** Recursively remove null / undefined / empty-string / empty-object values. */
function clean(obj: Record<string, unknown>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(obj)) {
    if (v == null) continue;
    if (Array.isArray(v)) {
      const filtered = v.filter(x => x != null);
      if (filtered.length) out[k] = filtered;
    } else if (typeof v === 'object' && !('@id' in (v as object))) {
      const child = clean(v as Record<string, unknown>);
      if (Object.keys(child).length) out[k] = child;
    } else {
      out[k] = v;
    }
  }
  return out;
}

// 鈹€鈹€ Entity Builders 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

export function buildOrganization(): Organization {
  return {
    // schema.org Corporation subtype (2026-10-15, B2B entity strategy):
    // Corporation rdfs:subClassOf Organization -the incorporated-for-profit
    // legal form of this entity. schema-dts models Corporation inside the
    // Organization union, so every @id reference site keeps its Organization
    // typing and spec-compliant parsers expand the subclass chain.
    // Deliberately NOT LocalBusiness -see constants block above.
    '@type': 'Corporation',
    '@id': ORG_ID,
    name: 'Baoji Boze Metal Products Co., Ltd.',
    legalName: 'Baoji Boze Metal Products Co., Ltd.',
    // Corporate founding date. Source: src/i18n/translations/en.json
    //   about.story.paragraph1 鈫?"Founded in 2011 in the heart of 'Titanium
    //   Valley' (Baoji, China)..." No month/day published, so use Jan 1 as
    //   the canonical ISO-8601 representation of the founding year.
    // Use year-only ISO-8601 (`YYYY`) per Schema.org date spec. Avoids
    //   the artificial "Jan 1" padding which can trip data-quality
    //   auditors that compare against sources reporting only a year.
    foundingDate: '2011',
    // alternateName intentionally only carries the corporate trade name.
    // Brand-level aliases (BOZE Metal, BOZE CNC Ti) live on the Brand @ids
    // below -duplicating them here confuses LLM crawlers trying to resolve
    // which node is canonical for a given alias. See Phase 2A / P2-2.
    alternateName: ['BOZE', 'Boze Metal', 'Baoji Boze'],
    url: MAIN_SITE,
    // D11 (schema audit 2026-12-10): the legal entity NO LONGER claims
    // `#boze-logo` as its own corporate logo/image. The only mark asset that
    // exists in the repo is `boze-cnc-ti-ico-512` - the BOZE CNC Ti / site
    // wordmark used by the site header (Header.astro renders it with alt
    // 'Boze Titanium Manufacturing Center'). There is NO separate corporate
    // logo asset for "Baoji Boze Metal Products Co., Ltd.", and per the
    // no-fabrication rule we must NOT invent one. The mark is therefore
    // attached to the two entities that genuinely depict it:
    //   - BOZE CNC Ti Brand  -> buildBrands()  (Brand.logo)
    //   - Manufacturing Center -> buildManufacturingCenter() (Organization.logo)
    // Trade-off (reported, not hidden): the Corporation node no longer carries
    // a `logo`/`image`, so the Google Organization rich result loses its
    // recommended logo field. Correctness beats an invented asset.
    //
    // Phase 2B (2026-10-15) note: the Google Rich Results Test 'LocalBusiness'
    // branch wanted an `image` field on the address/telephone-bearing
    // Corporation. That pointer was removed together with `logo` for the same
    // reason (see D11 above).
    // 鈹€鈹€ Public contact data (verbatim from src/i18n/translations/*/footer.*,
    //    cross-checked across all 12 locales for consistency) 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€
    // Source: src/i18n/translations/en.json
    //   footer.tel      鈫?"Tel: 0917-6753303"           (Baoji landline)
    //   footer.phone    鈫?"Phone Number: +86-186-2391-9905" (international B2B mobile)
    //   footer.email    鈫?"Email: info@bozemetal.com"
    //   footer.address  鈫?"Add: C4 Workshop, North Area of High Tech Auto Parts
    //                     Business Incubation Base, FengHuang 10th Road,
    //                     High Tech Development Zone, Baoji City,
    //                     Shaanxi Province, P.R. China 721013"
    // We use the international mobile as the primary `telephone` because the
    // cnc.bozemetal.com site serves a global B2B audience; the landline
    // (0917-6753303) is preserved as a second `contactPoint` entry
    // (contactType: 'customer service') so both numbers stay reachable.
    email: 'info@bozemetal.com',
    telephone: '+86-186-2391-9905',
    address: {
      '@type': 'PostalAddress',
      streetAddress:
        'C4 Workshop, North Area of High Tech Auto Parts Business Incubation Base, FengHuang 10th Road',
      addressLocality: 'Baoji City',
      addressRegion: 'Shaanxi Province',
      postalCode: '721013',
      // Schema.org PostalAddress.addressCountry expects a Text value
      // (ISO 3166-1 alpha-2 country code). Using a nested Country object
      // caused Google Rich Results Test to flag "鍥藉/鍦板尯浠ｇ爜鏃犳晥" even
      // though 'CN' is the correct code. See Phase 2A / P2-1.
      addressCountry: 'CN',
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        telephone: '+86-186-2391-9905',
        email: 'info@bozemetal.com',
        // Schema.org allows repeated `contactType`; provide both English and
        // Chinese labels so multilingual LLMs/parsers can route correctly.
        alternateName: ['Sales', 'Sales - B2B Procurement'],
        // Schema.org 14.0 supports `contactOption` (TollFree / HearingImpairedSupported)
        // We leave it unset; the B2B audience is not a 1-800 caller.
        availableLanguage: ['en', 'de', 'ja', 'fr', 'es', 'pt', 'it', 'ko', 'nl', 'pl', 'ru', 'ar'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '0917-6753303',
        email: 'info@bozemetal.com',
        alternateName: ['Customer Service', 'Tel (Landline)'],
        availableLanguage: ['en'],
      },
    ],
    brand: [
      { '@id': BRAND_BOZE_METAL_ID },
      { '@id': BRAND_BOZE_CNC_TI_ID },
    ],
    // Active certifications held by the Legal Org. Source of truth:
    //   AS9100D / EN 9100:2018 / ISO 9001:2015 -Bureau Veritas cert
    //   number CN054217, issued 2025-04-08, expires 2028-04-07.
    // The Certification @graph node is built by buildAS9100Certification()
    // and emitted once per page in buildPageGraph().
    hasCertification: [
      { '@id': CERT_AS9100_ID },
      { '@id': CERT_IATF16949_ID },
    ],
    // IATF 16949:2016 certificate metadata verified against the official CQC
    // scan at /uploads/IATF-16949-Certified.pdf. The Certification node is
    // built once by buildIATF16949Certification() and emitted per page graph.
    // schema.org `industry` is valid on Organization but is not modelled in
    // schema-dts 2.x `CorporationLeaf`. Spread (not a literal property) so the
    // runtime JSON-LD is unchanged while the type checker stays happy.
    ...({ industry: 'Titanium Manufacturing' } as Record<string, unknown>),
    // B2B export markets (single source of truth): nine served markets
    // resolved via Country-node @ids emitted once per page graph. Declares
    // the global OEM/ODM + wholesale reach for entity-graph builders.
    areaServed: B2B_MARKET_AREA_SERVED,
    // Enumerates the nine service lines of the export catalog. The
    // OfferCatalog node is built by buildOfferCatalog() and emitted once
    // per page in buildPageGraph().
    hasOfferCatalog: { '@id': OFFER_CATALOG_ID },
    knowsAbout: [
      'Titanium CNC Machining',
      'Titanium Components Manufacturing',
      'Ti-6Al-4V (Grade 5)',
      'Ti-6Al-4V ELI (Grade 23)',
      'Aerospace Titanium Components',
      'Medical Titanium Components',
      'Chemical Corrosion Resistant Components',
      '3/4/5-Axis CNC Machining',
      'CMM Inspection & Metrology',
      'Material Traceability (MTR)',
      // Industrial standards (2026-10-15): every designator below is live
      // site content -hero badges / highlight lists on the mill-products
      // and standard-parts hubs (src/config/hero.ts) plus the Bureau Veritas
      // certificate scope. No MIL-SPEC entry: the site cites no specific
      // MIL-SPEC document, so claiming one would violate the honesty rule.
      'AS9100D Aerospace Quality Management',
      'EN 9100:2018 Aerospace Quality Management',
      'ISO 9001:2015 Quality Management',
      'ASTM B348 Titanium & Titanium Alloy Bars and Billets',
      'ASTM B381 Titanium & Titanium Alloy Forgings',
      'ASTM F136 Ti-6Al-4V ELI Surgical Implant Titanium',
      'AMS 4928 Ti-6Al-4V Aerospace Bars, Forgings and Rings',
    ],
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Titanium Manufacturing Services',
          description: 'Precision titanium CNC machining, fabrication, additive manufacturing, and surface treatment for aerospace, medical, chemical, and industrial components.',
          // B2B export markets (single source of truth -see
          // B2B_MARKET_AREA_SERVED). Supersedes the former opaque Text
          // 'Worldwide': the nine Country nodes resolve cleanly in entity
          // graphs while remaining factually accurate for the export-only
          // cnc.bozemetal.com funnel (12+ locale switcher, +86 international
          // phone, RFQ / Worldwide Procurement route verified by the Header /
          // Footer chrome and the i18n routing table).
          areaServed: B2B_MARKET_AREA_SERVED,
          category: 'Titanium Manufacturing',
        },
      },
    ],
    sameAs: [
      'https://www.linkedin.com/in/baoji-boze-metal-products-co-ltd-25a0923aa',
      'https://www.facebook.com/titaniummachinedparts/',
      'https://www.instagram.com/boze.metal.products.company/',
      'https://www.youtube.com/@boze-666',
    ],
  };
}

/**
 * AS9100D / EN 9100:2018 / ISO 9001:2015 certification
 *
 * Bureau Veritas Certification, cert number CN054217, issued 2025-04-08,
 * expires 2028-04-07. Issued to:
 *   BAOJI BOZE METAL PRODUCTS CO.,LTD
 *   C4 Workshop, North Area of High Tech Auto Parts Business Incubation Base,
 *   FengHuang 10th Road, High Tech Development Zone, Baoji City,
 *   Shaanxi Province, P.R. China
 * Scope: Machining of metal standard part used for aviation.
 * Source: AS9100-Certificate-CN054217-EN.pdf (Bureau Veritas original).
 * HD scan served at /uploads/cert-as9100-en9100-bv-HD.jpg.
 */
export function buildAS9100Certification(): Certification {
  return {
    '@type': 'Certification',
    '@id': CERT_AS9100_ID,
    name: 'AS9100D / EN 9100:2018 / ISO 9001:2015 -Quality Management System for Aviation Standard Parts',
    identifier: 'CN054217',
    issuedBy: {
      '@type': 'Organization',
      name: 'Bureau Veritas Certification',
      url: 'https://www.bureauveritas.com/',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '5th Floor, 100 Lower Thames Street',
        addressLocality: 'London',
        postalCode: 'EC3R 6DL',
        // Same as Organization address: simple ISO 3166-1 alpha-2 code
        // (see Phase 2A / P2-1 commentary above for rationale).
        addressCountry: 'GB',
      },
    },
    validFrom: '2025-04-08',
    // `validThrough` is a valid schema.org property on Certification but is
    // absent from schema-dts 2.x `CertificationLeaf`. Spread keeps the emitted
    // JSON-LD byte-identical.
    ...({ validThrough: '2028-04-07' } as Record<string, unknown>),
    url: `${SITEROOT}/uploads/cert-as9100-en9100-bv-HD.jpg`,
    about: { '@id': ORG_ID },
  };
}

/**
 * IATF 16949:2016 certification
 *
 * China Quality Certification Centre (CQC)
 *   IATF certificate no. 0624721
 *   CQC certificate no. 2026A01260
 *   IATF USI no. Y2GYME
 * Registration date: 2026-12-07
 * Expiration date: 2029-09-30
 * Scope: Production of titanium standard parts
 * Permitted exclusion: Product Design
 * Source: public/uploads/IATF-16949-Certified.pdf (bilingual CQC scan).
 */
export function buildIATF16949Certification(): Certification {
  return {
    '@type': 'Certification',
    '@id': CERT_IATF16949_ID,
    name: 'IATF 16949:2016 (1st Edition) — Quality Management System Certificate for the Production of Titanium Standard Parts',
    issuedBy: {
      '@type': 'Organization',
      name: 'China Quality Certification Centre (CQC)',
      url: 'https://www.cqc.com.cn/',
    },
    validFrom: '2026-12-07',
    ...({
      validThrough: '2029-09-30',
      identifier: [
        { '@type': 'PropertyValue', propertyID: 'IATF Certificate No.', value: '0624721' },
        { '@type': 'PropertyValue', propertyID: 'CQC Certificate No.', value: '2026A01260' },
        { '@type': 'PropertyValue', propertyID: 'IATF USI No.', value: 'Y2GYME' },
      ],
      description: 'Production of titanium standard parts. Permitted exclusion: Product Design.',
    } as Record<string, unknown>),
    url: `${SITEROOT}/uploads/IATF-16949-Certified.pdf`,
    about: { '@id': ORG_ID },
  };
}

export function buildBrands(): Brand[] {
  return [
    {
      '@type': 'Brand',
      '@id': BRAND_BOZE_METAL_ID,
      name: 'BOZE Metal',
    },
    {
      '@type': 'Brand',
      '@id': BRAND_BOZE_CNC_TI_ID,
      name: 'BOZE CNC Ti',
      // F1 (schema audit 2026-12-10): `parentBrand` removed - it is NOT a
      // schema.org property (Brand's own properties are aggregateRating, logo,
      // review, slogan + inherited Thing properties). The BOZE Metal ->
      // BOZE CNC Ti hierarchy now lives in the business KG
      // (docs/schema-audit/page-schema-inventory.md) instead of in JSON-LD.
      // D11: this mark is the BOZE CNC Ti / site mark -> declare it on the
      // Brand node that actually depicts it (Brand.logo is schema.org-valid).
      logo: { '@id': LOGO_ID },
    },
  ];
}

/**
 * Emit the nine B2B export-market Country nodes. Emitted once per page
 * graph in buildPageGraph(); every areaServed declaration site
 * (Organization, makesOffer Service, OfferCatalog items) references
 * these nodes by @id, so each country appears exactly once per graph.
 */
export function buildMarketCountries(): Country[] {
  return B2B_EXPORT_MARKETS.map((m) => ({
    '@type': 'Country' as const,
    '@id': countryId(m.code),
    name: m.name,
    identifier: m.code,
  }));
}

/**
 * The nine catalog service lines, each mapped to its verified hub URL.
 * URLs verified against src/pages/ (2026-10-15). itemOffered Services are
 * intentionally anonymous (no @id): the per-hub Service entities use the
 * `${url}#service` @id convention on their own pages, and giving catalog
 * items the same @id would create duplicate-node conflicts in graphs that
 * contain both.
 */
const OFFER_CATALOG_ITEMS: { name: string; url: string; serviceType: string }[] = [
  { name: 'Titanium CNC Machining Services', url: `${SITEROOT}/titanium-cnc-machining-services/`, serviceType: 'CNC Milling & Turning' },
  { name: '5-Axis Titanium Machining', url: `${SITEROOT}/5-axis-titanium-machining/`, serviceType: '5-Axis CNC Machining' },
  { name: 'Titanium Additive Manufacturing', url: `${SITEROOT}/titanium-additive-manufacturing/`, serviceType: 'Additive Manufacturing' },
  { name: 'Titanium Fabrication Services', url: `${SITEROOT}/titanium-fabrication-services/`, serviceType: 'Fabrication & Welding' },
  { name: 'Titanium Forming & Heavy Manufacturing', url: `${SITEROOT}/titanium-forming-heavy-manufacturing/`, serviceType: 'Forming & Heavy Manufacturing' },
  { name: 'Titanium Surface Treatment', url: `${SITEROOT}/titanium-surface-treatment/`, serviceType: 'Surface Treatment & Finishing' },
  { name: 'Custom Titanium Parts (OEM/ODM)', url: `${SITEROOT}/parts/`, serviceType: 'OEM/ODM Custom Manufacturing' },
  { name: 'Titanium Standard Parts', url: `${SITEROOT}/standard-parts/`, serviceType: 'Standard Parts Supply' },
  { name: 'Titanium Mill Products', url: `${SITEROOT}/mill-products/`, serviceType: 'Mill Products Supply' },
];

/**
 * schema.org OfferCatalog -the OEM/ODM + wholesale B2B export catalog.
 *
 * Referenced from Organization.hasOfferCatalog ({ '@id': OFFER_CATALOG_ID })
 * and emitted once per page in buildPageGraph(). Declares to LLM crawlers
 * and entity-graph builders that Boze serves global / EU / US procurement
 * teams with the nine listed manufacturing service lines. Catalog entries
 * follow the canonical ItemList shape (ListItem 鈫?position 鈫?item: Offer 鈫?
 * itemOffered: Service) so every entry carries an unambiguous position and
 * the Offer semantics stay intact for parsers that only read Offer nodes.
 */
export function buildOfferCatalog(): OfferCatalog {
  return {
    '@type': 'OfferCatalog',
    '@id': OFFER_CATALOG_ID,
    name: 'Boze OEM/ODM Titanium Manufacturing Catalog (B2B Export)',
    description:
      'B2B export catalog of precision titanium manufacturing services: CNC machining, additive manufacturing, fabrication, surface treatment, and mill products. Serving aerospace, medical, chemical, marine, and industrial OEM/ODM procurement teams in the US, Canada, UK, Germany, France, Italy, Netherlands, Japan, and Australia.',
    numberOfItems: OFFER_CATALOG_ITEMS.length,
    itemListElement: OFFER_CATALOG_ITEMS.map((item, i) => ({
      '@type': 'ListItem' as const,
      position: i + 1,
      item: {
        '@type': 'Offer' as const,
        url: item.url,
        itemOffered: {
          '@type': 'Service' as const,
          name: item.name,
          serviceType: item.serviceType,
          provider: { '@id': ORG_ID },
          areaServed: B2B_MARKET_AREA_SERVED,
        },
      },
    })),
  };
}

export function buildManufacturingCenter(): Organization {
  return {
    '@type': 'Organization',
    '@id': MANUFACTURING_CENTER_ID,
    name: 'Boze Titanium Manufacturing Center',
    url: SITEROOT,
    parentOrganization: { '@id': ORG_ID },
    brand: { '@id': BRAND_BOZE_CNC_TI_ID },
    // D11 (schema audit 2026-12-10): the BOZE CNC Ti wordmark is the mark
    // this site actually renders in its header (Header.astro), so it belongs
    // here rather than on the legal entity. Organization.logo is schema.org-valid.
    logo: { '@id': LOGO_ID },
  };
}

export function buildWebSite(): WebSite {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Boze Titanium Manufacturing Center',
    url: SITEROOT,
    description: 'Precision Titanium Manufacturing & CNC Machining Services',
    publisher: { '@id': ORG_ID },
    // F2 (schema audit 2026-12-10): WebSite had NO edge to the Manufacturing
    // Center (the MC node appeared on every page but was only referenced 6x
    // site-wide, i.e. effectively orphaned). `about` is a schema.org-valid
    // WebSite property (domain: CreativeWork / domain Thing) and points the
    // site entity at the organization that actually operates it.
    about: { '@id': MANUFACTURING_CENTER_ID },
  };
}

export function buildImageObject(): ImageObject {
  return {
    '@type': 'ImageObject',
    '@id': LOGO_ID,
    // 2026-10-14: upgraded from /uploads/boze-cnc-ti-ico.png (39脳38 favicon)
    // to /uploads/boze-cnc-ti-ico-512.png per user authorization. The file is
    // actually 2048脳2048 (1:1 square, ~1.3MB PNG) -well above Google's 112脳112
    // minimum for logo rich result. Filename keeps the 512 suffix by user
    // convention; declared width/height reflect the actual pixel dimensions.
    // D9 (schema audit 2026-12-10): the served asset is the .webp copy -
    // scripts/postbuild-images.mjs converts every raster to WebP and DELETES
    // the original from dist/ (dist/uploads holds .webp only). The .png URL
    // was a 404 in production while encodingFormat still said image/png.
    // url/contentUrl now point at the .webp asset that is actually served.
    url: `${SITEROOT}/uploads/boze-cnc-ti-ico-512.webp`,
    contentUrl: `${SITEROOT}/uploads/boze-cnc-ti-ico-512.webp`,
    // schema-dts 2.x types `width`/`height` as Distance/QuantitativeValue, but
    // Google and schema.org both accept plain pixel integers. Cast keeps the
    // emitted JSON-LD as numeric pixels.
    width: 2048 as unknown as ImageObject['width'],
    height: 2048 as unknown as ImageObject['height'],
    encodingFormat: 'image/webp',
    caption: 'Boze Titanium Manufacturing Center - Precision Titanium CNC Machining',
  };
}

export interface WebPageInput {
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  datePublished?: string | null;
  /**
   * WebPage.dateModified (ISO 8601). WebPage is a CreativeWork, so this is a
   * schema.org-valid property. Emitted ONLY when the caller supplies a real
   * review date - never defaulted to build time, which would be a fabricated
   * freshness signal.
   */
  dateModified?: string | null;
  /**
   * F3 -绔欑偣瀹炰綋鍥俱€?
   * 浼犲叆 entity-registry.json 涓殑 entity.id 鍒楄〃锛屾湰鍑芥暟瑙ｆ瀽涓?
   * schema.org @id 寮曠敤骞朵互 WebPage.mentions 褰㈠紡杈撳嚭锛屼緵 LLM crawler
   * 寤虹珛璺ㄩ〉瀹炰綋鍏宠仈鍥俱€傛棤 page_url 鐨勫疄浣撹嚜鍔ㄨ烦杩囥€?
   */
  mentions?: string[];
  /**
   * AIO -Speakable CSS selectors. Targets in-page paragraphs that AIO
   * (Google AI Overviews) is permitted to cite as the authoritative answer
   * for voice / AI-summary features. Recommended: 3-5 thesis-first
   * paragraphs at the top of the page. Must match real DOM ids, e.g.
   * `['#aio-thesis-1', '#aio-thesis-2']`.
   *
   * Reference: https://schema.org/speakable
   */
  speakableSelectors?: string[];
  /**
   * 2026-12-09 — @id of the node that is this page's primary entity, used for
   * `WebPage.mainEntity`. The caller MUST pass an @id that is actually emitted
   * in the same @graph; when the page has no primary entity, omit this field
   * so `mainEntity` is not emitted at all (no dangling reference).
   */
  mainEntityId?: string;
}

export function buildWebPage(input: WebPageInput): WebPage {
  const { name, description, url, inLanguage, datePublished, dateModified, mentions, speakableSelectors, mainEntityId } = input;
  const mentionRefs = mentions ? refsFromIds(mentions) : [];
  const hasSpeakable = Array.isArray(speakableSelectors) && speakableSelectors.length > 0;
  return {
    '@type': 'WebPage',
    // 2026-12-09 — the WebPage @id was the bare page URL, which collided with
    // the Article / TechArticle / CollectionPage @ids (also the bare URL) and
    // produced two nodes with the same @id in one @graph. Give the WebPage its
    // own fragment so every node in the graph is uniquely addressable.
    '@id': `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage,
    // Bidirectional entity references (PDF fix 2026-10-14): close the
    // WebPage 鈫?BreadcrumbList and WebPage 鈫?Service pointers so graph
    // parsers (Google, LLM schema extractors) can resolve the page
    // surface area without re-traversing the @graph.
    // Use an absolute @id (page-scoped) so the WebPage 鈫?BreadcrumbList
    // pointer resolves to the actual `buildBreadcrumbList()` node in the
    // @graph. A relative `#breadcrumb` would fragment-resolve to
    // `<page-url>#breadcrumb` and surface as an orphan stub in Google
    // Rich Results Test (3rd BreadcrumbList entry with no itemListElement).
    breadcrumb: { '@id': `${url}#breadcrumb` },
    // 2026-12-09 — `mainEntity` was hard-coded to `${url}#service`, which was
    // a dangling reference on every page that does not emit a Service node
    // (blog posts, case studies, collection hubs, tooling pages...). The
    // caller now supplies the @id of the node that actually exists; when the
    // page has no primary entity, `mainEntity` is omitted entirely rather
    // than pointing at nothing.
    ...(mainEntityId ? { mainEntity: { '@id': mainEntityId } } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(mentionRefs.length > 0 ? { mentions: mentionRefs as unknown as WebPage['mentions'] } : {}),
    ...(hasSpeakable
      ? {
          // 2026-12-09 — schema-dts 2.x renamed the type to
          // `SpeakableSpecification` (schema.org/Speakable is the deprecated
          // alias). Emitting the current type keeps the AIO speakable signal
          // and satisfies the type checker.
          speakable: {
            '@type': 'SpeakableSpecification',
            cssSelector: speakableSelectors,
          } as unknown as WebPage['speakable'],
        }
      : {}),
  };
}

export interface BreadcrumbItem {
  position: number;
  name: string;
  item: string;
}

/**
 * Single FAQ Q&A pair. Mirrors the schema.org Question / acceptedAnswer shape
 * used by buildFaqPage(). Plain strings so callers can hardcode English
 * content or pass `t('...')` lookups directly.
 */
export interface FaqItem {
  question: string;
  answer: string;
}

export function buildBreadcrumbList(items: BreadcrumbItem[], pageUrl?: string): BreadcrumbList {
  return {
    '@type': 'BreadcrumbList',
    // 2026-12-09 — per-page @id. The previous site-wide `${SITEROOT}/#breadcrumb`
    // was shared by every page's @graph, so two different pages published the
    // SAME @id with different itemListElement content. Per-page fragments keep
    // every BreadcrumbList resolvable inside its own graph.
    '@id': pageUrl ? `${pageUrl}#breadcrumb` : `${SITEROOT}/#breadcrumb`,
    itemListElement: items.map((item) => ({
      '@type': 'ListItem',
      position: item.position,
      name: item.name,
      item: item.item,
    })),
  };
}

/**
 * Build a single schema.org Question entity.
 * Used inside buildFaqPage(). The acceptedAnswer.text holds the
 * plain-text answer.
 */
export function buildFaqEntry(item: FaqItem): Question {
  return {
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  };
}

/**
 * Build a schema.org FAQPage entity for a set of Q&A pairs.
 *
 * Per Google Search Central (2024+), FAQPage rich results are limited to
 * well-formed government / health Q&A. For B2B industrial pages we still emit
 * the entity so search engines and LLMs can ingest the structured Q&A pairs,
 * even though rich-result eligibility is restricted.
 */
export function buildFaqPage(input: {
  name: string;
  description?: string;
  url: string;
  inLanguage?: string;
  items: FaqItem[];
}): FAQPage {
  const faqId = `${input.url}#faq`;
  return {
    '@type': 'FAQPage',
    '@id': faqId,
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    url: input.url,
    ...(input.inLanguage ? { inLanguage: input.inLanguage } : {}),
    mainEntity: input.items.map((it) => buildFaqEntry(it)),
  };
}

/**
 * Single step inside a HowTo procedure. Mirrors the schema.org HowToStep
 * shape used by buildHowTo(). Plain strings so callers can hardcode English
 * content or pass `t('...')` lookups directly.
 *
 * Schema.org HowToStep reference:
 *   - position (int, required by Google rich-result guidelines)
 *   - name     (Text, recommended -short step title)
 *   - text     (Text, required -the step instruction itself)
 *   - url      (URL, optional -anchor to in-page section)
 */
export interface HowToStep {
  /** schema.org type discriminator. */
  '@type': 'HowToStep';
  name: string;
  text: string;
  /** 1-based ordinal position of the step within the procedure. */
  position: number;
  /** Optional in-page anchor URL the AI extractor should link the step to. */
  url?: string;
}

/**
 * A HowTo procedure -a recipe-style, step-by-step answer to a "how to"
 * question. Mirrors the schema.org HowTo shape used by buildHowTo().
 *
 * Designed for AIO (Google AI Overviews) extraction: the procedure appears
 * inline in the AI-generated summary when the user's query is procedural
 * (e.g. "how to choose a titanium grade", "how to qualify an AS9100
 * supplier"). Per Google Search Central, HowTo rich results require
 *   - name (required)
 *   - step (required, 鈮? item, each with name + text + position)
 *
 * Reference: https://schema.org/HowTo
 */
export interface HowToItem {
  /** Procedure title (e.g. "How to Choose the Right Titanium Grade"). */
  name: string;
  /** Short human-readable description of what the procedure accomplishes. */
  description: string;
  /** Ordered list of steps. Must have at least one item with position 鈮?1. */
  steps: HowToStep[];
  /** ISO 8601 duration string (e.g. "PT15M", "P1D"). Recommended. */
  totalTime?: string;
  /** Estimated cost as a MonetaryAmount-shaped value (USD). Optional. */
  estimatedCost?: { currency: string; value: number };
  /** Tools required (HowToTool shape). Plain strings render as Text. */
  tool?: string[];
  /** Supplies / materials required (HowToSupply shape). Plain strings render as Text. */
  supply?: string[];
}

/**
 * Build a single schema.org HowToStep entity.
 * Used inside buildHowTo().
 */
export function buildHowToStep(step: HowToStep): HowToStep {
  return {
      '@type': 'HowToStep',
      position: step.position,
      name: step.name,
      text: step.text,
      ...(step.url ? { url: step.url } : {}),
    };
}

/**
 * Build a schema.org HowTo entity for a step-by-step procedure.
 *
 * AIO (Google AI Overviews) heavily favours HowTo schemas for procedural
 * queries. Emitting this entity signals the AI engine that the page is
 * a primary candidate for "how to" summary citations.
 *
 * Reference: https://schema.org/HowTo
 *   Google rich-result requirements: https://developers.google.com/search/docs/appearance/structured-data/how-to
 */
export function buildHowTo(input: {
  /** URL of the page hosting the procedure -used to derive a unique @id. */
  url: string;
  inLanguage?: string;
  item: HowToItem;
}): HowTo {
  const howtoId = `${input.url}#howto`;
  return {
    '@type': 'HowTo',
    '@id': howtoId,
    name: input.item.name,
    description: input.item.description,
    ...(input.inLanguage ? { inLanguage: input.inLanguage } : {}),
    ...(input.item.totalTime ? { totalTime: input.item.totalTime } : {}),
    ...(input.item.estimatedCost
      ? {
          estimatedCost: {
            '@type': 'MonetaryAmount',
            currency: input.item.estimatedCost.currency,
            value: input.item.estimatedCost.value,
          },
        }
      : {}),
    ...(input.item.tool?.length
      ? {
          tool: input.item.tool.map((t) => ({ '@type': 'HowToTool', name: t })),
        }
      : {}),
    ...(input.item.supply?.length
      ? {
          supply: input.item.supply.map((s) => ({ '@type': 'HowToSupply', name: s })),
        }
      : {}),
    step: input.item.steps
      .slice()
      .sort((a, b) => (a.position ?? 0) - (b.position ?? 0))
      .map(buildHowToStep) as unknown as HowTo['step'],
  };
}

// 鈹€鈹€ Additional Entity Builders 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

export function buildCollectionPage(input: { name: string; description: string; url: string; mainEntity?: string }): CollectionPage {
  return {
    '@type': 'CollectionPage',
    // 2026-12-09 — was the bare page URL, which collided with the WebPage
    // @id (now `${url}#webpage`). Give the CollectionPage its own fragment.
    '@id': `${input.url}#collection`,
    name: input.name,
    description: input.description,
    url: input.url,
    isPartOf: { '@id': WEBSITE_ID },
    ...(input.mainEntity ? { mainEntity: { '@id': input.mainEntity } } : {}),
  };
}

export function buildItemList(input: {
  name: string;
  url: string;
  numberOfItems?: number;
  items?: { name: string; url: string }[];
}): ItemList {
  return {
    '@type': 'ItemList',
    '@id': `${input.url}#item-list`,
    name: input.name,
    url: input.url,
    ...(input.numberOfItems != null ? { numberOfItems: input.numberOfItems } : {}),
    ...(input.items?.length
      ? {
          itemListElement: input.items.map((it, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: it.name,
            url: it.url,
          })),
        }
      : {}),
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
  };
}

/**
 * Build a schema.org ItemList entity for a comparison table (e.g. "Grade 5
 * vs Grade 23"). AIO heavily cites comparison tables for "best X for Y"
 * queries. Each row is emitted as a ListItem referencing a Product @id,
 * with the comparison criteria exposed via additionalProperty.
 *
 * Reference: https://schema.org/ItemList
 */
export function buildComparisonList(input: {
  /** URL of the page hosting the comparison table -used to derive a unique @id. */
  url: string;
  /** Comparison-table heading (e.g. "Grade 5 vs Grade 23 (Ti-6Al-4V ELI)"). */
  name: string;
  /** Short human-readable description of what is being compared. */
  description?: string;
  /**
   * Compared entities. Each item must reference an existing schema.org @id
   * (Product, Service, etc.) so the ItemList links back into the site-wide
   * entity graph.
   */
  items: { '@id': string; name: string; description?: string }[];
  /**
   * Comparison criteria as PropertyValue rows. AIO uses these to render
   * feature-by-feature cells in the AI summary table.
   */
  criteria?: { name: string; values: Record<string, string | number> }[];
}): ItemList {
  const comparisonId = `${input.url}#comparison-list`;
  return {
    '@type': 'ItemList',
    '@id': comparisonId,
    name: input.name,
    ...(input.description ? { description: input.description } : {}),
    url: input.url,
    numberOfItems: input.items.length,
    // ItemList item is a cross-page @id reference to an existing Product entity.
    // Do NOT re-declare @type / name / description inline -Google treats inline
    // re-declarations as a Product owned by the host page and complains about
    // missing offers/review/aggregateRating on a page that is actually a BlogPosting.
    // Schema.org / Google guidance: a referenced Thing carries only @id.
    itemListElement: input.items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: { '@id': it['@id'] },
    })),
    ...(input.criteria?.length
      ? {
          additionalProperty: input.criteria.map((c) => ({
            '@type': 'PropertyValue',
            name: c.name,
            value: c.values,
          })),
        }
      : {}),
  };
}

export function buildService(input: {
  name: string;
  description: string;
  url: string;
  category?: string;
  /**
   * 2026-12-09 — Service.image (ThingBase). Carried when a page's part
   * attributes (image / identifier / material) are folded into the single
   * Service node instead of a separate part node.
   */
  image?: string;
  /**
   * Schema.org Service.serviceType -e.g. "Precision CNC Machining",
   * "3/4/5-axis CNC machining". Forwarded verbatim when provided.
   * IMPORTANT: only declare processes the page actually advertises.
   */
  serviceType?: string;
  /**
   * Schema.org Service.areaServed -geographic scope. For the cnc.bozemetal.com
   * site (export-only B2B), "Worldwide" is the factually accurate default;
   * callers may override with a country/region list when serving a narrower
   * audience. Do NOT emit this for purely domestic services.
   */
  areaServed?: string | string[];
  /**
   * Quantitative capability claims forwarded to buildService().additionalProperty.
   * Each entry maps to a Schema.org PropertyValue. The values must be
   * verbatim from the page's visible body (not synthesised).
   */
  serviceAdditionalProperty?: { name: string; value: number | string; unitText?: string }[];
  /**
   * Page-scoped OfferCatalog attached to the Service via `hasOfferCatalog`.
   * Use it on a vertical landing page that enumerates a small set of core
   * capability lines (e.g. the titanium RC parts vertical). The site-wide
   * catalog (OFFER_CATALOG_ITEMS / buildOfferCatalog) stays the parent
   * catalog on the Organization; this is the page-level subset.
   *
   * Each item is emitted as an Offer whose itemOffered is a Service carrying
   * the capability name + serviceType and a `provider` @id pointer to the
   * global Organization (never a duplicated Organization definition).
   */
  offerCatalog?: {
    name: string;
    items: { name: string; serviceType?: string }[];
  };
  /**
   * 2026-12-10 — Schema.org Service.hasCertification.
   *
   * The page-level inline JSON-LD blocks used the NON-EXISTENT property
   * `hasCredential` (schema.org has no such property on Service) and typed
   * the value as `EducationalOccupationalCredential`. schema.org V30.1
   * declares `hasCertification` with rangeIncludes = `Certification` ONLY —
   * `EducationalOccupationalCredential` is a sibling type (it extends
   * `CredentialBase`, not `Certification`) and is therefore OUT OF RANGE for
   * `hasCertification`.
   *
   * Decision: emit `Certification` nodes (schema-dts native, no cast needed).
   * `Certification` extends `CreativeWorkBase`, so `name` is required.
   *
   * No `@id` is minted for these nodes (see handoff D3): they are inline
   * values on the Service, so they need no independently addressable
   * identifier and minting new URL fragments would touch the URL red line.
   */
  hasCertification?: { name: string; description?: string }[];
  /**
   * Schema.org additionalProperty (PropertyValue[]) -quantitative
   * capability claims that the page renders as visible text (tolerance,
   * surface finish, yield, monthly capacity, etc.). The values MUST be
   * verbatim from the page's visible body; do NOT synthesise or improve
   * precision beyond what the page actually says.
   */
  additionalProperty?: { name: string; value: number | string; unitText?: string }[];
  /**
   * 2026-12-09 — Part number / SKU carried on the Service entity.
   * schema.org `identifier` (ThingBase) is the honest home for a part number:
   * `Product.sku` no longer exists because the Product entity was migrated to
   * Service.
   */
  identifier?: string;
  /**
   * 2026-12-09 — Material grade carried on the Service entity.
   * schema.org Service has no `material` property, so the grade is exposed as
   * an `additionalProperty` / PropertyValue named "Material" (same pattern
   * already used by buildService's `additionalProperty` input).
   */
  material?: string;
}): Service {
  const properties: PropertyValue[] = [
    ...(input.material
      ? [{ '@type': 'PropertyValue' as const, name: 'Material', value: input.material }]
      : []),
    ...(input.additionalProperty ?? []).map((p) => ({
      '@type': 'PropertyValue' as const,
      name: p.name,
      value: p.value,
      ...(p.unitText ? { unitText: p.unitText } : {}),
    })),
  ];
  return {
    '@type': 'Service',
    // Service @id must NOT collide with the page-level WebPage @id (= input.url).
    // The site data layer (`src/data/services-schema.ts`) already canonicalizes
    // each hub-service to `${pageUrl}#service`, so we follow that convention.
    '@id': `${input.url}#service`,
    name: input.name,
    description: input.description,
    url: input.url,
    // WebPage keeps its canonical @id = input.url (no fragment) by convention;
    // mainEntityOfPage therefore points at the WebPage entity directly.
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
    provider: { '@id': ORG_ID },
    // Page-scoped OfferCatalog subset (e.g. the core capability lines of a
    // vertical landing page). The full export catalog stays on the
    // Organization (OFFER_CATALOG_ID) — this is the page-level subset.
    ...(input.offerCatalog
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: input.offerCatalog.name,
            itemListElement: input.offerCatalog.items.map((item, i) => ({
              '@type': 'ListItem' as const,
              position: i + 1,
              item: {
                '@type': 'Offer' as const,
                url: input.url,
                itemOffered: {
                  '@type': 'Service' as const,
                  name: item.name,
                  ...(item.serviceType ? { serviceType: item.serviceType } : {}),
                  provider: { '@id': ORG_ID },
                },
              },
            })),
          },
        }
      : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.image ? { image: input.image } : {}),
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    ...(input.areaServed ? { areaServed: input.areaServed } : {}),
    ...(input.identifier ? { identifier: input.identifier } : {}),
    ...(properties.length ? { additionalProperty: properties } : {}),
    ...(input.hasCertification?.length
      ? {
          hasCertification: input.hasCertification.map((c) => ({
            '@type': 'Certification' as const,
            name: c.name,
            ...(c.description ? { description: c.description } : {}),
          })),
        }
      : {}),
  };
}

/**
 * 2026-12-09 — Product → Service migration.
 *
 * `buildProduct()` is gone. Boze is a B2B export + made-to-order machining
 * business: there is no retail price, no stock SKU and no consumer review, so
 * a schema.org `Product` entity is a semantic error (and it makes GSC run the
 * retail product-enhancement check on every affected page). The two former
 * Product call sites are replaced by two Service builders:
 *
 *   - `buildPartService()`      → the procurement / part-supply entity
 *                                 (@id `${url}#part`)
 *   - `buildEquipmentService()` → the equipment showcase expressed as the
 *                                 machining capability it backs
 *                                 (@id `${url}#service`)
 *
 * Property mapping (schema.org applicability checked against schema-dts):
 *   sku            → identifier          (ThingBase)
 *   material       → additionalProperty   (Service has no `material`)
 *   datePublished  → WebPage.datePublished (Service is not a CreativeWork)
 *   manufacturer   → provider             (ServiceBase)
 *   image / category / brand / serviceType → kept (all valid on Service)
 *   offers / aggregateRating / review → NEVER emitted (B2B, no real data)
 */
export function buildPartService(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  category?: string;
  /** Part number / SKU → schema.org `identifier`. */
  sku?: string;
  /** Material grade (e.g. "Grade 5 Ti-6Al-4V") → `additionalProperty`. */
  material?: string;
  /** Service-type label, e.g. "Titanium Part Manufacturing & Supply". */
  serviceType?: string;
  /** Extra technical claims rendered as visible text on the page. */
  additionalProperty?: { name: string; value: number | string; unitText?: string }[];
}): Service {
  const properties: PropertyValue[] = [
    ...(input.material
      ? [{ '@type': 'PropertyValue' as const, name: 'Material', value: input.material }]
      : []),
    ...(input.additionalProperty ?? []).map((p) => ({
      '@type': 'PropertyValue' as const,
      name: p.name,
      value: p.value,
      ...(p.unitText ? { unitText: p.unitText } : {}),
    })),
  ];
  return {
    '@type': 'Service',
    '@id': `${input.url}#part`,
    name: input.name,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
    provider: { '@id': ORG_ID },
    brand: { '@id': BRAND_BOZE_CNC_TI_ID },
    ...(input.image ? { image: input.image } : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    ...(input.sku ? { identifier: input.sku } : {}),
    ...(properties.length ? { additionalProperty: properties } : {}),
    areaServed: B2B_MARKET_ISO_CODES,
  };
}

/**
 * 2026-12-09 — equipment showcase expressed as a Service.
 *
 * Decision (user-confirmed 2026-12-09): BOZE's machines are internal
 * production resources, not separately sold entities. An equipment page
 * describes the machining capability the machine backs, so the entity is a
 * `Service` at `${url}#service` — no separate `#equipment` fragment is
 * introduced. Equipment technical parameters (travel, axis count) are NOT
 * packed into `additionalProperty` in this change; they stay in the page body.
 */
export function buildEquipmentService(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  category?: string;
  /** Capability label the machine backs, e.g. "Precision CNC Machining". */
  serviceType?: string;
}): Service {
  return {
    '@type': 'Service',
    '@id': `${input.url}#service`,
    name: input.name,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { '@id': `${input.url}#webpage` },
    provider: { '@id': ORG_ID },
    brand: { '@id': BRAND_BOZE_CNC_TI_ID },
    ...(input.image ? { image: input.image } : {}),
    ...(input.category ? { category: input.category } : {}),
    ...(input.serviceType ? { serviceType: input.serviceType } : {}),
    areaServed: B2B_MARKET_ISO_CODES,
  };
}

export function buildArticle(input: {
  headline: string;
  description: string;
  url: string;
  author: string;
  datePublished: string;
  /**
   * ISO 8601 date string. Per schema.org/Article spec, dateModified indicates
   * when the article was last edited. Emitted as `dateModified` on the
   * Article/BlogPosting node so search engines can surface freshness signals.
   */
  dateModified?: string;
  image?: string;
  mainEntityOfPage?: string;
  /**
   * Schema.org article subtype. Defaults to the generic 'Article' for
   * backward compatibility. Blog pages pass `BlogPosting`, which is the
   * precise Article subtype defined by schema.org for blog posts and is
   * the recommended type for blog content per Google's structured-data
   * documentation.
   */
  articleType?: 'Article' | 'BlogPosting' | 'NewsArticle';
}): Article {
  return {
    '@type': input.articleType ?? 'Article',
    // 2026-12-09 — was the bare page URL, which collided with the WebPage
    // @id (now `${url}#webpage`). Give the Article its own fragment.
    '@id': `${input.url}#article`,
    headline: input.headline,
    description: input.description,
    url: input.url,
    author: { '@type': 'Person', name: input.author },
    datePublished: input.datePublished,
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': input.mainEntityOfPage || `${input.url}#webpage` },
    ...(input.image ? { image: input.image } : {}),
  };
}

/**
 * Schema.org TechArticle builder.
 *
 * TechArticle is the precise Article subtype for technical / engineering
 * content (per https://schema.org/TechArticle). It carries two
 * TechArticle-specific properties absent from the generic Article builder:
 *   - `proficiencyLevel` -declares the assumed reader knowledge tier.
 *   - `about`            -the technical subject the article covers (entity
 *                          link or string label). Used by Google to surface
 *                          the article in "expertise"-filtered search.
 *
 * Emitted only for `pageType === 'tech-article'` pages (Titanium Knowledge
 * Base, currently the only consumer). Backed by BaseLayout's
 * `articleHeadline` / `articleDescription` props, which `buildPageGraph`
 * already routes to this builder.
 */
export function buildTechArticle(input: {
  headline: string;
  description: string;
  url: string;
  author: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
  mainEntityOfPage?: string;
  /** Optional audience tier -'Expert' for engineer-facing deep-dives, 'Beginner' for intro material. */
  proficiencyLevel?: 'Beginner' | 'Expert';
  /** Technical subject -entity link, schema.org @id, or plain string. */
  about?: string | readonly string[];
}): TechArticle {
  return {
    '@type': 'TechArticle',
    // 2026-12-09 — was the bare page URL (collided with the WebPage @id).
    '@id': `${input.url}#techarticle`,
    headline: input.headline,
    description: input.description,
    url: input.url,
    author: { '@type': 'Person', name: input.author },
    datePublished: input.datePublished,
    ...(input.dateModified ? { dateModified: input.dateModified } : {}),
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: { '@id': input.mainEntityOfPage || `${input.url}#webpage` },
    ...(input.image ? { image: input.image } : {}),
    ...(input.proficiencyLevel ? { proficiencyLevel: input.proficiencyLevel } : {}),
    ...(input.about ? { about: input.about } : {}),
  };
}

// 鈹€鈹€ Page type detection 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

export function detectPageType(path: string, explicit?: PageType): PageType {
  if (explicit) return explicit;
  if (path === '/' || path === '') return 'home';
  if (path.startsWith('/services')) return path.split('/').filter(Boolean).length > 1 ? 'service-detail' : 'services-hub';
  if (path.startsWith('/parts')) return path.split('/').filter(Boolean).length > 1 ? 'part-detail' : 'parts-hub';
  if (path.startsWith('/standard-parts')) return path.split('/').filter(Boolean).length > 1 ? 'standard-part-detail' : 'standard-parts-hub';
  if (path.startsWith('/mill-products')) return path.split('/').filter(Boolean).length > 1 ? 'standard-part-detail' : 'mill-products-hub';
  if (path.startsWith('/products')) return path.split('/').filter(Boolean).length > 1 ? 'product-detail' : 'products-hub';
  if (path.startsWith('/tools')) return path.split('/').filter(Boolean).length > 1 ? 'tool-detail' : 'tools-hub';
  if (path.startsWith('/equipment')) return path.split('/').filter(Boolean).length > 1 ? 'equipment-detail' : 'generic';
  if (path.startsWith('/blog/category')) return 'blog-index';
  if (path.startsWith('/blog/page/')) return 'blog-index';
  if (path.startsWith('/blog') && path.split('/').filter(Boolean).length > 1) return 'blog-post';
  if (path.startsWith('/blog')) return 'blog-index';
  if (path.startsWith('/case-studies')) return path.split('/').filter(Boolean).length > 1 ? 'case-study' : 'case-studies';
  if (path.startsWith('/materials')) return 'materials';
  if (path.startsWith('/capabilities')) return 'capabilities';
  if (path.startsWith('/industries')) return 'industries';
  if (path.startsWith('/resources')) return 'resources';
  if (path.startsWith('/rfq') || path.startsWith('/contact')) return 'rfq';
  return 'generic';
}

// 鈹€鈹€ Breadcrumb builder 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

/** Short breadcrumb labels for product hub sub-pages (not present in NAVIGATION). */
const BREADCRUMB_LABELS: Record<string, string> = {
  '/products': 'Products & Solutions',
  '/products/systems': 'Engineering Systems',
  '/products/industries': 'Industries Served',
  '/products/materials': 'Materials Library',
  '/products/capabilities': 'Capabilities',
  '/products/product-entities': 'Component Library',
  '/products/component-library': 'Component Library',
  '/products/standards': 'Standards',
  // Titanium Parts (top-level B2B procurement entry, English nav)
  '/parts': 'Titanium Parts',
  // Solutions sub-hubs (Buyer Search Intelligence Phase G 路 Mill Products)
  '/mill-products': 'Titanium Mill Products',
  '/mill-products/plates-sheets': 'Titanium Plate & Sheet Stock',
  '/mill-products/bars-rods': 'Titanium Bar & Rod Stock',
  '/mill-products/tubes-pipes': 'Titanium Tube & Pipe Stock',
  '/mill-products/wire': 'Titanium Wire Stock',
  '/mill-products/foil-coils': 'Titanium Foil & Coil Stock',
  '/mill-products/mesh': 'Titanium Mesh Stock',
  '/mill-products/dental-titanium-disc': 'Dental Titanium CAD/CAM Disc Blanks',
  // Solutions sub-hubs (Buyer Search Intelligence Phase H 路 Standard Parts)
  '/standard-parts': 'Titanium Standard Parts',
  '/standard-parts/flanges': 'Titanium Flanges',
  '/standard-parts/pipe-fittings': 'Titanium Pipe Fittings',
  '/standard-parts/fasteners': 'Titanium Fasteners',
  '/standard-parts/machined-components': 'CNC Machined Standard Components',
  '/parts/titanium-cnc-parts': 'Titanium CNC Parts',
  '/parts/titanium-fabricated-parts': 'Titanium Fabricated Parts',
  '/parts/titanium-pipe-components': 'Titanium Pipe Components',
  '/parts/titanium-marine-parts': 'Titanium Marine Parts',
  '/parts/titanium-uav-components': 'Titanium UAV Components',
  '/parts/titanium-motorsport-parts': 'Titanium Motorsport Parts',
  '/parts/titanium-medical-components': 'Titanium Medical Components',
  '/parts/titanium-anode': 'Titanium Anodes',
  // 2026-11-27 — dedicated hydrofoil vertical (breadcrumb label for the
  // auto-derived BreadcrumbList; the page also passes explicit
  // breadcrumbItems so the JSON-LD matches the visible breadcrumb).
  '/parts/titanium-hydrofoil-fuselage-and-hardware': 'Titanium Hydrofoil Fuselage & Hardware',
  // 2026-12-04 — dedicated titanium RC parts vertical (breadcrumb label).
  '/parts/custom-titanium-rc-parts': 'Custom Titanium RC Parts',
  // 2026-12-07 — dedicated titanium fishing parts vertical (breadcrumb label).
  '/parts/custom-titanium-fishing-parts': 'Custom Titanium Fishing Parts',
  // 2026-12-08 — dedicated titanium PEM electrolyzer parts vertical (breadcrumb label).
  '/parts/titanium-pem-electrolyzer-parts': 'Titanium PEM Electrolyzer Parts',
  // 2026-12-10 — dedicated titanium thermowell and tube sheet verticals for the
  // chemical & battery recycling cluster (breadcrumb labels).
  '/parts/titanium-thermowells': 'Titanium Thermowells',
  '/parts/titanium-tube-sheets': 'Titanium Tube Sheets',
};

const humanizeSeg = (seg: string) =>
  seg.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

export function buildBreadcrumbItems(
  path: string,
  seoConfig: Record<string, any>,
  siteUrl: string,
  lang: string,
  homeLabel: string,
): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [
    { position: 1, name: homeLabel, item: siteUrl },
  ];

  const segments = path.split('/').filter(Boolean);
  let accumulated = '';

  for (const seg of segments) {
    accumulated += `/${seg}`;
    const entry = seoConfig[accumulated];
    const name = BREADCRUMB_LABELS[accumulated] || entry?.name || entry?.title?.[lang] || humanizeSeg(seg);
    items.push({
      position: items.length + 1,
      name,
      item: `${siteUrl}${accumulated}/`,
    });
  }

  return items;
}

// 鈹€鈹€ SchemaPageData 鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€鈹€

export interface SchemaPageData {
  pageName: string;
  pageDescription: string;
  pageUrl: string;
  inLanguage?: string;

  breadcrumbItems?: BreadcrumbItem[];

  // Article / blog
  articleHeadline?: string;
  articleDescription?: string;
  articleAuthor?: string;
  articleDatePublished?: string | null;
  /** ISO 8601 last-modified timestamp for Article/BlogPosting schema. */
  articleDateModified?: string | null;
  articleImage?: string;
  /**
   * P2-7 -TechArticle-specific: a string or array of strings describing
   * the technical subject the article covers. Forwarded to
   * schema.org/TechArticle.about. Falls back to a generic titanium-machining
   * label when caller omits it.
   */
  articleAbout?: string | readonly string[];

  // Service
  serviceName?: string;
  serviceDescription?: string;
  serviceCategory?: string;
  /**
   * Schema.org Service.serviceType forwarded to buildService(). Optional;
   * omit when the page does not advertise a specific service-type label.
   * For cnc.bozemetal.com (export-only B2B) the default areaServed is
   * "Worldwide"; callers may pass a country/region list when narrower.
   */
  serviceType?: string;
  /**
   * Schema.org Service.areaServed forwarded to buildService(). For the
   * cnc.bozemetal.com export-only B2B funnel, the default is "Worldwide".
   * Pass a country/region list when the page explicitly serves a narrower
   * audience (e.g. a domestic-only landing page).
   */
  serviceAreaServed?: string | string[];
  /**
   * Extra technical claims about the Service, rendered as
   * `additionalProperty` PropertyValue entries. Declared here because
   * buildPageGraph forwards it to buildService() in the service-detail,
   * industry-detail, standard-part-detail and product-detail branches.
   */
  serviceAdditionalProperty?: { name: string; value: number | string; unitText?: string }[];
  /**
   * Page-scoped OfferCatalog for the Service entity (see buildService()
   * `offerCatalog`). Enumerates the core capability lines of a vertical
   * landing page. The site-wide catalog stays on the Organization.
   */
  serviceOfferCatalog?: { name: string; items: { name: string; serviceType?: string }[] };
  /**
   * 2026-12-10 — Schema.org Service.hasCertification (see buildService()).
   * Forwarded into the Service node of the service-detail / part-detail /
   * standard-part-detail branches.
   */
  serviceHasCertification?: { name: string; description?: string }[];
  /**
   * 2026-12-10 — explicit override for `WebPage.mainEntity`.
   *
   * The author page emits a `Person` entity that blk0 cannot infer (no
   * pageType covers "Person as primary entity"), and the page-level inline
   * WebPage node that used to carry `about → Person` was removed because it
   * duplicated blk0's `#webpage` @id. This prop lets the page point blk0's
   * WebPage at the Person node it still owns.
   *
   * The @id MUST exist in the same page @graph (page-local scope) — the
   * `check-schema-references` gate enforces that.
   */
  mainEntityId?: string;

  // Product
  productName?: string;
  productDescription?: string;
  productImage?: string;
  productCategory?: string;
  productDatePublished?: string | null;
  /**
   * B2B Request-Quote URL. Retained as an accepted-but-ignored no-op.
   *
   * GSC Merchant Listings fix (2026-10-21): this used to auto-inject a
   * price-less `Offer` (MadeToOrder -> /rfq/) into every product-detail /
   * standard-part-detail Product. Google reads any `Product.offers` as a retail
   * Merchant Listing and then requires B2C-only fields that do not apply to a
   * made-to-order machining business. Passing this prop no longer produces an
   * Offer; the RFQ relationship is carried by `Organization.makesOffer`
   * (Service) and the site-wide `OfferCatalog` instead.
   */
  productRfqUrl?: string;
  /** Phase 3 -Product SKU. Per-page override of the entity's own sku field. */
  productSku?: string;
  /** Phase 3 -Product material (e.g. "Grade 5 Ti-6Al-4V"). Maps to schema.org Product.material. */
  productMaterial?: string;
  /**
   * Offer.deliveryLeadTime. Only emitted when a real numeric price produces an
   * Offer node; ignored for the B2B made-to-order Product entities (which
   * surface lead time in on-page content and via the Service entity's
   * `additionalProperty`).
   */
  productDeliveryLeadTime?: string;
  /**
   * P0-1 -关闭 standard-part-detail 页面的 Product 实体。
   *
   * 背景：GSC 对任何带 Product 的页面启动零售商品增强校验，要求
   * offers.price / review / aggregateRating / availability。本站是 B2B
   * 出口 + 按图/按样报价，无零售价与用户评价，这些字段无法真实提供，
   * 补齐即等于伪造数据。故按 schema-issues.md P0-1「修类型不伪造字段」，
   * 对「按产品形态报价」的采购落地页（/mill-products/*）关闭 Product，
   * 改由 Service + WebPage.mentions 承载实体语义。
   *
   * 仅对 standard-part-detail 生效；/standard-parts/* 保持 Product。
   * 缺省 undefined → 全站行为零变化。
   */
  suppressProductEntity?: boolean;
  /**
   * Phase 3 -Override howToItem for product-detail pages. When the page has
   * a spec-driven manufacturing_process list, pass it as a HowToItem so the
   * main graph emits a single HowTo entity without a parallel page-level script.
   */
  productHowto?: HowToItem;
  /**
   * Phase 3 -Override faqItems for product-detail pages. When the page has
   * a spec-driven FAQ list, pass it as a FaqItem[] so the main graph emits a
   * single FAQPage entity without a parallel page-level script.
   */
  productFaqItems?: FaqItem[];

  // Tool (Phase 2C) -WebApplication entity for /tools/<slug>/ pages
  toolName?: string;
  toolDescription?: string;
  toolCategory?: string;
  toolSubCategory?: string;
  /** Optional path (relative to SITEROOT) for the RFQ Offer link from a tool. */
  toolRfqPath?: string;

  // Collection / listing
  collectionName?: string;
  collectionDescription?: string;
  itemCount?: number;
  items?: { name: string; url: string }[];

  /**
   * FAQPage structured-data items. When provided, buildPageGraph will emit
   * an additional FAQPage entity (Question / acceptedAnswer pairs) regardless
   * of pageType. Use for service-detail / product / blog pages where the
   * visible accordion Q&A should be machine-readable.
   */
  faqItems?: FaqItem[];
  /** Optional human-readable label for the FAQPage entity. */
  faqName?: string;

  /**
   * AIO -HowTo structured-data item. When provided, buildPageGraph will emit
   * an additional HowTo entity (recipe-style step-by-step procedure) regardless
   * of pageType. Use for procedural content pages that answer a "how to"
   * query (e.g. "how to choose a titanium grade", "how to qualify an AS9100
   * supplier"). Google AI Overviews heavily favour HowTo schemas for procedural
   * queries and may cite the procedure inline in the AI summary.
   */
  howtoItem?: HowToItem;

  /**
   * F3 -Entity graph @id references. Pass an array of `entity.id` from
   * `data/entities/entity-registry.json`; each is resolved to a schema.org
   * @id + @type reference and emitted under WebPage.mentions.
   *
   * Use this for hub pages (industries, capabilities, materials, parts)
   * to declare "this page is about these entities" -enables LLM crawlers
   * to build a site-wide entity graph even without crawling every detail
   * page.
   */
  mentions?: string[];
  /**
   * AIO -Speakable CSS selectors. Targets in-page paragraphs that AIO
   * (Google AI Overviews) is permitted to cite as the authoritative answer
   * for voice / AI-summary features. Recommended: 3-5 thesis-first
   * paragraphs at the top of the page. Must match real DOM ids, e.g.
   * `['#aio-thesis-1', '#aio-thesis-2']`.
   *
   * Reference: https://schema.org/speakable
   */
  speakableSelectors?: string[];
  /**
   * AIO -Comparison-table ItemList. When provided, buildPageGraph emits an
   * additional ItemList entity where each ListItem references an existing
   * Product @id and the comparison criteria are exposed via PropertyValue.
   * AIO cites comparison tables for "best X for Y" queries.
   */
  comparisonList?: {
    name: string;
    description?: string;
    items: { '@id': string; name: string; description?: string }[];
    criteria?: { name: string; values: Record<string, string | number> }[];
  };
}

/**
 * Build the full @graph for a page.
 *
 * Every page always gets:
 *   Organization  (@id: #boze-org)
 *   WebSite       (publisher 鈫?#boze-org)
 *   WebPage       (isPartOf 鈫?#boze-website)
 *   BreadcrumbList (if items provided)
 *
 * Additional entities are added based on pageType.
 */
/**
 * 2026-12-09 — resolve the @id of the page's primary entity, used for
 * `WebPage.mainEntity`.
 *
 * The previous implementation hard-coded `${url}#service`, which produced a
 * dangling reference on every page that does not emit a Service node (blog
 * posts, case studies, collection hubs, tooling pages, product pages that
 * only emit a part node, ...). Each branch below returns an @id that is
 * actually emitted by the matching `switch` case in `buildPageGraph`, or
 * `undefined` when the page has no primary entity (in which case `mainEntity`
 * is omitted entirely rather than pointing at nothing).
 */
function resolveMainEntityId(pageType: PageType, data: SchemaPageData): string | undefined {
  const u = data.pageUrl;
  // 2026-12-10 — an explicit override always wins: the page owns that entity
  // (e.g. the author page's Person node) and blk0 must point at it.
  if (data.mainEntityId) return data.mainEntityId;
  switch (pageType) {
    case 'services-hub':
    case 'products-hub':
    case 'parts-hub':
    case 'tools-hub':
    case 'blog-index':
    case 'case-studies':
    case 'standard-parts-hub':
    case 'mill-products-hub':
      // Collection pages: the CollectionPage node is the primary entity.
      return data.collectionName ? `${u}#collection` : undefined;
    case 'service-detail':
      return data.serviceName ? `${u}#service` : undefined;
    case 'industry-detail':
      // 2026-12-09 — industry pages express the Industry → Systems → Parts
      // hierarchy through a CollectionPage + ItemList (previously an inline
      // JSON-LD block on the page with Product/hasVariant nodes). When the
      // page supplies `collectionName`, the collection node is the primary
      // entity; otherwise the service node is.
      if (data.collectionName) return `${u}#collection`;
      return data.serviceName ? `${u}#service` : undefined;
    case 'standard-part-detail':
      // The Service node (procurement service) is primary. When the page
      // has no service entity but DOES emit a part node (no serviceName,
      // productName present, part node not suppressed), the part node is
      // the primary entity.
      if (data.serviceName) return `${u}#service`;
      if (data.productName && !data.suppressProductEntity) return `${u}#part`;
      return undefined;
    case 'product-detail':
    case 'part-detail':
      // These pages emit exactly ONE node: a Service at `#service` when the
      // page supplies `serviceName` (the part attributes are folded into
      // it), otherwise a part Service at `#part`. The emitted node is the
      // primary entity.
      if (data.serviceName) return `${u}#service`;
      if (data.productName) return `${u}#part`;
      return undefined;
    case 'equipment-detail':
      return data.productName ? `${u}#service` : undefined;
    case 'tool-detail':
      return data.toolName ? `${u}#webapp` : undefined;
    case 'blog-post':
    case 'case-study':
      return data.articleHeadline ? `${u}#article` : undefined;
    case 'tech-article':
      return data.articleHeadline ? `${u}#techarticle` : undefined;
    default:
      return undefined;
  }
}

export function buildPageGraph(pageType: PageType, data: SchemaPageData) {
  // `unknown[]` (not Record<string, unknown>[]) -the builders return
  // schema-dts leaf interfaces (and unions containing `string`), which
  // carry no index signature. Every consumer treats nodes as opaque
  // JSON-LD values, so the wider array type is the honest annotation and
  // removes a family of false-positive TS2345 errors at the push sites.
  const graph: unknown[] = [];

  // 1. Legal Organization + Brands + Manufacturing Center + WebSite -every page
  graph.push(buildOrganization());
  graph.push(...buildBrands());
  graph.push(buildAS9100Certification());
  graph.push(buildIATF16949Certification());
  graph.push(buildManufacturingCenter());
  graph.push(buildImageObject());
  graph.push(buildWebSite());

  // 1b. B2B export-market Country nodes + OfferCatalog -every page. The
  //     Country nodes are the @id targets for every areaServed declaration
  //     (Organization, makesOffer Service, catalog items); the OfferCatalog
  //     enumerates the nine export service lines so any single page crawl
  //     resolves Boze's full OEM/ODM catalog.
  graph.push(...buildMarketCountries());
  graph.push(buildOfferCatalog());

  // 2. WebPage -every page
  graph.push(buildWebPage({
    name: data.pageName,
    description: data.pageDescription,
    url: data.pageUrl,
    inLanguage: data.inLanguage ?? 'en-US',
    datePublished: data.articleDatePublished ?? null,
    dateModified: data.articleDateModified ?? null,
    mentions: data.mentions,
    speakableSelectors: data.speakableSelectors,
    // 2026-12-09 — `mainEntity` must point at a node that actually exists in
    // this @graph. resolveMainEntityId() mirrors the switch below exactly.
    // 2026-12-10 — data.mainEntityId overrides the switch (author page's
    // Person node lives in the page-level block, not in blk0).
    mainEntityId: resolveMainEntityId(pageType, data),
  }));

  // 3. Breadcrumb
  if (data.breadcrumbItems?.length) {
    graph.push(buildBreadcrumbList(data.breadcrumbItems, data.pageUrl));
  }

  // 4. FAQ (opt-in -independent of pageType so it works on service-detail,
  //    product-detail, blog-post, etc. when an accordion is present).
  if (data.faqItems?.length) {
    graph.push(buildFaqPage({
      name: data.faqName ?? `${data.pageName} -Frequently Asked Questions`,
      url: data.pageUrl,
      inLanguage: data.inLanguage ?? 'en-US',
      items: data.faqItems,
    }));
  }

  // 4b. AIO -HowTo (opt-in -independent of pageType). Emits a recipe-style
  //     step-by-step procedure entity that Google AI Overviews can extract
  //     for procedural "how to" queries.
  if (data.howtoItem?.steps?.length) {
    graph.push(buildHowTo({
      url: data.pageUrl,
      inLanguage: data.inLanguage ?? 'en-US',
      item: data.howtoItem,
    }));
  }

  // 4c. AIO -Comparison ItemList (opt-in -independent of pageType). Emits
  //     an ItemList entity referencing existing Product @ids, with comparison
  //     criteria as PropertyValue rows. AIO cites comparison tables for
  //     "best X for Y" queries.
  if (data.comparisonList?.items?.length) {
    graph.push(buildComparisonList({
      url: data.pageUrl,
      name: data.comparisonList.name,
      ...(data.comparisonList.description ? { description: data.comparisonList.description } : {}),
      items: data.comparisonList.items,
      ...(data.comparisonList.criteria?.length ? { criteria: data.comparisonList.criteria } : {}),
    }));
  }

  // 5. Type-specific entities
  switch (pageType) {
    case 'services-hub':
    case 'products-hub':
    case 'parts-hub':
    case 'tools-hub':
    case 'blog-index':
    case 'case-studies':
      if (data.collectionName) {
        const itemListId = `${data.pageUrl}#item-list`;
        graph.push(buildCollectionPage({
          name: data.collectionName,
          description: data.collectionDescription ?? data.pageDescription,
          url: data.pageUrl,
          mainEntity: data.items?.length ? itemListId : undefined,
        }));
        graph.push(buildItemList({
          name: data.collectionName,
          url: data.pageUrl,
          numberOfItems: data.itemCount,
          items: data.items,
        }));
      }
      // F4 -services-hub exposes Service + Article entities (Product removed in
      // Phase 2B, 2026-09-12 -see schema-issues.md P0-1 and P2-4). Hubs must
      // not emit Product entities because GSC then applies the retail-Product
      // enhancement check (review / aggregateRating / price / priceCurrency /
      // availability) and reports 5 false-positive warnings on every B2B hub
      // page. The "Custom Titanium CNC Parts" concept is correctly modeled as
      // Product on the per-part detail pages only.
      if (pageType === 'services-hub') {
        if (data.serviceName) {
          graph.push(buildService({
            name: data.serviceName,
            description: data.serviceDescription ?? data.pageDescription,
            url: data.pageUrl,
            category: data.serviceCategory,
            ...(data.serviceType ? { serviceType: data.serviceType } : {}),
            ...(data.serviceAreaServed ? { areaServed: data.serviceAreaServed } : { areaServed: B2B_MARKET_ISO_CODES }),
            ...(data.serviceAdditionalProperty?.length
              ? { additionalProperty: data.serviceAdditionalProperty }
              : {}),
          }));
        }
        if (data.articleHeadline && data.articleDatePublished) {
          graph.push(buildArticle({
            headline: data.articleHeadline,
            description: data.articleDescription ?? data.pageDescription,
            url: data.pageUrl,
            author: data.articleAuthor || 'BOZE CNC Ti Engineering Team',
            datePublished: data.articleDatePublished,
            // 2026-12-10 — mainEntityOfPage must point at the WebPage entity
            // (`${pageUrl}#webpage`), not at the bare page URL. Passing the bare
            // URL here overrode buildArticle's own default and produced a
            // dangling reference on every services-hub article page.
          }));
        }
      }
      break;

    case 'service-detail':
      if (data.serviceName) {
        graph.push(buildService({
          name: data.serviceName,
          description: data.serviceDescription ?? data.pageDescription,
          url: data.pageUrl,
          category: data.serviceCategory,
          ...(data.serviceType ? { serviceType: data.serviceType } : {}),
          ...(data.serviceAreaServed ? { areaServed: data.serviceAreaServed } : { areaServed: B2B_MARKET_ISO_CODES }),
          ...(data.serviceAdditionalProperty?.length
            ? { additionalProperty: data.serviceAdditionalProperty }
            : {}),
          ...(data.serviceOfferCatalog ? { offerCatalog: data.serviceOfferCatalog } : {}),
          ...(data.serviceHasCertification?.length
            ? { hasCertification: data.serviceHasCertification }
            : {}),
        }));
      }
      break;

    // 2026-12-09 — Product → Service migration (plan decision C3).
    // The industry pages used to carry a hand-written inline JSON-LD block
    // (`CollectionPage` + `hasPart`/`hasVariant` nodes typed `Product`).
    // The hierarchy is now expressed by the single schema authority:
    //   CollectionPage + ItemList  (when collectionName / items provided)
    //   Service                    (when serviceName provided)
    case 'industry-detail':
      if (data.collectionName) {
        const industryItemListId = `${data.pageUrl}#item-list`;
        graph.push(buildCollectionPage({
          name: data.collectionName,
          description: data.collectionDescription ?? data.pageDescription,
          url: data.pageUrl,
          mainEntity: data.items?.length ? industryItemListId : undefined,
        }));
        graph.push(buildItemList({
          name: data.collectionName,
          url: data.pageUrl,
          numberOfItems: data.itemCount,
          items: data.items,
        }));
      }
      if (data.serviceName) {
        graph.push(buildService({
          name: data.serviceName,
          description: data.serviceDescription ?? data.pageDescription,
          url: data.pageUrl,
          category: data.serviceCategory,
          ...(data.serviceType ? { serviceType: data.serviceType } : {}),
          ...(data.serviceAreaServed ? { areaServed: data.serviceAreaServed } : { areaServed: B2B_MARKET_ISO_CODES }),
          ...(data.serviceAdditionalProperty?.length
            ? { additionalProperty: data.serviceAdditionalProperty }
            : {}),
          // 2026-12-23 — forward Service.hasCertification on the industry-detail
          // branch too (same shape the service-detail branch already emits at
          // buildService input line ~1926). Without this spread the prop is
          // silently dropped for /industries/* pages. Only pages that pass the
          // prop are affected.
          ...(data.serviceHasCertification?.length
            ? { hasCertification: data.serviceHasCertification }
            : {}),
        }));
      }
      break;

    // Phase H -Buyer Search Intelligence. /standard-parts/ Hub + sub-Hubs.
    // Both pageTypes share the same graph-emission shape:
    //   CollectionPage + ItemList  (when collectionName / items provided)
    //   Service                   (when serviceName provided -no inline
    //                              JSON-LD needed, F4 compliance)
    // Phase G-2.2: now also emits a Product entity for the standard-part-detail
    // case when productName (or serviceName as fallback) is present, with
    // deliveryLeadTime forwarded from productDeliveryLeadTime. The product
    // hub (`standard-parts-hub`) still does NOT emit Product -that's the
    // procurement landing page, not a per-SKU page.
    case 'standard-parts-hub':
    case 'standard-part-detail':
    // 2026-12-03 — /mill-products/ hub. Dedicated pageType (NOT folded into
    // 'products-hub', which is shared by the six /products/ hubs and must not
    // gain a Service entity site-wide). Emits the same shape as /parts/:
    // CollectionPage + ItemList + Service — no Product (product-form
    // procurement pages are not retail goods, see P0-1 notes above).
    case 'mill-products-hub':
      if (data.collectionName) {
        const itemListId = `${data.pageUrl}#item-list`;
        graph.push(buildCollectionPage({
          name: data.collectionName,
          description: data.collectionDescription ?? data.pageDescription,
          url: data.pageUrl,
          mainEntity: data.items?.length ? itemListId : undefined,
        }));
        graph.push(buildItemList({
          name: data.collectionName,
          url: data.pageUrl,
          numberOfItems: data.itemCount,
          items: data.items,
        }));
      }
      if (data.serviceName) {
        graph.push(buildService({
          name: data.serviceName,
          description: data.serviceDescription ?? data.pageDescription,
          url: data.pageUrl,
          category: data.serviceCategory,
          ...(data.serviceType ? { serviceType: data.serviceType } : {}),
          ...(data.serviceAreaServed ? { areaServed: data.serviceAreaServed } : { areaServed: B2B_MARKET_ISO_CODES }),
          ...(data.serviceAdditionalProperty?.length
            ? { additionalProperty: data.serviceAdditionalProperty }
            : {}),
        }));
      }
      // Phase G-2.2: opt-in Product entity for standard-part-detail (not
      // standard-parts-hub, which remains a procurement landing page).
      //
      // GSC Merchant Listings fix (2026-10-21): the RFQ `Offer` injection was
      // removed here. A price-less `Offer` on a `Product` makes Google run the
      // B2C retail Merchant Listings check, which then errors on missing
      // price/priceSpecification and warns on availability /
      // hasMerchantReturnPolicy / shippingDetails. These parts are made-to-order
      // B2B goods quoted per drawing, so no Offer is emitted at all — the
      // procurement path stays expressed by the Service entity above plus the
      // site-wide Organization.makesOffer / OfferCatalog nodes.
      // P0-1 (2026-12-03): the Product entity is opt-out via
      // `suppressProductEntity`. Rationale: GSC runs the retail product
      // enhancement check on ANY page carrying a Product entity and then
      // demands offers.price / review / aggregateRating / availability.
      // BOZE is a B2B export + made-to-order business quoting per drawing or
      // per specification — there is no retail price, no stock SKU and no
      // consumer review, so those fields cannot be supplied truthfully.
      // Filling them would mean fabricating data. Instead we fix the TYPE:
      // the /mill-products/* family (product-form procurement landing pages)
      // opts out of Product and carries its entity semantics through
      // Service + WebPage.mentions instead.
      //
      // /standard-parts/* keeps Product — those pages describe genuine
      // piece-goods parts where a Product entity is the correct modelling.
      // Default (undefined) → `!undefined === true` → behaviour unchanged
      // for every existing page. Do not remove this switch.
      // 2026-12-09 — Product → Service migration (plan decision D2).
      //
      // The former `buildProduct()` node for standard-part-detail is replaced
      // by `buildPartService()`, which emits a `Service` at `${url}#part`.
      // Rationale: these are made-to-order B2B parts quoted per drawing /
      // per specification. There is no retail price, no stock SKU and no
      // consumer review, so a schema.org `Product` entity was a semantic
      // error and made GSC run the retail product-enhancement check.
      //
      // D2 — duplicate-entity removal: the Service node pushed above and this
      // part node carried the SAME name on every /standard-parts/* page (the
      // page H1 was passed as both `productName` and `serviceName`). A page
      // must not carry two `Service` nodes with one name. So the part node is
      // only emitted when the page has NO service entity — i.e. when the page
      // is genuinely about one specific procured part. When both exist, the
      // part attributes are folded into the single Service node above.
      //
      // `suppressProductEntity` keeps its meaning ("suppress the part node")
      // so the /mill-products/* family — a product-form procurement landing
      // page — carries its entity semantics through the Service +
      // WebPage.mentions nodes only.
      if (pageType === 'standard-part-detail' && !data.suppressProductEntity && !data.serviceName && data.productName) {
        graph.push(buildPartService({
          name: data.productName,
          description: data.productDescription ?? data.serviceDescription ?? data.pageDescription,
          url: data.pageUrl,
          image: data.productImage,
          category: data.productCategory,
          ...(data.productSku ? { sku: data.productSku } : {}),
          ...(data.productMaterial ? { material: data.productMaterial } : {}),
        }));
      }
      break;

    case 'product-detail':
    case 'part-detail':
      // Phase 2C — part-detail emits BOTH the part-supply entity and the
      // Service (the manufacturing capability that backs the part). This
      // matches the B2B reality: customer procures a Part, but the Part is
      // fulfilled by a custom Manufacturing Service. See schema-issues.md P1-2.
      // Phase 3 — product-detail now accepts sku / material / howto / faqItems
      // via SchemaPageData (previously only emitted via parallel page-level
      // JSON-LD blocks; see product-entities/[...slug].astro pre-Phase 3).
      //
      // 2026-12-09 — Product → Service migration: the part node is now a
      // `Service` at `${url}#part` (see buildPartService for the property
      // mapping). `datePublished` moved to WebPage.datePublished because
      // Service is not a schema.org CreativeWork.
      //
      // 2026-12-09 — duplicate-entity removal (plan decision D2): a page must
      // not carry two `Service` nodes with the same name. The /parts/* pages
      // pass the SAME string as `productName` and `serviceName` (the page H1),
      // so emitting both a part node and a service node produced two
      // identically-named entities. Now:
      //   - serviceName present  → ONE Service node at `${url}#service`; the
      //     part attributes (image / identifier / material) are folded into it.
      //   - no serviceName       → ONE Service node at `${url}#part` (the page
      //     is about a specific procured part, e.g. /products/product-entities/*).
      const hasService = !!data.serviceName;
      if (hasService) {
        graph.push(buildService({
          name: data.serviceName as string,
          description: data.serviceDescription ?? data.productDescription ?? data.pageDescription,
          url: data.pageUrl,
          category: data.serviceCategory ?? data.productCategory,
          ...(data.serviceType ? { serviceType: data.serviceType } : {}),
          ...(data.serviceAreaServed ? { areaServed: data.serviceAreaServed } : { areaServed: B2B_MARKET_ISO_CODES }),
          ...(data.serviceAdditionalProperty?.length
            ? { additionalProperty: data.serviceAdditionalProperty }
            : {}),
          ...(data.productImage ? { image: data.productImage } : {}),
          ...(data.productSku ? { identifier: data.productSku } : {}),
          ...(data.productMaterial ? { material: data.productMaterial } : {}),
          ...(data.serviceHasCertification?.length
            ? { hasCertification: data.serviceHasCertification }
            : {}),
        }));
      } else if (data.productName) {
        graph.push(buildPartService({
          name: data.productName,
          description: data.productDescription ?? data.pageDescription,
          url: data.pageUrl,
          image: data.productImage,
          category: data.productCategory,
          ...(data.productSku ? { sku: data.productSku } : {}),
          ...(data.productMaterial ? { material: data.productMaterial } : {}),
        }));
      }
      // Phase 3 -product-detail page-level HowTo (manufacturing_process) is
      // now expressed via productHowto prop. The main graph emits a single
      // HowTo entity in the unified @graph.
      if (data.productHowto && data.productHowto.steps?.length) {
        graph.push(buildHowTo({
          url: data.pageUrl,
          inLanguage: data.inLanguage ?? 'en-US',
          item: data.productHowto,
        }));
      }
      // Phase 3 -product-detail FAQ (specEntry?.data.faqs or data.faq) now
      // expressed via productFaqItems prop. Falls back to existing faqItems if
      // the page-level override is not provided (backwards-compatible).
      if (data.productFaqItems?.length && !data.faqItems?.length) {
        graph.push(buildFaqPage({
          name: data.faqName ?? `${data.pageName} -Frequently Asked Questions`,
          url: data.pageUrl,
          inLanguage: data.inLanguage ?? 'en-US',
          items: data.productFaqItems,
        }));
      }
      break;

    // Phase 2C — equipment-detail emits an entity WITHOUT an Offer
    // (equipment pages are showcase, not retail sale). Mirrors part-detail
    // structure for consistency. See docs/schema-audit/schema-issues.md P1-5.
    //
    // 2026-12-09 — Product → Service migration (user-confirmed decision):
    // BOZE's machines are internal production resources, not separately sold
    // entities. An equipment page describes the machining capability the
    // machine backs, so the entity is a `Service` at `${url}#service` — no
    // separate `#equipment` fragment is introduced. The capability label is
    // taken verbatim from the page's own equipment category (e.g.
    // "CNC Machining", "Metrology & Tooling"), so nothing is synthesised.
    // Machine travel / axis count stay in the page body — they are NOT
    // packed into `additionalProperty` in this change.
    case 'equipment-detail':
      if (data.productName) {
        graph.push(buildEquipmentService({
          name: data.productName,
          description: data.productDescription ?? data.pageDescription,
          url: data.pageUrl,
          image: data.productImage,
          category: data.productCategory,
          ...(data.productCategory ? { serviceType: data.productCategory } : {}),
        }));
      }
      break;

    // Phase 2C -tool-detail emits a WebApplication entity (interactive
    // engineering calculators / utilities). NOT a Product -tools are free
    // utilities, not retail goods. See schema-issues.md P1-6.
    case 'tool-detail':
      if (data.toolName) {
        graph.push({
          '@type': 'WebApplication',
          '@id': `${data.pageUrl}#webapp`,
          url: data.pageUrl,
          name: data.toolName,
          description: data.toolDescription ?? data.pageDescription,
          applicationCategory: data.toolCategory ?? 'EngineeringApplication',
          applicationSubCategory: data.toolSubCategory,
          operatingSystem: 'Web Browser',
          browserRequirements: 'Modern browser with JavaScript enabled',
          inLanguage: data.inLanguage ?? 'en-US',
          isPartOf: { '@id': WEBSITE_ID },
          provider: { '@id': ORG_ID },
          // Free engineering tools -link to RFQ for downstream manufacturing
          // service, but do NOT fabricate availability/price.
          ...(data.toolRfqPath ? { offers: { '@type': 'Offer', url: `${SITEROOT}${data.toolRfqPath}`, availability: 'https://schema.org/MadeToOrder', itemOffered: { '@type': 'Service', name: data.toolName } } } : {}),
        });
      }
      break;

    // Phase 2C -case-study emits Article (NOT BlogPosting). Procurement
    // evidence pages are not blog content. See schema-issues.md P1-1.
    case 'case-study':
      if (data.articleHeadline) {
        graph.push(buildArticle({
          headline: data.articleHeadline,
          description: data.articleDescription ?? data.pageDescription,
          url: data.pageUrl,
          author: data.articleAuthor ?? 'Boze Titanium Manufacturing Center',
          datePublished: data.articleDatePublished ?? new Date().toISOString(),
          image: data.articleImage,
          // 2026-12-10 — no explicit mainEntityOfPage: buildArticle's default
          // (`${url}#webpage`) resolves to the WebPage node in this same graph.
          // The previous bare `data.pageUrl` produced a dangling reference.
          // Generic Article (not BlogPosting) -case studies are procurement
          // evidence, not blog content.
          articleType: 'Article',
        }));
      }
      break;

    case 'blog-post':
      if (data.articleHeadline) {
        graph.push(buildArticle({
          headline: data.articleHeadline,
          description: data.articleDescription ?? data.pageDescription,
          url: data.pageUrl,
          author: data.articleAuthor ?? 'Boze Titanium Manufacturing Center',
          datePublished: data.articleDatePublished ?? new Date().toISOString(),
          // Only emit dateModified when caller provides one -avoids
          // a fabricated value that would mislead search engines.
          ...(data.articleDateModified ? { dateModified: data.articleDateModified } : {}),
          image: data.articleImage,
          // 2026-12-10 — no explicit mainEntityOfPage: buildArticle's default
          // (`${url}#webpage`) resolves to the WebPage node in this same graph.
          // schema.org Article subtype: BlogPosting is the precise match for
          // blog content per Google's structured-data documentation. The
          // generic 'Article' fallback would also be valid but less specific.
          articleType: 'BlogPosting',
        }));
      }
      break;

    // P2-7 -Titanium Knowledge Base hub page emits a TechArticle entity.
    // Drives the page-level structured-data so Google's "expertise" filter
    // can surface the page for technical / engineering queries. Same prop
    // surface as the blog-post case (articleHeadline / articleDescription /
    // articleAuthor / articleDatePublished / articleDateModified).
    case 'tech-article':
      if (data.articleHeadline) {
        graph.push(buildTechArticle({
          headline: data.articleHeadline,
          description: data.articleDescription ?? data.pageDescription,
          url: data.pageUrl,
          author: data.articleAuthor ?? 'Boze Titanium Engineering Center',
          datePublished: data.articleDatePublished ?? new Date().toISOString(),
          ...(data.articleDateModified ? { dateModified: data.articleDateModified } : {}),
          image: data.articleImage,
          // 2026-12-10 — no explicit mainEntityOfPage: buildTechArticle's default
          // (`${url}#webpage`) resolves to the WebPage node in this same graph.
          proficiencyLevel: 'Expert',
          about: data.articleAbout ?? 'Titanium CNC Machining, ASTM/AMS Standards, Grade 5 / Grade 23 Selection',
        }));
      }
      break;

    default:
      // 'home', 'materials', 'capabilities', 'industries', 'resources', 'rfq', 'generic'
      // already have Org + WebSite + WebPage + Breadcrumb
      break;
  }

  return clean({ '@context': 'https://schema.org', '@graph': graph });
}
