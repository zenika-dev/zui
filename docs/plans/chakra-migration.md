# Migrate ZUI from Ant Design to Chakra UI v3

## Context

ZUI (`@zenika/zui`) is currently a thin themed wrapper around Ant Design (AntD) — 3 components exist so far (Button, Alert, Checkbox), each defining its own simplified prop interface and forwarding to AntD, styled via a single global AntD `ConfigProvider`/`ThemeConfig` plus two local per-component `ConfigProvider` overrides (a workaround for one-off variant styling AntD's global theme can't express).

The user wants to switch the library's underlying primitive layer to **Chakra UI v3**, sourcing real design tokens and component specs from Figma (`Zenika Design System (SG)`) instead of guessing values, and wants two Chakra skills vendored into the repo so any developer/agent working here has them available, not just this session.

This is a **full swap**: AntD is removed entirely, no parallel-running period. The library has no test suite and no lint config, so verification is manual (Storybook-vs-Figma-screenshot comparison), and the small existing surface area (3 components, no consumers to preserve compatibility for beyond a peerDependency floor bump) makes a single-pass migration tractable.

### Verified Figma source
- File: `https://www.figma.com/design/PywrQcb3fM9PJXtZkGQIPo/Zenika-Design-System--SG-` (fileKey `PywrQcb3fM9PJXtZkGQIPo`)
- The file's own canvas is just a cover page, but it references a real published library **"Zenika Design System (SG)"** discoverable via `search_design_system`, containing:
  - Components matching ours: `Button`, `Checkbox-Input`, `Alert` (all component_sets), plus icon components (`bell-alert`, `exclamation-triangle`, `Icon Shapes`), `confirmation-modal`
  - Colors: **"Brand - Alias"** (raw palette: `primary`, `primary-dark`, `primary-light`) and **"Brand - Mapped"** (semantic: `text/primary`, `icon/primary`, `focus/primary`, `border/primary`, `surface/primary`) — a two-tier alias→mapped structure
  - Spacing: **"Space Token"** (`spacing-xxs` → `spacing-huge`, ~9 steps)
  - Radius: **"Sizing Token"** (`Radius/xxs` → `Radius/4xl`, plus `full`/`none`), plus per-component radius overrides
  - Typography: confirmed **Nunito** and **Open Sans** only — the repo's current Montserrat has no basis in the design system and will be replaced
  - Per-component token collections also exist ("Button Tokens x4", "Modal Token") — pull these during implementation for exact values (e.g. Button's `xlarge` padding), not carried over from the current hardcoded `128`
- Full per-component `get_design_context` calls and complete token-scale enumeration happen **during implementation**, per component, using the `figma-design-to-code` skill workflow (call `get_design_context` first, treat output as reference not final code, reuse existing project tokens, honor hint priority: Code Connect > docs > annotations > CSS-var tokens > raw hex/screenshot).

### Decisions confirmed with the user
- Full swap, no AntD/Chakra parallel run.
- Font family: switch from Montserrat to **Nunito** (primary) + **Open Sans** (secondary), matching Figma.
- Bump `react`/`react-dom` peerDependency floor to `>=18.0.0` (required by Chakra v3 anyway).
- Icons: **superseded during implementation** — use `lucide-react` as the icon set instead of extracting custom SVGs from Figma. Added as a real `dependencies` entry (bundled by tsup, not externalized). No `src/icons/` directory.
- Vendor only the two requested skills (`chakra-ui-builder`, `chakra-ui-refactor`) — skip the extra `chakra-ui-migrate` skill found during research.

---

## Implementation Plan

### 0. Save this plan into the repo ✅︎

Write this plan's content to `docs/plans/chakra-migration.md` (matching the existing convention of `docs/plans/{alert,checkbox,datepicker,input}.md`) as the very first action, so it's visible to the team in-repo rather than only living in the local Claude plan file. Update it as work progresses through the steps below.

### 1. Vendor the Chakra skills into the repo (do first — informs everything else) ✅︎

Fetch from `chakra-ui/chakra-ui` on GitHub, pinned to a specific commit SHA (not floating `main`) so the snapshot is reproducible:
- `skills/chakra-ui-builder/SKILL.md` + `skills/chakra-ui-builder/references/{charts.md, component-decision-tree.md, theming.md}`
- `skills/chakra-ui-refactor/SKILL.md` (no `references/` dir exists upstream for this one)

**Done:** vendored at `.claude/skills/chakra-ui-builder/` and `.claude/skills/chakra-ui-refactor/`, pinned to commit `853ed7e78eca794a9a57a6d8d61af9418b291488` (fetched 2026-09-14). Provenance recorded in `.claude/skills/README.md`.

Place at `.claude/skills/chakra-ui-builder/` and `.claude/skills/chakra-ui-refactor/`, mirroring how `.claude/agents/bill.md` already lives in-repo. Add a short `.claude/skills/README.md` noting the source repo + commit SHA + date, so future re-syncs are trackable (this is a manual vendor copy, not a submodule).

### 2. Dependency swap (`package.json`, `tsup.config.ts`) ✅︎

Remove: `antd`, `@ant-design/icons`, `@emotion/react` (emotion is an unused vestige — only referenced via an unused JSX pragma in `Alert.tsx`; Chakra v3 needs no CSS-in-JS peer, it has its own styling engine).

Add: `@chakra-ui/react` (peer + dev), `@chakra-ui/cli` (dev-only, for scaffolding reference snippets via `npx @chakra-ui/cli snippet add`).

Bump: `react`/`react-dom` peerDependencies floor `>=16.9.0` → `>=18.0.0`.

**Done:** `package.json` and `tsup.config.ts` updated as above; `npm install` run cleanly (`node_modules`/`package-lock.json` regenerated from scratch to confirm, no `ERESOLVE` errors).

**Caveat found during install** — the plan's premise that "Chakra v3 needs no CSS-in-JS peer" doesn't fully hold at `@chakra-ui/react@3.37.0`: its own `package.json` still declares `@emotion/react": ">=11"` as a **required** (not `peerDependenciesMeta`-optional) peer dependency, alongside `react`/`react-dom`. It's used only for `@emotion/is-prop-valid`/`serialize`/`utils` internals, not the `css` prop we're not using, but npm still auto-installs `@emotion/react@11.14.0` transitively to satisfy the declared peer, even though it no longer appears in ZUI's own `package.json`. No install-time conflict resulted (npm resolves it silently), so this didn't block Step 2, but it means `@emotion/react` isn't actually fully gone from the dependency tree — just no longer a ZUI-declared dependency. Flagging for awareness going into Step 3+; not treated as a blocker per the plan's scope for this step.

Update `tsup.config.ts`: `external: ["react", "react-dom", "antd"]` → `external: ["react", "react-dom", "@chakra-ui/react"]`.

### 3. Token/theme foundation — build before touching any component ✅︎

**Done:** `src/tokens/index.ts` barrel now exports every palette. `system.ts` (new) builds the Chakra v3 system via `createSystem(defaultConfig, defineConfig({...}))` with `tokens.colors` for all ten palettes, `tokens.spacing/radii/fonts/fontSizes/lineHeights/fontWeights` pulled from the token files, and `semanticTokens.colors` expressed in Chakra's own vocabulary (`bg`/`fg`/`border` with `DEFAULT`/`subtle`/`muted`/`emphasized`, plus `primary`/`info`/`success`/`warning`/`error` groups shaped exactly like Chakra's shipped per-color semantic tokens — `contrast/fg/subtle/muted/emphasized/solid/focusRing/border` — verified against Chakra's own source in `node_modules/@chakra-ui/react/dist/esm/theme/semantic-tokens/colors.js` so `colorPalette="primary"` resolves through the built-in recipe mechanism). `recipes`/`slotRecipes` left out entirely, per plan (Step 4 scope). `ZuiProvider.tsx` now wraps children in `<ChakraProvider value={system}>`; `zuiTheme.ts` deleted.

**Caveat found — Figma MCP quota exhausted mid-step:** the account is on a Figma **Starter plan / View seat**, capped at **6 tool calls/month total** (confirmed via `whoami` + Figma's own rate-limit docs, not the 20/month figure assumed earlier) — a Dev or Full seat is needed for real throughput. The quota ran out after only retrieving the `Sizing Token` radius key *names* (`xxs/xs/s/m/l/xl/xxl/4xl/full/none`) — no pixel values, and no indigo/typography values were ever fetched live. Because of this, **most of the real values below came from the user directly in chat (manually typed or via Figma screenshot), not from a live MCP call**:
- `colors.ts` — `primary` renamed to `maroon`, `neutral` renamed to `grey` (trimmed to `{0,50,200,400,500,700,800,950}`, no 100/300), `indigo` fixed to `{100:"#F0F4FD", 300:"#CDDBFE", 500:"#6875F5", 700:"#6875F5"}`, and the AntD-shaped `semantic` export removed entirely (semantic meaning now lives only in `system.ts`'s `semanticTokens`, not in `colors.ts`).
- `spacing.ts` — reconciled to Figma's named scale (screenshot-confirmed): `{"2xs":4, xs:8, sm:16, md:24, lg:32, xl:40, "2xl":48, "3xl":64}`, replacing the old numeric-key scheme.
- `typography.ts` — fully rewritten: Nunito (heading) + Open Sans (body), with separate `heading`/`body`/`caption` scales (`fontSize`/`lineHeight` pairs) and weights applied independently via `fontWeight` rather than baked into the scale. No `footnote/uppercase` style exists in Figma's type panel — confirmed absent, not added.
- **`radius.ts` — explicit user decision: left exactly as-is** (`{sm:4, base:6, md:8, lg:12, xl:16, full:9999}`). This **overrides** the plan's original instruction to rename it to Figma's `xxs...4xl` scale — treat that line item as resolved-by-decision, not deferred.

**Verification gate result — green.** Booted Storybook (`npm run storybook`, port 6006); server started cleanly (only a pre-existing, unrelated `package.json` `exports` field-order warning from esbuild). The three real component stories (Button/Alert/Checkbox) fail to load with `Failed to fetch dynamically imported module` — expected, since AntD is no longer in `node_modules` and Step 4 hasn't run. To verify the provider chain itself independent of that, added a temporary throwaway story (`src/__zui_verify__/Verify.stories.tsx`, deleted immediately after) rendering a plain Chakra `Box`/`Heading` with `colorPalette="primary"`. Screenshotted via headless Chrome: rendered fully styled (maroon heading, subtle grey background, bordered box) with no error overlay. Dumped the rendered DOM and confirmed Chakra's real reset is injected — `<style data-emotion="css-global">` containing `@layer reset,base,tokens,recipes;` followed by the full Chakra preflight block (`html{...}*{margin:0px;padding:0px;...}` etc.) — plus custom CSS vars for every new token (`--chakra-colors-maroon-500`, `--chakra-colors-indigo-500`, `--chakra-colors-primary-solid`, `--chakra-colors-primary-border`, etc.), confirming both the token layer and the `colorPalette="primary"` semantic-token mechanism resolve correctly at runtime.

### 4. Convert components — Checkbox → Button → Alert (increasing complexity)

For each: call `get_design_context` on the matching Figma node first, adapt (don't paste) the reference, keep ZUI's own simplified prop interface (never re-export Chakra/Ark UI props wholesale — note `Button.tsx` currently violates this today via `iconPlacement?: AntdButtonProps["iconPlacement"]`; don't replicate that mistake with a Chakra equivalent).

- **`src/components/Checkbox/Checkbox.tsx`** — do first, lowest complexity, validates the whole pattern. Chakra v3's `Checkbox` is a slot component (`root`/`control`/`label`/`indicator`) over Ark UI. `CheckboxProps` stays essentially the same shape. Internal adapter changes from AntD's `(e: CheckboxChangeEvent) => onChange?.(e.target.checked)` to Chakra's `onCheckedChange={(details) => onChange?.(details.checked === true)}`. No custom recipe likely needed beyond `colorPalette="primary"`.

- **`src/components/Button/Button.tsx`** — the local `xlButtonTheme` `ConfigProvider` hack becomes a first-class `size: "xlarge"` variant in `theme.recipes.button`, defined once in `system.ts` (pull the real padding value from Figma's "Button Tokens x4" collection instead of the current hardcoded `128`). `variantMap`/`sizeMap` pattern is preserved, just retargeted at Chakra recipe variant names instead of AntD's `type`/`size`. `iconPlacement` has no Chakra 1:1 — implement it as a small internal `HStack`/`Flex` ordering `icon` vs `children`, designed fresh rather than passed through.

- **`src/components/Alert/Alert.tsx`** — most complex. The local `generalAlertTheme` hack and the inline `styles={{ title: { fontWeight: 600 } }}` both become baked-in parts of `theme.slotRecipes.alert` (a `general` status variant + a base `title: { fontWeight: "semibold" }`, no per-instance override object at all). Compose from Chakra's `Alert.Root`/`Alert.Indicator`/`Alert.Content`/`Alert.Title`/`Alert.Description` plus Chakra's native `CloseButton` (replaces the hand-rolled `<AntdBtn shape="circle" icon={<CloseOutlined/>}>`). `banner`/`action` props have no Chakra equivalent — compose them manually from `Box`/`Flex`, same as ZUI already does today, just on Chakra primitives.
  - Icons: **superseded** — status glyphs (`Info`, `CheckCircle2`, `TriangleAlert`, `XCircle`) come from `lucide-react`, passed directly as children to `Alert.Indicator`, not extracted from Figma into `src/icons/`.

**Verification per component**: open every Storybook story/variant side by side with a Figma `get_screenshot` of the matching node — this substitutes for the (nonexistent) automated test suite. Do this per variant, not once per component.

### 5. Root barrel and build

- `src/index.ts` — update only where prop-shape renames ripple through.
- Run `npm run build`; confirm `dist/index.js` / `.mjs` / `.d.ts` all emit cleanly and Chakra is externalized, not bundled.

### 6. Docs pass (`docs/rules/`)

- `theming.md` — rewrite: AntD `theme.token`/`theme.components` section → describe `system.ts`'s `tokens`/`semanticTokens`/`recipes`/`slotRecipes` structure and the `colorPalette` mechanism; keep the "no second CSS-in-JS runtime" principle but reworded for Chakra's engine (explicitly ban re-adding Emotion/styled-components alongside Chakra).
- `components.md` — rewrite "wrapper vs custom" guidance for Chakra primitives/recipes instead of AntD; generalize "no raw AntD prop passthrough" → "no raw Chakra/Ark UI prop passthrough"; soften the CSS-Modules-for-custom-components clause since Chakra covers much more primitive ground than AntD did.
- `build.md` — swap the AntD/react peer-dep line for the new set.
- `folder-structure.md` — describe `src/theme/system.ts` (renamed from `zuiTheme.ts`) and add `src/icons/` as a new recognized directory.
- `docs/architecture/architecture.md`, `docs/PLAN.md` — already marked deprecated, leave as-is (optionally one line pointing to the new migration doc).
- `docs/plans/chakra-migration.md` (created in step 0) — keep it updated to reflect what was actually done as the migration proceeds, giving the `bill.md` agent an accurate plan file to work from.
- `docs/plans/datepicker.md` / `input.md` — leave untouched but flag to the user: these describe unimplemented AntD-shaped designs and will need to be redesigned against Chakra + Figma before ever being built, not carried forward as-is.

### 7. Final gate

Full Storybook walkthrough of all variants of all 3 components against Figma screenshots. Run `grep -ri "antd\|ant-design" src/ package.json` to confirm zero AntD residue.

---

## Key files
- `package.json`, `tsup.config.ts`
- `src/tokens/{index.ts,colors.ts,typography.ts,radius.ts}`
- `src/theme/zuiTheme.ts` → `src/theme/system.ts` (new), `src/theme/ZuiProvider.tsx`
- `src/components/{Checkbox,Button,Alert}/*.tsx`
- `lucide-react` (new runtime dependency, icon set)
- `docs/rules/{theming,components,build,folder-structure}.md`
- `.claude/skills/{chakra-ui-builder,chakra-ui-refactor}/`

## Open risks (surface during implementation, not resolved here)
- Chakra v3's exact recipe-merge semantics (override vs. deep-merge against Chakra's shipped default recipes) should be checked against the vendored `chakra-ui-builder` skill's `references/theming.md` at build time — the API has shifted across v3 minors.
- Whether any ZUI consumer uses Next.js App Router/RSC is unknown; if so, `ZuiProvider` needs a `"use client"` directive, which the current build has no mechanism for. Flag to user if it comes up.
- No automated visual regression tooling exists or is being added — if durable regression coverage (Chromatic, Playwright screenshot diffing) is wanted later, that's a separate follow-up.
