import { createSystem, defaultConfig, defineConfig, defineRecipe, defineSlotRecipe } from "@chakra-ui/react";
import { buttonRecipe, alertSlotRecipe } from "@chakra-ui/react/theme";
import { maroon, blue, red, green, yellow, orange, purple, teal, indigo, grey } from "../tokens/colors";
import { spacing } from "../tokens/spacing";
import { radius } from "../tokens/radius";
import { typography } from "../tokens/typography";

/**
 * Converts a flat `{ 500: "#C71E5B" }` palette from `src/tokens/colors.ts`
 * into Chakra's token shape `{ 500: { value: "#C71E5B" } }`.
 */
function toColorTokens<T extends Record<string | number, string>>(palette: T) {
  return Object.fromEntries(
    Object.entries(palette).map(([shade, value]) => [shade, { value }])
  ) as { [K in keyof T]: { value: T[K] } };
}

const config = defineConfig({
  theme: {
    tokens: {
      colors: {
        maroon: toColorTokens(maroon),
        blue: toColorTokens(blue),
        red: toColorTokens(red),
        green: toColorTokens(green),
        yellow: toColorTokens(yellow),
        orange: toColorTokens(orange),
        purple: toColorTokens(purple),
        teal: toColorTokens(teal),
        indigo: toColorTokens(indigo),
        grey: toColorTokens(grey),
      },
      spacing: {
        "2xs": { value: `${spacing["2xs"]}px` },
        xs: { value: `${spacing.xs}px` },
        sm: { value: `${spacing.sm}px` },
        md: { value: `${spacing.md}px` },
        lg: { value: `${spacing.lg}px` },
        xl: { value: `${spacing.xl}px` },
        "2xl": { value: `${spacing["2xl"]}px` },
        "3xl": { value: `${spacing["3xl"]}px` },
      },
      radii: {
        sm: { value: `${radius.sm}px` },
        base: { value: `${radius.base}px` },
        md: { value: `${radius.md}px` },
        lg: { value: `${radius.lg}px` },
        xl: { value: `${radius.xl}px` },
        full: { value: `${radius.full}px` },
      },
      fonts: {
        heading: { value: typography.fontFamily.heading },
        body: { value: typography.fontFamily.body },
      },
      fontWeights: {
        regular: { value: typography.fontWeight.regular },
        semibold: { value: typography.fontWeight.semibold },
        bold: { value: typography.fontWeight.bold },
      },
      fontSizes: {
        "heading.hero": { value: `${typography.heading.hero.fontSize}px` },
        "heading.xl": { value: `${typography.heading.xl.fontSize}px` },
        "heading.lg": { value: `${typography.heading.lg.fontSize}px` },
        "heading.md": { value: `${typography.heading.md.fontSize}px` },
        "heading.sm": { value: `${typography.heading.sm.fontSize}px` },
        "heading.xs": { value: `${typography.heading.xs.fontSize}px` },
        "body.lg": { value: `${typography.body.lg.fontSize}px` },
        "body.md": { value: `${typography.body.md.fontSize}px` },
        "body.sm": { value: `${typography.body.sm.fontSize}px` },
        "body.xs": { value: `${typography.body.xs.fontSize}px` },
        caption: { value: `${typography.caption.fontSize}px` },
      },
      lineHeights: {
        "heading.hero": { value: `${typography.heading.hero.lineHeight}px` },
        "heading.xl": { value: `${typography.heading.xl.lineHeight}px` },
        "heading.lg": { value: `${typography.heading.lg.lineHeight}px` },
        "heading.md": { value: `${typography.heading.md.lineHeight}px` },
        "heading.sm": { value: `${typography.heading.sm.lineHeight}px` },
        "heading.xs": { value: `${typography.heading.xs.lineHeight}px` },
        "body.lg": { value: `${typography.body.lg.lineHeight}px` },
        "body.md": { value: `${typography.body.md.lineHeight}px` },
        "body.sm": { value: `${typography.body.sm.lineHeight}px` },
        "body.xs": { value: `${typography.body.xs.lineHeight}px` },
        caption: { value: `${typography.caption.lineHeight}px` },
      },
    },
    semanticTokens: {
      colors: {
        // Zenika's brand maroon flows through Chakra's built-in recipes via
        // `colorPalette="primary"` (eg. <Button colorPalette="primary" />).
        // Shape mirrors Chakra's own shipped per-color semantic tokens
        // (contrast/fg/subtle/muted/emphasized/solid/focusRing/border) so
        // built-in recipes that reference `colorPalette.*` resolve correctly.
        primary: {
          contrast: { value: "{colors.grey.0}" },
          fg: { value: "{colors.maroon.700}" },
          subtle: { value: "{colors.maroon.50}" },
          muted: { value: "{colors.maroon.100}" },
          emphasized: { value: "{colors.maroon.200}" },
          solid: { value: "{colors.maroon.500}" },
          focusRing: { value: "{colors.maroon.500}" },
          border: { value: "{colors.maroon.500}" },
        },
        info: {
          contrast: { value: "{colors.grey.0}" },
          fg: { value: "{colors.blue.700}" },
          subtle: { value: "{colors.blue.100}" },
          muted: { value: "{colors.blue.100}" },
          emphasized: { value: "{colors.blue.300}" },
          solid: { value: "{colors.blue.500}" },
          focusRing: { value: "{colors.blue.500}" },
          border: { value: "{colors.blue.500}" },
        },
        success: {
          contrast: { value: "{colors.grey.0}" },
          fg: { value: "{colors.green.700}" },
          subtle: { value: "{colors.green.100}" },
          muted: { value: "{colors.green.100}" },
          emphasized: { value: "{colors.green.300}" },
          solid: { value: "{colors.green.500}" },
          focusRing: { value: "{colors.green.500}" },
          border: { value: "{colors.green.500}" },
        },
        warning: {
          contrast: { value: "{colors.grey.950}" },
          fg: { value: "{colors.yellow.700}" },
          subtle: { value: "{colors.yellow.100}" },
          muted: { value: "{colors.yellow.100}" },
          emphasized: { value: "{colors.yellow.300}" },
          solid: { value: "{colors.yellow.500}" },
          focusRing: { value: "{colors.yellow.500}" },
          border: { value: "{colors.yellow.500}" },
        },
        error: {
          contrast: { value: "{colors.grey.0}" },
          fg: { value: "{colors.red.700}" },
          subtle: { value: "{colors.red.100}" },
          muted: { value: "{colors.red.100}" },
          emphasized: { value: "{colors.red.300}" },
          solid: { value: "{colors.red.500}" },
          focusRing: { value: "{colors.red.500}" },
          border: { value: "{colors.red.500}" },
        },

        // Chakra's own semantic vocabulary — page/surface level tokens.
        bg: {
          DEFAULT: { value: "{colors.grey.0}" },
          subtle: { value: "{colors.grey.50}" },
          muted: { value: "{colors.grey.200}" },
        },
        fg: {
          DEFAULT: { value: "{colors.grey.800}" },
          muted: { value: "{colors.grey.500}" },
          subtle: { value: "{colors.grey.400}" },
        },
        border: {
          DEFAULT: { value: "{colors.grey.200}" },
          muted: { value: "{colors.grey.50}" },
        },
      },
    },
    recipes: {
      // Extended untyped: Chakra's `defineRecipe` generic can't precisely
      // infer a spread-extended variant map, and `chakra typegen` (which
      // reads this file's runtime shape, not its TS types) is what actually
      // gives consumers a properly typed `size`/`shape` prop afterwards —
      // see the `typegen` npm script.
      button: defineRecipe({
        ...(buttonRecipe as any),
        variants: {
          ...(buttonRecipe.variants as any),
          size: {
            ...(buttonRecipe.variants as any).size,
            // ZUI's "xlarge" button size: same height/icon sizing as
            // Chakra's built-in `xl`, just with wider inline padding
            // (was the AntD `xlButtonTheme` ConfigProvider hack).
            xlarge: {
              ...(buttonRecipe.variants as any).size.xl,
              px: "32",
            },
          },
          shape: {
            round: { borderRadius: "full" },
            default: {},
          },
        },
        defaultVariants: {
          ...(buttonRecipe.defaultVariants as any),
          shape: "default",
        },
      } as any),
    },
    slotRecipes: {
      alert: defineSlotRecipe({
        ...(alertSlotRecipe as any),
        base: {
          ...(alertSlotRecipe.base as any),
          title: {
            ...(alertSlotRecipe.base as any)?.title,
            // ZUI always renders a heavier alert title (was the AntD
            // `styles={{ title: { fontWeight: 600 } }}` inline hack).
            fontWeight: "semibold",
          },
        },
        variants: {
          ...(alertSlotRecipe.variants as any),
          status: {
            ...(alertSlotRecipe.variants as any).status,
            // ZUI's "general" status: neutral grey, no colored icon by
            // default (was the AntD `generalAlertTheme` ConfigProvider
            // hack overriding `colorInfoBg`).
            general: {
              root: { colorPalette: "gray" },
            },
          },
          banner: {
            true: { root: { borderRadius: "0", width: "full" } },
            false: {},
          },
        },
        compoundVariants: [
          {
            status: "general",
            variant: "subtle",
            css: { root: { bg: "grey.50" } },
          },
        ],
        defaultVariants: {
          ...(alertSlotRecipe.defaultVariants as any),
          banner: false,
        },
      } as any),
    },
  },
});

export const system = createSystem(defaultConfig, config);
