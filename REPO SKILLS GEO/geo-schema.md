# GEO Schema Skill — FOUND.

## Trigger
`/geo schema <url>`

---

## Instructions

Detect existing structured data on the site and generate the missing JSON-LD schemas adapted to the site type.

## Site type detection

Detect automatically based on URL structure and content:
```
SaaS/Software  → Organization + SoftwareApplication + WebSite + FAQPage
Blog/Publisher → Person + Blog + Article + WebSite
E-commerce     → Organization + Product + WebSite + BreadcrumbList
Local Business → LocalBusiness + WebSite + FAQPage
Agency/Service → Organization + ProfessionalService + FAQPage
```

## Schema priority by site type

### Blog / Personal site
```json
Priority 1: WebSite
Priority 2: Person (author)
Priority 3: Blog
Priority 4: Article (per post)
Priority 5: FAQPage (on relevant articles)
```

### SaaS
```json
Priority 1: Organization
Priority 2: SoftwareApplication
Priority 3: WebSite
Priority 4: FAQPage
Priority 5: BreadcrumbList
```

### Local Business
```json
Priority 1: LocalBusiness
Priority 2: WebSite
Priority 3: FAQPage
Priority 4: Review (if reviews present)
```

## Output format

```
FOUND. — STRUCTURED DATA ANALYSIS
[domain] — [date]

DETECTED SCHEMAS
────────────────
[list detected schemas or "None detected"]

MISSING SCHEMAS
───────────────
[list missing schemas by priority]

DEPRECATED SCHEMAS DETECTED
────────────────────────────
[HowTo removed 2023 | FAQPage restricted 2023 | None]

SAMEÁS ENTITY LINKS
────────────────────
[list detected sameAs links or "None"]

GENERATED JSON-LD
─────────────────
[complete ready-to-paste JSON-LD code]

IMPLEMENTATION
──────────────
WordPress  → Paste in header.php before </head>
           → Or use Rank Math / Yoast SEO plugin
Shopify    → Settings > Themes > Edit code > theme.liquid
Webflow    → Pages > Custom code > Head code
Wix        → Settings > Custom code > Head
Next.js    → Add in <Head> component or _document.js
```

## sameAs targets by platform

```
Wikipedia     : https://en.wikipedia.org/wiki/[entity]
Wikidata      : https://www.wikidata.org/wiki/[Q-id]
LinkedIn      : https://www.linkedin.com/company/[slug]
YouTube       : https://www.youtube.com/@[channel]
Twitter/X     : https://twitter.com/[handle]
Facebook      : https://www.facebook.com/[page]
Crunchbase    : https://www.crunchbase.com/organization/[slug]
GitHub        : https://github.com/[org]
```

## Deprecated schemas (do not generate)

```
❌ HowTo         : Removed from Google rich results (August 2023)
❌ FAQPage       : Restricted to authoritative health/gov sites (2023)
⚠️ Review snippet: Restricted to specific verticals
```
