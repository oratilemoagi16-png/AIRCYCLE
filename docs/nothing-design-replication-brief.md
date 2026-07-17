# AIRCYCLE Dashboard — Nothing-Style Design Replication Brief

> This brief re-skins the Salung Prastyo sales dashboard you shared using the **Nothing-inspired design system** (`tommylower-skills-nothing-design`). The layout and data stay the same; the aesthetic becomes monochrome, typographic and industrial.

## 1. Source material

- Original UI: Salung Prastyo sales analytics dashboard (dark + light shots).
- Working public clone of the original orange-accent version: https://dashboard-next-vert-two.vercel.app/
- Reverse-engineered stack of that clone: **Next.js + Tailwind CSS v4 + Recharts + Lucide + Geist**.
- Design system now applied: **Nothing-inspired UI/UX** — monochrome, OLED blacks, Swiss typography, `Doto` / `Space Grotesk` / `Space Mono`, red signal accent `#D71921`.

## 2. Required fonts & how to load them

Use Google Fonts via `next/font/google` (self-hosted by Next.js):

```tsx
// app/layout.tsx
import { Doto, Space_Grotesk, Space_Mono } from "next/font/google";

const doto = Doto({
  variable: "--font-doto",
  subsets: ["latin"],
  weight: ["400", "700"], // or variable range if supported
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${doto.variable} ${spaceGrotesk.variable} ${spaceMono.variable}`}>
      <body className="antialiased bg-[var(--black)] text-[var(--text-primary)] font-space-grotesk">
        {children}
      </body>
    </html>
  );
}
```

Tailwind config (excerpt):

```js
// tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      display: ["var(--font-doto)", "Space Mono", "monospace"],
      sans: ["var(--font-space-grotesk)", "DM Sans", "system-ui", "sans-serif"],
      mono: ["var(--font-space-mono)", "JetBrains Mono", "SF Mono", "monospace"],
    },
  },
}
```

## 3. Color tokens

```css
:root {
  --black: #000000;
  --surface: #111111;
  --surface-raised: #1a1a1a;
  --border: #222222;
  --border-visible: #333333;
  --text-disabled: #666666;
  --text-secondary: #999999;
  --text-primary: #e8e8e8;
  --text-display: #ffffff;
  --accent: #d71921;
  --accent-subtle: rgba(215, 25, 33, 0.15);
  --success: #4a9e5c;
  --warning: #d4a843;
  --interactive: #5b9bf6;
}

.light {
  --black: #f5f5f5;
  --surface: #ffffff;
  --surface-raised: #f0f0f0;
  --border: #e8e8e8;
  --border-visible: #cccccc;
  --text-disabled: #999999;
  --text-secondary: #666666;
  --text-primary: #1a1a1a;
  --text-display: #000000;
  --accent: #d71921;
  --accent-subtle: rgba(215, 25, 33, 0.1);
  --success: #4a9e5c;
  --warning: #d4a843;
  --interactive: #007aff;
}
```

## 4. Typography mapping for the dashboard

| Dashboard element | Font | Token | Style |
|-------------------|------|-------|-------|
| Page greeting ("Welcome back") | Space Grotesk | `--display-md` 36px | medium, -0.02em |
| KPI hero number (e.g. `$20,320`) | Doto / Space Mono | `--display-lg` 48px | regular |
| KPI unit ("Orders", "%") | Space Mono | `--label` 11px | ALL CAPS, 0.08em, adjacent |
| KPI label ("TOTAL REVENUE") | Space Mono | `--label` 11px | ALL CAPS, `--text-secondary` |
| Section headings ("SALES TREND") | Space Grotesk | `--heading` 24px | medium |
| Chart axis / table labels | Space Mono | `--caption` 12px | 0.04em, `--text-secondary` |
| Table values (numbers) | Space Mono | `--body-sm` 14px | regular, numbers right-aligned |
| Table text (customer names) | Space Grotesk | `--body-sm` 14px | regular |
| Nav group labels | Space Mono | `--label` 11px | ALL CAPS, `--text-secondary` |
| Nav links | Space Mono | `--body-sm` 14px | regular / `--text-disabled` |

## 5. Layout

- **Background**: `--black` (OLED black in dark, warm off-white in light).
- **Sidebar**: fixed left, `288px` width (`w-72`), `--surface` background, `1px solid --border` right edge.
  - Logo area: top, `24px` padding.
  - Nav groups: `32px` vertical gaps.
  - Active nav item: `--text-display` + left `2px` red accent bar OR a single red dot.
  - Inactive: `--text-secondary`, hover brightens to `--text-primary`.
- **Main area**: `margin-left: 288px`, `32px` (`space-xl`) padding.
- **Grid**:
  - 4 KPI cards in a row on desktop (4 columns, `16px` gap).
  - Charts row: 2/3 sales trend, 1/3 revenue breakdown (`16px` gap).
  - Transactions table: full width below.

## 6. Components — Nothing-style treatment

### 6.1 KPI card
- `--surface` bg, `16px` radius, `24px` padding.
- Top-left: label in Space Mono ALL CAPS (`--text-secondary`).
- Main row: hero value in Doto/Space Mono (`--text-display`) + unit in `--label` adjacent.
- Trend row: small status text in Space Mono, colored by value (success = green, accent = red, warning = yellow).
- Below the number: a **segmented progress bar** (signature Nothing widget) with 7–10 discrete blocks showing recent activity. Filled blocks use `--text-display`; empty blocks use `--border`.

### 6.2 Segmented control (Weekly / Monthly / Yearly)
- Container: `1px solid --border-visible`, `999px` pill.
- Active: `--text-display` bg, `--black` text.
- Inactive: transparent, `--text-secondary`.
- Text: Space Mono, `--label` size, ALL CAPS.

### 6.3 Sales trend chart
- Line chart only — **no area fill**.
- Grid: horizontal lines only, `1px --border`.
- Axis labels: Space Mono `--caption`, `--text-secondary`.
- Series 1 (existing users): `2px solid --text-display`.
- Series 2 (new users): `1.5px dashed --text-secondary` (or 50% opacity).
- Tooltip: `--surface` bg, `1px --border-visible`, `8px` radius, Space Mono values.

### 6.4 Revenue breakdown chart
- Vertical bar chart.
- Filled bars: `--text-display`; empty/remainder: `--border`.
- No rounded bar caps.
- Category labels: Space Mono `--caption`, `--text-secondary`.

### 6.5 Recent transactions table
- Header: Space Mono `--label`, ALL CAPS, `--text-secondary`, bottom border `1px --border-visible`.
- Rows: `12–16px` vertical padding, `1px --border` bottom divider.
- Numbers: Space Mono, right-aligned.
- Text: Space Grotesk, left-aligned.
- Status tags: `1px solid --border-visible`, pill or `4px` technical radius, Space Mono `--caption` ALL CAPS, text color = status color.
- Hover row: `--surface-raised` background, left `2px --accent` indicator.
- No zebra striping.

### 6.6 Status colors
- `Success` → `--success` (#4A9E5C)
- `Pending` → `--warning` (#D4A843)
- `Refunded` / error → `--accent` (#D71921)
- `Neutral` → `--text-secondary`

## 7. Iconography

- Use **Lucide Thin** or **Phosphor (thin)** — `1.5px` stroke, no fill, `24×24` base, `20×20` live area.
- Color inherits text color.
- Sidebar icons at `20px`; header icons at `20px`.
- Keep icon count low; the hierarchy is typographic.

## 8. Motion

- Duration: `150–250ms` micro, `300–400ms` transitions.
- Easing: `cubic-bezier(0.25, 0.1, 0.25, 1)`.
- Hover: border/text brightens. No scale, no shadows.
- No skeletons — use `[LOADING...]` inline text or a segmented spinner.

## 9. Tech stack recommendation

Because the AIRCYCLE repo is currently empty and the public clone is a Next.js app, the fastest faithful stack is:

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS 4 with CSS variables from this brief
- **Fonts**: `next/font/google` (Doto, Space_Grotesk, Space_Mono)
- **Icons**: Lucide React (thin-stroke style) or Phosphor React
- **Charts**: Recharts (line + bar charts) or plain SVG for segmented bars
- **Theme**: `next-themes` with `attribute="class"` for dark/light toggle

## 10. Implementation order

1. Load fonts in `app/layout.tsx` and set CSS variables in `globals.css`.
2. Build the token files (`--black`, `--surface`, etc.) and the `dark` / `light` classes.
3. Create the **Sidebar** component (fixed, nav groups, active indicator).
4. Create the **Header** (breadcrumb, search input, period picker, notification).
5. Create **KPICard** with segmented activity bar.
6. Create **SegmentedControl** for Weekly/Monthly/Yearly.
7. Create **SalesTrendChart** (Recharts line chart, no fill, dashed second line).
8. Create **RevenueBreakdownChart** (Recharts vertical bar chart).
9. Create **TransactionsTable** with status tags.
10. Wire up `next-themes`, add a theme toggle, and verify both modes.

## 11. Open decision

The Nothing system treats **dark and light as equal first-class citizens**. Which mode should be the initial build target?

- Option A: **Dark** (OLED black, white data) — closest to the first screenshot.
- Option B: **Light** (warm off-white, black ink) — closest to the second screenshot.
- Option C: **Both** from the start using `next-themes`.

Once you confirm, the next step is to scaffold the Next.js project and start with the layout + tokens.
