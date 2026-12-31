// Site configuration
import { isRouteAvailableInLang } from './route-availability.mjs';

export const SITE = {
  title: 'Boze Titanium Manufacturing Center',
  description: 'Boze Titanium Manufacturing Center, operated by Baoji Boze Metal Products Co., Ltd., provides precision titanium manufacturing services including CNC machining, additive manufacturing, fabrication and finishing under AS9100D quality systems.',
  url: 'https://cnc.bozemetal.com',
  author: 'Boze Titanium Manufacturing Center',
} as const;

/** A single link inside a mega-menu column. */
export interface NavChildItem {
  name: string;
  href: string;
  /**
   * Optional locale-aware fallback href.  Used when `href` is an English-only
   * route (e.g. the grade-machining pages) and the current locale has no
   * counterpart: the nav then points at the localized twin of the same
   * subject instead of dropping the item altogether.
   */
  localizedHref?: string;
  /** Optional one-line micro-copy rendered under the link label. */
  description?: string;
  /** Optional visual emphasis (used for the primary item of a column). */
  highlight?: boolean;
}

/** One column of a mega-menu dropdown. */
export interface NavColumn {
  heading: string;
  items: NavChildItem[];
  /** Optional "see all" link pinned to the bottom of the column. */
  hub?: { name: string; href: string };
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavColumn[];
  /**
   * Optional "see everything" entry rendered as the FIRST item of the mobile
   * accordion (desktop shows it as the dropdown bottom-bar CTA).  Points at the
   * top-level hub of the dropdown, e.g. Services -> /services/.
   */
  hub?: { name: string; href: string };
  /** Optional bottom bar of the mega-menu (grades strip + conversion CTA). */
  footer?: {
    left: string;
    cta: { name: string; href: string };
  };
}

/**
 * Filter a nav-item tree by route availability for the given locale.
 * Items (or sub-items) whose href is not available in `lang` are dropped.
 * Empty columns/children are also removed to keep the nav tidy.
 */
function filterNavByLang(items: NavItem[], lang: string): NavItem[] {
  return items
    .map((item) => {
      if (!item.children) {
        return isRouteAvailableInLang(item.href, lang) ? item : null;
      }
      const filteredChildren = item.children
        .map((col) => ({
          ...col,
          items: col.items
            // A child whose primary href does not exist in this locale may
            // declare a `localizedHref` (the same subject, translated).  When
            // that twin is available we keep the item and point it there, so
            // the 5-column structure survives in every locale instead of
            // collapsing to 4 columns.
            .map((c) =>
              isRouteAvailableInLang(c.href, lang) || !c.localizedHref
                ? c
                : isRouteAvailableInLang(c.localizedHref, lang)
                  ? { ...c, href: c.localizedHref }
                  : c
            )
            .filter((c) => isRouteAvailableInLang(c.href, lang)),
          // A column hub link pointing at an unavailable route must be dropped
          // too — otherwise a non-EN locale would render a link to an EN-only
          // page, violating the "0-link entry" rule documented below.
          hub: col.hub && isRouteAvailableInLang(col.hub.href, lang) ? col.hub : undefined,
        }))
        .filter((col) => col.items.length > 0);
      if (filteredChildren.length === 0) return null;
      // Same treatment for the mega-menu bottom-bar CTA.
      const footer =
        item.footer && isRouteAvailableInLang(item.footer.cta.href, lang)
          ? item.footer
          : undefined;
      // Drop the parent if its own href is unavailable AND it has no surviving children 鈥?rare
      if (!isRouteAvailableInLang(item.href, lang)) {
        return { ...item, children: filteredChildren, footer };
      }
      return { ...item, children: filteredChildren, footer };
    })
    .filter((x): x is NavItem => x !== null);
}

export const NAVIGATION: NavItem[] = [
  { name: 'Home', href: '/' },
  {
    // 2026-12-15 — Services mega-menu rewritten as a 5-column FULL-CHAIN
    // architecture (raw material → forming → cutting → machining → grades →
    // surface / additive / value-added). Every href below is a verified live
    // route (dist/<path>/index.html exists AND the URL appears in the
    // aggregated dist/sitemap-*.xml set). No new routes were invented.
    //
    // Column map:
    //   1 RAW MATERIAL & FORMING              → /titanium-forming-heavy-manufacturing/*
    //   2 CUTTING & FABRICATION               → /titanium-fabrication-services/*
    //   3 CNC MACHINING                       → /titanium-cnc-machining-services/*
    //   4 MATERIAL GRADES MACHINING           → /titanium-cnc-machining-services/grade-*
    //   5 SURFACE, ADDITIVE & VALUE-ADDED     → /titanium-surface-treatment/*,
    //                                             /titanium-additive-manufacturing/*,
    //                                             /laser-marking-custom-logo/,
    //                                             /branded-custom-packaging-services/
    //
    // The three branch hubs (Fabrication / CNC / Surface) are marked
    // `highlight: true` so they render in the accent colour above their
    // sub-items, mirroring the existing Solutions dropdown pattern.
    name: 'Services',
    href: '/services/',
    // The dropdown's main hub entry — points at the existing /services/ hub.
    // Rendered as the first item of the mobile accordion and as the
    // dropdown bottom-bar CTA on desktop.
    hub: { name: 'All Titanium Services', href: '/services/' },
    children: [
      {
        heading: 'Raw Material & Forming',
        items: [
          { name: 'Raw Material Preparation & Sizing', href: '/titanium-forming-heavy-manufacturing/raw-material-preparation-sizing/' },
          { name: 'Titanium Forging', href: '/titanium-forming-heavy-manufacturing/titanium-forging/' },
          { name: 'Titanium Extrusion', href: '/titanium-forming-heavy-manufacturing/titanium-extrusion/' },
          // 2026-12-15 — visual hierarchy fix: `highlight` now means
          // "branch hub" (rendered as a neutral pill/card link), NOT "orange".
          // Only the three branch hubs keep it, so the panel no longer sprays
          // orange across every sub-group row.
          { name: 'Titanium Forming & Heavy Manufacturing', href: '/titanium-forming-heavy-manufacturing/' },
        ],
      },
      {
        heading: 'Cutting & Fabrication',
        items: [
          { name: 'Titanium Fabrication Services', href: '/titanium-fabrication-services/', highlight: true },
          { name: 'Laser Cutting (Sheet & Tube)', href: '/titanium-fabrication-services/laser-cutting/' },
          { name: 'Waterjet Cutting', href: '/titanium-fabrication-services/waterjet-cutting/' },
          { name: 'Titanium Welding & Assembly', href: '/titanium-fabrication-services/titanium-welding-assembly/' },
        ],
      },
      {
        heading: 'CNC Machining',
        items: [
          { name: 'Titanium CNC Machining Services', href: '/titanium-cnc-machining-services/', highlight: true },
          { name: 'CNC Milling & Turning', href: '/titanium-cnc-machining-services/cnc-milling-turning/' },
          { name: 'Wire EDM Machining', href: '/titanium-cnc-machining-services/wire-edm-machining/' },
          { name: '3/5-Axis CNC Machining', href: '/titanium-cnc-machining-services/3-5-axis-cnc-machining/' },
          { name: 'Custom Industrial Components', href: '/titanium-cnc-machining-services/custom-industrial-components/' },
        ],
      },
      {
        // 2026-10-14 — navigation slim-down per Buyer Search Intelligence:
        // only the 3 flagship grades (Grade 2 / 5 / 23) appear in the top
        // dropdown. The other 7 grade sub-pages are still reachable from
        // the /titanium-cnc-machining-services/ hub page card grid, the
        // /materials/ dimension, keywordMap, and sitemaps — no orphan.
        heading: 'Material Grades Machining',
        items: [
          // 2026-12-15 — the three grade-machining pages exist in English only
          // (EN_ONLY_PREFIXES in src/config/route-availability.mjs). Each item
          // therefore declares `localizedHref`: the translated grade page of
          // the same alloy, so the column survives in all 12 locales instead
          // of disappearing and leaving a 4-column menu.
          { name: 'Grade 2 CP-Ti Machining', href: '/titanium-cnc-machining-services/grade-2-titanium-cnc-machining/', localizedHref: '/materials/grade-2/' },
          { name: 'Grade 5 Ti-6Al-4V Machining', href: '/titanium-cnc-machining-services/grade-5-titanium-cnc-machining/', localizedHref: '/materials/grade-5/' },
          { name: 'Grade 23 Ti-6Al-4V ELI Machining', href: '/titanium-cnc-machining-services/grade-23-titanium-cnc-machining/', localizedHref: '/materials/grade-23/' },
        ],
      },
      {
        heading: 'Surface, Additive & Value-Added',
        items: [
          { name: 'Titanium Surface Treatment', href: '/titanium-surface-treatment/', highlight: true },
          { name: 'Anodizing', href: '/titanium-surface-treatment/anodizing/' },
          { name: 'Chemical Passivation', href: '/titanium-surface-treatment/chemical-passivation/' },
          { name: 'Polishing & Sandblasting', href: '/titanium-surface-treatment/polishing-sandblasting/' },
          { name: 'Titanium Additive Manufacturing', href: '/titanium-additive-manufacturing/' },
          { name: '3D Printing (SLM / DMLS)', href: '/titanium-additive-manufacturing/3d-printing-slm/' },
          { name: 'Rapid Prototyping', href: '/titanium-additive-manufacturing/rapid-prototyping/' },
          { name: 'Low-Volume Production', href: '/titanium-additive-manufacturing/low-volume-production/' },
          { name: 'Laser Marking & Custom Logo', href: '/laser-marking-custom-logo/' },
          { name: 'Branded & Custom Packaging', href: '/branded-custom-packaging-services/' },
        ],
      },
    ],
    // Bottom bar of the dropdown: full-chain positioning statement (left) +
    // the primary link into the /services/ hub (right).
    footer: {
      left: 'Baoji Titanium Valley Full-Chain Manufacturing · From Raw Material & Forging to CNC Machining & Finishing',
      cta: { name: 'Explore All Titanium Services', href: '/services/' },
    },
  },
  {
    name: 'Materials',
    href: '/materials/',
    hub: { name: 'All Titanium Materials', href: '/materials/' },
    children: [
      {
        heading: 'Commercial & Core Grades',
        items: [
          { name: 'Grade 5 Titanium (Ti-6Al-4V)', href: '/materials/grade-5/', highlight: true },
          { name: 'Grade 23 Titanium (Ti-6Al-4V ELI)', href: '/materials/grade-23/' },
          { name: 'Grade 2 Titanium', href: '/materials/grade-2/' },
          { name: 'Grade 1 Titanium', href: '/materials/grade-1/' },
          { name: 'Grade 3 Titanium', href: '/materials/grade-3/' },
          { name: 'Grade 4 Titanium', href: '/materials/grade-4/' },
          { name: 'ELI Grade 4 Titanium', href: '/materials/grade-4-eli/' },
          { name: 'Grade 9 Titanium (Ti-3Al-2.5V)', href: '/materials/grade-9/' },
        ],
      },
      {
        heading: 'Specialty Alloys & Comparison',
        items: [
          { name: 'Titanium Alloy Comparison', href: '/materials/#comparison', highlight: true },
          { name: 'Grade 6 Titanium (Ti-5Al-2.5Sn)', href: '/materials/grade-6/' },
          { name: 'Grade 19 Beta Titanium (Ti-10V-2Fe-3Al)', href: '/materials/grade-19/' },
          { name: 'Grade 21 Beta Alloy (Ti-15V-3Cr-3Sn-3Al)', href: '/materials/grade-21/' },
          { name: 'Grade 6242 Aerospace Ti (Ti-6Al-2Sn-4Zr-2Mo)', href: '/materials/grade-6242/' },
          { name: 'Ti-5Al-5V-5Mo-3Cr High Strength', href: '/materials/ti-5553/' },
          { name: 'Ti-6211 Marine Grade (Ti-6Al-2Nb-1Ta-0.8Mo)', href: '/materials/ti-6211/' },
        ],
      },
      {
        heading: 'ASTM & ISO Standards',
        items: [
          { name: 'ASTM B348', href: '/materials/astm-b348/' },
          { name: 'ASTM B265', href: '/materials/astm-b265/' },
          { name: 'ASTM B381', href: '/materials/astm-b381/' },
          { name: 'ASTM B338', href: '/materials/astm-b338/' },
          { name: 'ASTM B861', href: '/materials/astm-b861/' },
          { name: 'ASTM F67', href: '/materials/astm-f67/' },
          { name: 'ASTM F136', href: '/materials/astm-f136/' },
          { name: 'ASTM F86', href: '/materials/astm-f86/' },
          { name: 'ISO 5832-3', href: '/materials/iso-5832-3/' },
          { name: 'ISO 5832-11', href: '/materials/iso-5832-11/' },
        ],
      },
      {
        heading: 'AMS, MIL & Additive',
        items: [
          { name: 'AMS 4911', href: '/materials/ams-4911/' },
          { name: 'AMS 4928', href: '/materials/ams-4928/' },
          { name: 'AMS 4943', href: '/materials/ams-4943/' },
          { name: 'AMS 4944', href: '/materials/ams-4944/' },
          { name: 'AMS 2488', href: '/materials/ams-2488/' },
          { name: 'MIL-T-9047', href: '/materials/mil-t-9047/' },
          { name: 'ASTM F2924', href: '/materials/astm-f2924/' },
          { name: 'ASTM F3001', href: '/materials/astm-f3001/' },
        ],
      },
    ],
    // Bottom bar of the dropdown: material-supply strip (left) + the hub link
    // into /materials/ (right). Both point at the EXISTING /materials/ route.
    footer: {
      left: 'Full Titanium Material Supply · Ingot, Bar, Plate, Forging & Custom Specs',
      cta: { name: 'Explore All Titanium Materials', href: '/materials/' },
    },
  },
  {
    name: 'Capabilities',
    href: '/capabilities/',
    // 2026-12-14 — B2B mega-menu refactor: 3 columns + bottom bar.
    // Every href below is a verified live route (dist/<path>/index.html exists AND
    // the URL appears in the aggregated dist/sitemap-*.xml set). No new routes
    // were invented. The column hubs point at the existing master hubs:
    //   /capabilities/            (capability master hub)
    //   /blog/quality-standards/  (Quality & Standards — Hub)
    //   /blog/procurement-services/ (Procurement & Services — Hub)
    // The two blog hubs are English-only pages (verified: absent from the
    // sitemap of all 11 non-default locales), so they are registered in
    // route-availability.mjs EN_ONLY_PREFIXES and get filtered out of the
    // non-English nav by filterNavByLang() — no cross-language dead links.
    children: [
      {
        heading: 'Machining & Engineering',
        items: [
          {
            name: 'Manufacturing Capabilities',
            href: '/capabilities/manufacturing/',
            description: 'Production infrastructure & titanium processes',
          },
          {
            name: 'Equipment Inventory',
            href: '/equipment/',
            description: 'Machine list, tooling & CMM assets',
          },
          {
            name: 'Production Capacity',
            href: '/capabilities/capacity/',
            description: 'Prototype to volume production',
          },
          {
            name: 'Engineering & DFM Support',
            href: '/capabilities/engineering/',
            description: 'DFM review & tolerance support',
          },
        ],
        hub: { name: 'All Capabilities', href: '/capabilities/' },
      },
      {
        heading: 'Quality & Compliance',
        items: [
          {
            name: 'Quality Assurance & Testing',
            href: '/capabilities/quality/',
            description: 'AS9100D QA process & CMM reports',
          },
          {
            name: 'Material Traceability',
            href: '/capabilities/traceability/',
            description: 'Heat, lot & MTR traceability',
          },
          {
            name: 'Certifications & Compliance',
            href: '/capabilities/compliance/',
            description: 'Compliance scope & certification standards',
          },
        ],
        hub: { name: 'Quality Standards', href: '/blog/quality-standards/' },
      },
      {
        heading: 'Lead Time & Logistics',
        items: [
          {
            name: 'Lead Time Guide',
            href: '/capabilities/lead-time/',
            description: 'Sample, prototype & production tiers',
          },
          {
            name: 'Logistics & Shipping',
            href: '/capabilities/logistics/',
            description: 'Incoterms, packaging & freight',
          },
        ],
        hub: { name: 'Delivery & Supply', href: '/blog/procurement-services/' },
      },
    ],
    // Bottom bar: capability spec strip (left) + conversion CTA (right).
    // The CTA targets the site's existing RFQ endpoint (/rfq/) — there is no
    // /contact/ route in this project, and we never invent one.
    footer: {
      left: 'Grades: Gr.2, Gr.5 (Ti-6Al-4V) · 3/5-Axis CNC · CMM ±0.005–0.05 mm · MTR Traceable',
      cta: { name: 'Request Capability & Quote', href: '/rfq/' },
    },
  },
  {
    name: 'Industries',
    // 2026-09-17 dead-link audit 鈥?trailing slash to match canonical page URL.
    href: '/industries/',
    // 2026-12-16 — the Industries mega-menu was rebuilt as a 3-column full-width
    // layout (PRECISION & HIGH-TECH / ENERGY, CHEMICAL & MARINE / MEDICAL &
    // INDUSTRIAL). The hub entry is rendered as the FIRST item of the mobile
    // accordion, and the bottom-bar CTA points at the same /industries/ hub.
    // Zero new URLs: every href below is a pre-existing route.
    hub: { name: 'All Industries', href: '/industries/' },
    children: [
      {
        heading: 'Precision & High-Tech',
        items: [
          { name: 'Aerospace', href: '/industries/aerospace/' },
          { name: 'UAV & Drones', href: '/industries/uav-drones/' },
          { name: 'Semiconductor', href: '/industries/semiconductor/' },
          { name: 'AI Infrastructure & Optical Comms', href: '/industries/ai-infrastructure/' },
        ],
      },
      {
        heading: 'Energy, Chemical & Marine',
        items: [
          { name: 'Energy', href: '/industries/energy/' },
          // 2026-10-22 — EN-only vertical (see EN_ONLY_PREFIXES). Anchor text follows
          // the Buyer-Search nav rule: short (1-3 words), states the business
          // attribute, matches EU/US B2B procurement search habits.
          { name: 'Chemical', href: '/industries/chemical/' },
          { name: 'Marine', href: '/industries/marine/' },
          // 2026-10-22 - Yacht & superyacht refit vertical. Distinct from
          // "Marine": that entry is subsea/offshore (drilling hardware, NACE
          // pressure regime); this one is surface-launched pleasure craft under
          // class-society survey. Different buyer, different specification set.
          { name: 'Yacht & Superyacht', href: '/industries/yacht/' },
        ],
      },
      {
        heading: 'Medical & Industrial',
        items: [
          { name: 'Medical', href: '/industries/medical/' },
          { name: 'Industrial Equipment', href: '/industries/industrial-equipment/' },
          // 2026-10-22 — EN-only vertical (see EN_ONLY_PREFIXES). Deliberately
          // NOT "Luxury Retail & Boutique" — that reads as a boutique *store*
          // (ambiguous), whereas "Custom Hardware & Retail Displays" signals the
          // component supplier the buyer is actually looking for.
          { name: 'Custom Hardware & Retail Displays', href: '/industries/luxury-hardware-and-displays/' },
          // 2026-12-23 — EN-only vertical (see EN_ONLY_PREFIXES). IATF 16949
          // automotive + motorsport hub; filtered out of every non-en locale
          // by filterNavByLang().
          { name: 'Automotive & Racing', href: '/industries/automotive-racing/' },
        ],
      },
    ],
    // Bottom bar of the dropdown: positioning strip (left) + the primary link
    // into the /industries/ hub (right).
    footer: {
      left: 'Application-Driven Titanium Manufacturing · Supporting OEMs & Industrial Supply Chains',
      cta: { name: 'Explore All Industries', href: '/industries/' },
    },
  },
  {
    name: 'Resources',
    href: '/resources/',
    // 2026-12-16 — Resources mega-menu rebuilt as 4 columns with a dedicated
    // blog topic column. Every href is an existing verified route; no new URLs.
    hub: { name: 'All Resources', href: '/resources/' },
    children: [
      {
        heading: 'Company Entity & Proof',
        items: [
          { name: 'About Us', href: '/about/', highlight: true },
          { name: 'Case Studies', href: '/case-studies/' },
          { name: 'FAQs', href: '/resources/faq/' },
        ],
      },
      {
        heading: 'Technical Notes & Guides',
        items: [
          { name: 'Technical Notes & Guides', href: '/blog/', highlight: true },
          { name: 'How to Prevent Work Hardening, Chatter & Tool Wear', href: '/blog/problems-solutions/' },
          { name: 'Grade 2 vs. Grade 5 Selection Scenarios', href: '/blog/materials-grades/' },
          { name: 'CNC Tolerance, Wall Thickness & DFM Decisions', href: '/blog/design-dfm/' },
          { name: 'Which Milling, Turning, Drilling or EDM Process Fits?', href: '/blog/machining-processes/' },
          { name: 'Tolerance, Surface Finish & Inspection Troubleshooting', href: '/blog/quality-standards/' },
          { name: 'Baoji Titanium Supply Chain & Lead-Time Notes', href: '/blog/procurement-services/' },
        ],
      },
      {
        heading: 'Knowledge & Engineering',
        items: [
          { name: 'Titanium Knowledge Base', href: '/resources/titanium-knowledge-base/' },
          { name: 'Titanium Grades Guide', href: '/resources/titanium-grades-guide/' },
          { name: 'Design & Engineering Guides', href: '/resources/design-engineering-guide/' },
          { name: 'Manufacturing Insights', href: '/resources/manufacturing-insights/' },
          { name: 'Industry Applications', href: '/resources/industry-applications/' },
        ],
      },
      {
        heading: 'Tools & Downloads',
        items: [
          { name: 'Engineering Tools', href: '/tools/' },
          { name: 'Downloads', href: '/resources/downloads/' },
        ],
      },
    ],
    footer: {
      left: 'Technical Documentation, Material References & Company Profile for B2B Buyers',
      cta: { name: 'Explore All Resources', href: '/resources/' },
    },
  },
];

/**
 * Return the navigation structure for the given locale.
 *
 * Only English (the default locale) promotes "Solutions" 鈥?a top-level dropdown
 * that aggregates the four B2B procurement hubs (Custom Parts, the /products
 * Solutions hub, Standard Parts, Mill Products).  The dropdown is inserted
 * immediately after Home, giving the English order:
 *
 *     Home 鈫?Solutions (dropdown) 鈫?Services 鈫?Materials 鈫?...
 *
 * All other locales keep the shared NAVIGATION structure unchanged because the
 * localized product-hub pages are not built yet.
 *
 * Note: 'en' is the project DEFAULT_LANG (see src/i18n/ui.ts). We intentionally
 * compare against the literal instead of importing i18n/ui here, so the React
 * MobileMenu island does not pull the full translation dictionaries into the
 * client bundle.
 */
export function getNavigation(lang: string): NavItem[] {
  // Non-English locales: filter out nav items pointing to English-only paths.
  // This is the "0-link entry" rule: a URL not translated to the current
  // locale must not appear in the nav, hreflang alternate, or any internal
  // link 鈥?otherwise the crawler discovers it and 404s. (See
  // src/config/route-availability.mjs for the denylist.)
  if (lang !== 'en') return filterNavByLang(NAVIGATION, lang);

  // Solutions 鈥?the abbreviated English nav label. The dropdown aggregates the
  // four product hubs (Custom Parts, the /products/ Solutions hub, Standard
  // Parts, Mill Products). All hrefs end with `/` per the trailing-slash
  // mandate (.clinerules/宸ヤ綔鍖?Rules.txt 搂7).
  const solutionsItem: NavItem = {
    name: 'Solutions',
    href: '/products/',
    // 2026-12-14 — B2B mega-menu refactor: 3 columns + bottom bar.
    // Every href below is a verified live route (dist/<path>/index.html exists
    // AND the URL appears in the aggregated dist/sitemap-*.xml set). No new
    // routes were invented; no existing entries were dropped.
    children: [
      {
        heading: 'Custom CNC Machining',
        items: [
          {
            name: 'Custom Titanium Parts',
            href: '/parts/',
            // ±0.005–0.05 mm is the site-wide CMM-verified tolerance claim
            // (see /5-axis-titanium-machining/, /capabilities/supplier-evaluation/).
            description: 'CNC machining to ±0.005–0.05 mm, AS9100D · IATF 16949',
            highlight: true,
          },
          {
            name: 'Titanium Thermowells',
            href: '/parts/titanium-thermowells/',
            description: 'Chemical & battery recycling duty',
          },
          {
            name: 'Titanium Tube Sheets',
            href: '/parts/titanium-tube-sheets/',
            description: 'Heat-exchanger shell duty',
          },
        ],
        hub: { name: 'All Custom Parts', href: '/parts/' },
      },
      {
        heading: 'Industry Solutions',
        items: [
          {
            name: 'Titanium PEM Electrolyzer Parts',
            href: '/parts/titanium-pem-electrolyzer-parts/',
            description: 'Green hydrogen stack components',
          },
          {
            name: 'Titanium Hydrofoil Fuselage & Hardware',
            href: '/parts/titanium-hydrofoil-fuselage-and-hardware/',
            description: 'Grade 5 foil & hardware',
          },
          {
            name: 'Custom Titanium Fishing Parts',
            href: '/parts/custom-titanium-fishing-parts/',
            description: 'OEM salt-water tackle',
          },
          {
            name: 'Custom Titanium RC Parts',
            href: '/parts/custom-titanium-rc-parts/',
            description: 'OEM screw kits & CNC parts',
          },
          {
            name: 'Custom Titanium Snowmobile Parts',
            href: '/parts/custom-titanium-snowmobile-parts/',
            description: 'Powersports clutch bolts & kits',
          },
          {
            name: 'Custom Titanium Sensor Housings',
            href: '/parts/titanium-sensor-housings/',
            description: 'Subsea & industrial housings',
          },
        ],
        hub: { name: 'All Industry Solutions', href: '/products/' },
      },
      {
        // Mill Products sub-form access from the top Solutions dropdown.
        // Each entry is a real page under the hub; no fabricated routes.
        // Keep aligned with src/pages/mill-products/*.astro.
        heading: 'Standard & Mill Products',
        items: [
          {
            name: 'Titanium Standard Parts',
            href: '/standard-parts/',
            description: 'ASTM / ASME / DIN fasteners & fittings · IATF 16949',
          },
          { name: 'Titanium Bars & Rods', href: '/mill-products/bars-rods/', description: 'ASTM B348 · AMS 4928' },
          { name: 'Titanium Plates & Sheets', href: '/mill-products/plates-sheets/', description: 'ASME SB265 · AMS 4911' },
          { name: 'Titanium Tubes & Pipes', href: '/mill-products/tubes-pipes/', description: 'ASTM B338 / B861 / B862' },
          { name: 'Titanium Wire', href: '/mill-products/wire/', description: 'ASTM B863 · AMS 4951' },
          { name: 'Titanium Foil & Coils', href: '/mill-products/foil-coils/', description: 'ASTM B265 · AMS 4900' },
          { name: 'Titanium Woven Mesh', href: '/mill-products/mesh/', description: 'ASTM E2016 · ISO 9044' },
          { name: 'Titanium Ingots', href: '/mill-products/ingot/', description: 'ASTM B977 VAR melt' },
          { name: 'Dental Titanium Discs', href: '/mill-products/dental-titanium-disc/', description: 'CAD/CAM milling blank, ASTM F67/F136' },
        ],
        hub: { name: 'All Mill Products', href: '/mill-products/' },
      },
    ],
    // Bottom bar: material-grade strip on the left, conversion CTA on the right.
    // The CTA targets the site's existing RFQ endpoint (/rfq/) — there is no
    // /contact/ route in this project, and we never invent one.
    footer: {
      left: 'Grades: Gr.1, Gr.2, Gr.5 (Ti-6Al-4V) · ASTM / DIN / ISO',
      cta: { name: 'Upload CAD for Quote', href: '/rfq/' },
    },
  };
  const englishNav: NavItem[] = [];
  let solutionsInserted = false;

  for (const item of NAVIGATION) {
    englishNav.push(item);
    // Insert the Solutions dropdown immediately after Home, giving the English
    // order: Home 鈫?Solutions 鈫?Services 鈫?Materials 鈫?Capabilities 鈫?...
    if (item.href === '/' && !solutionsInserted) {
      englishNav.push(solutionsItem);
      solutionsInserted = true;
    }
  }

  // Safety net: keep Solutions even if Home were ever removed from NAVIGATION.
  if (!solutionsInserted) {
    englishNav.push(solutionsItem);
  }
  return englishNav;
}

export const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/baoji-boze-metal-products-co-ltd-25a0923aa',
  facebook: 'https://www.facebook.com/titaniummachinedparts/',
  instagram: 'https://www.instagram.com/boze.metal.products.company/',
  youtube: 'https://www.youtube.com/@boze-666',
} as const;
