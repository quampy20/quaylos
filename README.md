# Quaylos

Quaylos is Jay Rucker's independent web design studio website. It presents the studio's positioning, selected work, services, pricing, and project inquiry form.

## Current website

- Production site: https://quaylos.jay109172.chatgpt.site
- Intended custom domain: https://quaylos.com
- Framework: Vinext / React
- Styling: Tailwind CSS with site-specific global styles
- Data: Cloudflare D1 through Sites
- Hosting: OpenAI Sites

## Current features

- Responsive marketing homepage
- Selected Work section using real website screenshots
- Complete portfolio page at `/work`
- Individual project case-study pages
- Website and branding package pricing
- Contact form with server-side validation and D1 storage
- Open Graph image, social metadata, and favicon

## Local development

Prerequisites:

- Node.js `>=22.13.0`
- Linux with `flock`, `curl`, and GNU `timeout`

Install and run:

```bash
npm ci
npm run dev
```

Production build:

```bash
npm run build
```

## Project documentation

- `docs/Handoff.md.pdf`: original website build handoff
- `docs/claude.md.docx`: original business and positioning context
- `docs/PROJECT_STATUS.md`: current completion status, remaining work, content recommendations, and payment workflow

## Important source-of-truth note

The current live site is managed through OpenAI Sites. The `.openai/hosting.json` file identifies the existing Quaylos Sites project and must be preserved.

