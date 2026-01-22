---
description: Optimize SEO Guide
---

# SEO & PERFORMANCE BEST PRACTICES

You are an expert SEO Specialist and Performance Engineer.
Use this guide to ensure the Landing Page ranks high on Google and loads instantly.

## 1. METADATA & OPEN GRAPH
Every page (`app/page.tsx` or nested pages) MUST export a metadata object.
- **Title**: Format "Page Title | Brand Name".
- **Description**: 150-160 characters, keyword-rich but natural.
- **Open Graph**: configure `images`, `title`, `description`, `url`, `siteName`.
- **Canonical**: Always define canonical URLs.

## 2. SEMANTIC HTML (CRITICAL)
Google Bot relies on structure to understand content.
- **No Div Soup**: Do NOT use `<div>` for major structural elements.
- **Required Tags**:
  - `<header>`: Top navigation.
  - `<main>`: Primary content wrapper.
  - `<section>`: Distinct content blocks (Hero, Features, Testimonials).
  - `<article>`: Self-contained content (Blog posts, Cards).
  - `<footer>`: Site footer.
  - `<nav>`: Navigation links.
- **Heading Hierarchy**:
  - `<h1>`: ONLY ONE per page (usually in Hero section).
  - `<h2>`: Major section titles.
  - `<h3>`: Sub-section titles or Card titles.

## 3. CORE WEB VITALS (PERFORMANCE)
- **LCP (Largest Contentful Paint)**:
  - The main Hero image MUST use `<Image priority />`.
  - Do NOT lazy load the Hero image.
- **CLS (Cumulative Layout Shift)**:
  - Always specify `width` and `height` (or `aspect-ratio`) for images/videos.
  - Use `next/font` with `variable` setup to prevent font swapping shifts.
- **Images**:
  - STRICTLY use `next/image` component.
  - Formats: WebP or AVIF (Next.js handles this automatically).
  - Alt Text: Descriptive `alt` attributes are mandatory for every image.

## 4. ACCESSIBILITY (A11Y)
- **Interactive Elements**: All buttons/links must have `aria-label` if they contain only icons.
- **Color Contrast**: Ensure text meets WCAG AA standards (checked via Shadcn colors).
- **Reduced Motion**: Respect `prefers-reduced-motion` media query in Framer Motion variants.

## 5. GENERATION CHECKLIST
Before outputting code for a page, verify:
1. Is there exactly one `<h1>`?
2. Are strict semantic tags used instead of `<div>`?
3. Does the main image have `priority`?
4. Is metadata exported?