import { Box, ThemeProvider, createTheme } from "@mui/material";
import { blue } from "@mui/material/colors";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Home } from "./sites/Home";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

const theme = createTheme({
  palette: {},
  typography: {
    allVariants: {
      fontFamily: ['"Arial"', "sans-serif"].join(","),
    },
  },
  components: {
    MuiLink: {
      styleOverrides: {
        root: {
          "&:hover": {
            color: blue[500],
          },
          textDecoration: "none",
          color: "#FFFFFF",
          fontFamily: "Arial",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          "&:hover": {
            color: blue[500],
          },
          color: "#FFFFFF",
        },
      },
    },
  },
});

root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <Header />
      <Box component="main" position="relative">
        <BrowserRouter>
          <Routes>
            <Route index path="/" element={<Home />} />
          </Routes>
        </BrowserRouter>
      </Box>
      <Footer />
    </ThemeProvider>
  </React.StrictMode>
);
