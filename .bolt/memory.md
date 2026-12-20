# Project memory

## Product intent & audience

- NEXORA Digital — single-page marketing site for an international branding & creative design studio; tagline "Make Your Brand Impossible to Ignore."
- Audience: international startups, entrepreneurs, small businesses, established brands. Goal: attract clients, showcase capabilities, establish credibility, generate real enquiries.
- Homepage sections: nav, hero, services (6: brand identity, logo/visual, social media creative, brand strategy, marketing design, digital creative), featured work (fictional concepts VELORA fashion, AUREN skincare, MONTRA tech — must be labeled as concepts), about, 4-stage process (Discover/Strategize/Design/Deliver), why-choose-us, enquiry form, footer.

## Brand personality & voice

- Luxury, mysterious, editorial, modern, sophisticated, futuristic.
- Voice: confident, purposeful, serious international studio tone; no fluff or fabricated claims.

## Visual design & UX direction

- Palette: matte black #0B090C (bg), deep burgundy #641C35, muted rose gold #B78A9A (accent), soft white #F5EFF2 (text).
- Supplied celestial rose artwork used as hero visual anchor.
- Elegant serif headlines + clean sans-serif body; generous whitespace; strong typography over card-heavy layouts.
- Abstract burgundy gradients, subtle grain textures, elegant motion; scroll animations, hover interactions, smooth scrolling.
- Deliberately avoids generic purple/blue "AI aesthetic" and template-like look.
- Responsive desktop/tablet/mobile; accessible contrast and keyboard navigation; SEO title/meta; optimized image loading.

## Decisions, constraints & rationale

- Built with Vite + React + Tailwind + lucide-react, `@/` path alias (per `.bolt/prompt` instructions; no extra UI/icon packages).
- Enquiry form is intentionally email-based (mailto fallback): validates inputs (name, business email, business name, service, description, budget range) and pre-fills the email draft with the visitor's answers; no fake server submission, no fabricated testimonials/client logos/stats.
- Fictional portfolio projects explicitly labeled as concept work.
- Code passes type check, lint, and production build; responsive rules reviewed directly (no live browser preview available in environment).
- Deployment path documented: GitHub Pages, or Netlify/Vercel import.

## Open questions & assumptions

- Contact email in footer/form is a placeholder — real address pending from client.
- Social media links are placeholders.
- No backend configured; form submissions depend on the user's email client.
- Logo asset supplied as artwork; whether client wants SVG/vector version is unresolved.