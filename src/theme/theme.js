import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    primary: {
      main: "#3B5BFF"
    },

    secondary: {
      main: "#EEF2FF"
    },

    success: {
      main: "#22C55E"
    },

    warning: {
      main: "#F59E0B"
    },

    error: {
      main: "#EF4444"
    },

    background: {
      default: "#F8FAFC",
      paper: "#FFFFFF"
    },

    text: {
      primary: "#1E293B",
      secondary: "#64748B"
    }
  },

  shape: {
    borderRadius: 12
  },

  typography: {
    fontFamily: "Inter, sans-serif"
  }
});