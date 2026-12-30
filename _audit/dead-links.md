# Dead Link Report (Spider-style BFS)

**Generated**: 2026-12-30T02:23:42.802Z

## Summary

| Metric | Count |
|---|---|
| Sitemap routes | 4778 |
| HTML files in dist | 2485 |
| Internal refs crawled | 392223 |
| Unique targets | 2353 |
| Valid (in sitemap) | 2339 |
| Via 301 redirect | 1 |
| System/excluded | 2 |
| **DEAD total** | **11** |
|   └─ <a> user-visible only | 11 |
|   └─ <link> SEO/hreflang only | 0 |
|   └─ both | 0 |

**Injection source stats** (where dead hrefs come from):
  - `astro.config.mjs` keywordMap: 569 entries
  - `data/keywords/main-db.json` (status='mapped'): 529 entries
  - `src/` hardcoded: 306 uniques (most likely all valid)

## Severity Legend

  - 🔴 **anchor** = referenced by user-visible `<a>` tag (clicks land on 404)
  - 🟡 **meta** = referenced only by `<link rel="alternate" hreflang>` (SEO signal)
  - 🔴🟡 **both** = both types

## How to fix

For each dead link, find where it's injected:
  - If it shows in `**Injection sources**` below → edit `astro.config.mjs` keywordMap or `data/keywords/main-db.json`
  - If it shows in `**Source files**` below → edit the .astro/.md file at the given line
  - Otherwise → add a 301 redirect in `astro.config.mjs` `redirects:` block

## 🔴 <a> User-visible Dead Links (11)

### ❌ `/ar/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/ar`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/de/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/de`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/es/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/es`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/fr/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/fr`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/it/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/it`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ja/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/ja`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ko/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/ko`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/nl/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/nl`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pl/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/pl`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/pt/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/pt`

**Source files**: _No src/ reference found — link is injected at build time_

---

### ❌ `/ru/industries/automotive-racing/` — 1 ref(s)

**Anchor (user-visible) refs: 1**

- `/ru`

**Source files**: _No src/ reference found — link is injected at build time_

---

