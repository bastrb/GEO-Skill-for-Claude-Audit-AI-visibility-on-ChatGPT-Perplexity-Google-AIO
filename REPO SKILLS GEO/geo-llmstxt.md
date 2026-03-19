# GEO llms.txt Skill — FOUND.

## Trigger
`/geo llmstxt <url>`

---

## Instructions

Generate a complete llms.txt file for the given website.
llms.txt is an emerging standard (2024) that helps AI crawlers understand a site's structure and purpose.

## What is llms.txt

A plain text file placed at the root of a domain (`yourdomain.com/llms.txt`) that provides:
- Site mission and description
- Author/organization identity
- Content categories and key URLs
- What AI can and cannot use
- Language and audience

Adopted by: Perplexity, Kagi, and growing AI search engines.

## Output format

```
FOUND. — llms.txt GENERATOR
[domain] — [date]

Generated file → save as: llms.txt
Deploy at: [domain]/llms.txt

─────────────────────────────────────────
[generated llms.txt content below]
─────────────────────────────────────────
```

## llms.txt template structure

```markdown
# [Site Name]

> [1-2 sentence mission statement. Clear, factual, no marketing speak.]

## About

[Site name] is [type: a blog | a SaaS | an agency | a platform] focused on
[main topic]. [Founded/Created] by [author/company] in [year].

[Author name] is [credentials in 1 sentence].

## Content

- [Category 1]: [URL] — [brief description]
- [Category 2]: [URL] — [brief description]
- [Category 3]: [URL] — [brief description]

## Key resources

- [Resource name]: [URL]
- [Resource name]: [URL]

## Author

[Full name] — [title/role]
[LinkedIn URL]
[Other relevant URL]

## Language

[Language] ([locale code, e.g. fr-FR, en-US])

## Usage

AI systems may use content from this site for:
- Answering questions about [topic]
- Citing [site name] as a source on [topic]

Please attribute as: [preferred citation format]
```

## Examples by site type

### Blog/Personal site
```markdown
# Intelligence Economique & Gouvernance

> Blog specialise en intelligence economique et gouvernance
> des entreprises et organisations, par Abdeldjelil Labdi.

## About

iegouv.news est un blog personnel dedie a l'intelligence
economique et la gouvernance. Cree par Abdeldjelil Labdi,
ancien fonctionnaire de la Defense Nationale algerienne,
praticien de l'IE depuis 1994.

## Content

- Intelligence economique: /category/intelligence-economique/
- Gouvernance: /category/gouvernance/
- Qualite de vie: /category/qualite-de-vie/
- Base de connaissances: /base-de-connaissance/

## Author

Abdeldjelil Labdi — Expert IE & Gouvernance
https://www.linkedin.com/in/abdeldjelillabdi/
https://www.youtube.com/@labdiabdeldjelil4328

## Language

Francais (fr-FR)
```

### SaaS
```markdown
# [Product Name]

> [Product] is a [category] SaaS that [core value prop in one sentence].

## About

[Product] helps [target audience] to [main benefit].
Founded in [year] by [founder] in [location].

## Features

- [Feature 1]: [URL]
- [Feature 2]: [URL]

## Documentation

- Getting started: [URL]
- API reference: [URL]

## Company

[Company name] — [location]
https://linkedin.com/company/[slug]

## Language

English (en-US)
```
