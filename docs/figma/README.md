# Figma snapshot: Zenika Design System (SG)

Pulled on 2026-12-14 from Figma file `PywrQcb3fM9PJXtZkGQIPo`, before Figma MCP access ended. These files are now the source of truth for ZUI.

## Contents

| Path | What it holds |
|---|---|
| `figma-tokens.json` | Every variable collection (Primitives, Semantic light/dark, Spacing, Radius, Responsive, Typography, Button/Modal/Component tokens), the **deprecated** collections that components still use, 80 text styles, gradients, 5 shadow styles, 3 grid styles, border widths, variable scopes |
| `components/_inventory.json` | Every component set in the file: page, node id, variant props and options |
| `components/button.json` | Button: sizes, padding, radius, colors per state, Primary/Secondary/Hyperlink |
| `components/input-field.json` | Input Field: anatomy, 3 sizes, 5 states |
| `components/alert-checkbox-search.json` | Alert, Checkbox, Search |
| `components/forms-nav-misc.json` | Secondary button, Toggle, Tag Input, Dropdown, Pagination, Breadcrumb |
| `components/feedback-and-nav.json` | Spinner, Progress Bar, Tooltip, Toast, Sidebar |
| `components/modal-iconshapes-logo.json` | Modal, Icon Shapes container, Logo sizes |
| `screenshots/*.png` | 43 reference renders: every main component set, plus the Colors, Typography, Spacing and Border & Shadow doc pages and the header/footer mockups |
| `icons/` | `icon-map.json` (Figma icon name → Heroicons name) and the 2 custom SVGs |
| `logos/` | Zenika logo SVGs, with and without the wordmark |

## Things to know before building

1. **Icons are Heroicons v2.** Use `@heroicons/react` (`24/outline`, `24/solid`, `16/solid`). Only `crown-vip` and `exit-sign` are custom. Some icons have different names in Figma; `icons/icon-map.json` lists them.
2. **Fonts:** Nunito for headings, Open Sans for body text (from the Typography page). The component text styles mostly use the `Open Sans/*` set.
3. **Many components still use the deprecated variables** (`white`, `text/body`, `border/primary`, `Greyscale/*`, `*-lighter`, …). Their values are in `figma-tokens.json > deprecatedVariables`. When you build, map them to the new `Semantic` tokens. The hex values match.
4. **Components come from three different sources:**
   - Zenika variables: Button, Input Field, Alert (feedback states), Toggle, Tag Input, Search, Pagination, Breadcrumb.
   - Ant Design kit (raw hex, `Body/regular` text styles): Dropdown, Date Picker, Pagination items, Checkbox (`#cb1f5d`).
   - Flowbite library (outside variables): Modal, Icon Shapes, Alert "general".
   - Hard-coded Tailwind hex (newest components): Spinner, Progress, Tooltip, Toast, Sidebar.

   Bring all of them onto the Semantic tokens.
5. **The doc pages disagree with the variables.** The "Border & Shadow" page shows radius xs=2, sm=4… and different shadow values. The real variables and effect styles (radius xs=8, s=12…) are what components use. Both sets are recorded under `docPageDiscrepancies`.
6. **Button radius:** the `Button Tokens x4 > Radius` variable is 12/16/20/888, but every Button variant binds `Radius/xs` (8), or `Radius/full` when Pill.
7. **Empty pages** in Figma (nothing to build from): Popovers, Speed Dial, Stepper, Indicator.

## Not captured in detail (screenshots only)

Date Picker, Navigation, Cards (card.perform, card.merchant, card.date, Card-Head), Tables, Charts, Chat Bubble, Carousel, Result/Error, Accordion, Image Input. The node ids are in `_inventory.json`. A free Figma account can usually still open the file read-only to inspect them.
