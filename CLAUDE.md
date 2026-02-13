# Pulse — Creator Analytics Dashboard

## Stack
- Next.js 15 (App Router)
- Tailwind CSS + shadcn/ui (already installed)
- Recharts for charts
- Lucide React for icons

## Design Rules
- Theme: Dark mode (class `dark` on html)
- Accent color: Violet `#8B5CF6` (use `violet-600`, `violet-400`, `violet-600/10` etc.)
- Cards: Use shadcn Card component with default dark styling
- Border: Use `border-border` (translucent white in dark mode)
- Border radius: Use shadcn defaults (rounded-lg)
- Typography: Geist font (already configured)
- Spacing: Consistent `p-6` inside cards, `gap-6` between sections

## Project Structure
- `lib/mock-data.ts` — All mock data is here. Import from `@/lib/mock-data`
- `components/sidebar.tsx` — Sidebar navigation (already built)
- `components/ui/` — shadcn components (card, badge, table, tabs, avatar, button, input, textarea, select, switch, separator)
- `app/layout.tsx` — Root layout with Sidebar + main content area (ml-64 p-8)

## Available shadcn Components
card, badge, table, tabs, avatar, button, input, textarea, select, switch, separator

## Rules
- Use "use client" directive when using React hooks or interactivity
- Import mock data from `@/lib/mock-data`
- Keep all new components in `components/` directory
- Use shadcn components — do NOT create custom UI primitives
- All pages must be responsive
- Do NOT modify layout.tsx, sidebar.tsx, or globals.css (exception: theme-related modifications are allowed)
