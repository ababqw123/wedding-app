"use client";

import { createTheme } from "@mui/material/styles";

export const serif = '"Gowun Batang", "Noto Serif KR", serif';
export const numeral = '"Cormorant Infant", "Gowun Batang", serif';
const sans = '"Noto Sans KR", system-ui, sans-serif';
export const easeOut = "cubic-bezier(0.23, 1, 0.32, 1)";

const theme = createTheme({
  palette: {
    common: { black: "#352B2E", white: "#FFFFFF" },
    primary: { main: "#8E4F5E", dark: "#6E3A47", light: "#B98591", contrastText: "#FFFFFF" },
    secondary: { main: "#6F7F66", contrastText: "#FFFFFF" },
    text: { primary: "#352B2E", secondary: "#75686B" },
    background: { default: "#FAF7F5", paper: "#FFFFFF" },
    divider: "#E9DEDB",
  },
  typography: {
    fontFamily: sans,
    h4: { fontFamily: serif, fontWeight: 700 },
    h5: { fontFamily: serif, fontWeight: 700 },
    h6: { fontFamily: serif, fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 500, letterSpacing: 0 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: { WebkitTapHighlightColor: "transparent", touchAction: "manipulation" },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": { animationDuration: "0.01ms !important", transitionDuration: "0.01ms !important" },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          minHeight: 44,
          transition: `transform 160ms ${easeOut}, background-color 200ms ease`,
          "&:active": { transform: "scale(0.97)" },
        },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: { backgroundColor: "#352B2E" } },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
  },
});

export default theme;
