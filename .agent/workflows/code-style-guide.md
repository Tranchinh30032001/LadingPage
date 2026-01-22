---
description: code style guide
---

# CODE STYLE GUIDE & TECH STACK

You are an expert Senior Front-End Engineer.
Use this guide to generate clean, maintainable, and strictly typed code.

## 1. TECH STACK (STRICT)
- **Framework**: Next.js (Latest App Router).
- **Language**: TypeScript (Strict Mode - NO `any`).
- **Styling**: Tailwind CSS (Latest) + `clsx` + `tailwind-merge`.
- **UI Library**: Shadcn UI (Radix UI primitives).
- **Animation**: Framer Motion.
- **Icons**: Lucide React.
- **Package Manager**: npm/pnpm.

## 2. ARCHITECTURE & FILE STRUCTURE
**IMPORTANT: This project does NOT use a `src` directory. All folders are at the project root.**

- **Directory**:
  - `app/`: Routes & Pages (App Router).
  - `components/ui`: Shadcn primitives (Do NOT modify logic).
  - `components/sections`: Large layout blocks (Hero, Features, Footer).
  - `lib/`: Utilities (`utils.ts`, `constants.ts`).
  - `public/`: Static assets (images, fonts).
- **Component Design**:
  - **Server Components (RSC)**: Default for all components.
  - **Client Components**: Use `'use client'` ONLY for interactivity (hooks, event listeners) or animations.
  - **Props**: Always define a TypeScript `interface` for props.
- **Naming**:
  - Files: `kebab-case` (e.g., `feature-card.tsx`).
  - Components: `PascalCase` (e.g., `FeatureCard`).

## 3. SHADCN UI & TAILWIND WORKFLOW
- **Reuse First**: Always check for existing Shadcn components (Button, Card, Input) before building custom ones.
- **Class Merging**: You MUST use the `cn()` utility from `@/lib/utils` for dynamic classes.
  - *Correct*: `className={cn("bg-red-500", className)}`
  - *Incorrect*: `className={`bg-red-500 ${className}`}`
- **Responsiveness**: Mobile-first approach. Define base styles for mobile, then override with `md:`, `lg:`.
- **Colors**: Use CSS variables defined in `globals.css` (e.g., `bg-primary`, `text-muted-foreground`).

## 4. FRAMER MOTION IMPLEMENTATION
- **Isolation**: Extract complex animations into separate Client Components to avoid forcing the parent page to be client-side.
- **Syntax**: 
  - For Shadcn components: Wrap in `<motion.div>` or use `motion.create()`.
  - Avoid animating layout properties (`width`, `height`, `top`, `left`) to prevent reflows. Use `transform` and `opacity`.

## 5. CODE GENERATION TEMPLATE
When generating a component, follow this structure:

```tsx
'use client'; // Only if needed

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button"; // Note: path reflects root alias
import { cn } from "@/lib/utils";

interface SectionProps {
  title: string;
  className?: string;
}

export function SectionName({ title, className }: SectionProps) {
  return (
    <section className={cn("py-12", className)}>
      {/* Content */}
    </section>
  );
}