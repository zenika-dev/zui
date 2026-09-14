export const typography = {
  fontFamily: {
    heading: "'Nunito', system-ui, sans-serif",
    body: "'Open Sans', system-ui, sans-serif",
  },
  heading: {
    hero: { fontSize: 48, lineHeight: 56 },
    xl: { fontSize: 40, lineHeight: 48 },
    lg: { fontSize: 32, lineHeight: 40 },
    md: { fontSize: 28, lineHeight: 36 },
    sm: { fontSize: 24, lineHeight: 32 },
    xs: { fontSize: 20, lineHeight: 24 },
  },
  body: {
    lg: { fontSize: 20, lineHeight: 28 },
    md: { fontSize: 16, lineHeight: 24 },
    sm: { fontSize: 14, lineHeight: 20 },
    xs: { fontSize: 12, lineHeight: 16 },
  },
  caption: { fontSize: 10, lineHeight: 14 },
  fontWeight: {
    regular: 400,
    semibold: 600,
    bold: 700,
  },
} as const;
