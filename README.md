# Stagifi.com — custom code rebuild

A Next.js 15 + Tailwind CSS v4 rebuild of the current WordPress/Elementor site at https://stagifi.com,
captured page by page (Dec 2026): same copy, layout, colours, typography, hover states and
Elementor entrance animations. This is the clean base for the luxury redesign.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploys as-is to Vercel (or any Node host). URLs keep their WordPress trailing slashes (`/about-us/`).

## Structure

| Path | What it is |
|---|---|
| `src/app/**/page.tsx` | One file per live page (20 routes) |
| `src/app/not-found.tsx` | The site's 404 |
| `src/app/api/contact/route.ts` | Receives Contact, Place an Order and Help & Support forms |
| `src/components/ui.tsx` | Design system: Container, Section, Badge, SectionTitle, Button, IconBox, FeatureCard |
| `src/components/sections.tsx` | Reusable bands: PageHero, Testimonials, CTA, 5-step timeline, Live Preview, room showcase, steps row, makeover rows |
| `src/components/StagingTemplate.tsx` | Shared layout for Virtual Staging / Decluttering / Renovation / Staging + Decluttering |
| `src/components/ServiceTemplate.tsx` | Shared layout for Digital Marketing / Graphic Design / IDX / Software / Video Editing |
| `src/components/BeforeAfter.tsx` | Drag before/after slider (replaces the "bafg" plugin) |
| `src/components/Carousels.tsx` | Logo, floor-plan and testimonial carousels (Swiper) |
| `src/components/Reveal.tsx` + `globals.css` | Elementor fadeIn/Up/Down/Left/Right animations (1.25s, on scroll) |
| `src/lib/site.ts` | Nav, footer links, contact details, testimonials, client logos, analytics IDs |

## Design tokens (from the live Elementor kit)

Roboto · primary `#0D6EFD` · icon blue `#0E75FB` · ink `#21242C` · paragraph `#898F9A` ·
badge bg `#E2EEFE` · icon tile `#DDEDFE` · greys `#F8F8F8 / #FBFBFC / #F5F5F5` ·
section gradient `#F2F7FF → #FFF` · buttons 10px radius, blue glow, colours invert on hover (0.3s).

## Things to set / know before going live

1. **Forms** — WordPress used Gravity Forms + reCAPTCHA. Here all forms POST to `/api/contact`,
   which forwards JSON to `CONTACT_WEBHOOK_URL` (Zapier/Make/n8n/Formspree/CRM). Until that env var
   is set, submissions show an error asking people to email contact@stagifi.com. A honeypot field
   replaces reCAPTCHA.
2. **Images** are still loaded from `stagifi.com/wp-content/uploads` and Cloudinary (`res.cloudinary.com/dqy1khwtp`).
   Keep WordPress media online, or download them into `/public` and swap the URLs before switching DNS.
3. **Kept as on the live site**: Google Analytics `G-QK1NN4BCQR`, Microsoft Clarity, Tawk.to chat,
   WhatsApp button (+1 347 248 7902).
4. **Live-site quirks reproduced or noted**:
   - Homepage "View Full Case Study" buttons go to `/case-studies-1/2/3/`, which are 404 on the live site too.
   - Header "Case Studies" goes to the Fairfield case study page.
   - Virtual Renovation and Staging + Decluttering rows reuse the same two placeholder images (`download-4/6`).
   - Several pages had image URLs on the old Hostinger staging domain; they were pointed at `stagifi.com` (same files).
   - Help & Support contact links pointed at the staging domain; they now use mailto/tel.
   - Show/Hide on "More Extensive Portfolio" did nothing on WordPress; here it toggles the grid.
   - Terms still contain the placeholder "[Your Jurisdiction]".
