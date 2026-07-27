import { AppRoutes } from "./routes/AppRoutes";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";

const theme = createTheme({
  palette: {
    primary: {
      main: "#0b4f6c",
      dark: "#08394f",
      light: "#d8ebf2",
    },
    secondary: {
      main: "#2f7d5f",
    },
    background: {
      default: "#f6f8fa",
    },
    text: {
      primary: "#15263b",
      secondary: "#718096",
    },
  },
  typography: {
    fontFamily: "Inter, 'Segoe UI', Roboto, Arial, sans-serif",
    fontSize: 13,
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
  },
  shape: {
    borderRadius: 6,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: 40,
          boxShadow: "none",
          borderRadius: 6,
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        size: "small",
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiTableCell: { styleOverrides: { head: { backgroundColor: "#f7f9fb", color: "#405168", fontSize: 12, fontWeight: 700 }, body: { fontSize: 12.5 }, root: { borderColor: "#e5eaf0" } } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: "#fff", fontSize: 13 } } },
  },
});

export function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppRoutes />
    </ThemeProvider>
  );
}
