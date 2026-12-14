import React, { useEffect, useMemo } from "react";
import { Container, CssBaseline } from "@mui/material";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import AdapterDateFns from "@mui/lab/AdapterDateFns";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import es from "date-fns/locale/es";
import { useDispatch } from "react-redux";

import PacienteDetails from "./components/PacienteDetails/PacienteDetails";
import Navbar from "./components/Navbar/Navbar";
import HomeAte from "./components/Home/HomeAte";
import Auth from "./components/Auth/Auth";
import HomePac from "./components/Home/HomePac";
import HomeCalendar from "./components/Home/HomeCalendar";

import { getAnoAtenciones } from "./actions/atenciones";
import { useColorMode } from "./contexts/ColorModeContext";

const getDesignTokens = (mode) => ({
  palette: {
    mode,
    ...(mode === "light"
      ? {
          primary: { main: "#1976d2" },
          secondary: { main: "#9c27b0" },
          background: { default: "#f7f8fc", paper: "#ffffff" },
        }
      : {
          primary: { main: "#7db7f0", light: "#a9d3f7", dark: "#4f8fcf" },
          secondary: { main: "#d08adf" },
          background: { default: "#141a22", paper: "#1c2430" },
          text: { primary: "#e8edf3", secondary: "#aab7c7" },
          divider: "rgba(255,255,255,0.12)",
        }),
  },
  ...(mode === "dark" && {
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: { colorScheme: "dark" },
          ".rbc-off-range-bg": { backgroundColor: "#18202b" },
          ".rbc-today": { backgroundColor: "#243044" },
          ".rbc-toolbar button": {
            color: "#e8edf3",
            borderColor: "rgba(255,255,255,0.2)",
          },
          ".rbc-toolbar button:hover, .rbc-toolbar button:focus": {
            backgroundColor: "#2a3545",
            color: "#e8edf3",
          },
          ".rbc-toolbar button.rbc-active, .rbc-toolbar button.rbc-active:hover, .rbc-toolbar button.rbc-active:focus": {
            backgroundColor: "#3a4a62",
            color: "#e8edf3",
          },
          ".rbc-month-view, .rbc-time-view, .rbc-agenda-view, .rbc-timeslot-group, .rbc-time-header-content, .rbc-time-header.rbc-overflowing, .rbc-header, .rbc-header + .rbc-header, .rbc-day-bg + .rbc-day-bg, .rbc-month-row + .rbc-month-row, .rbc-time-content, .rbc-time-content > * + * > *, .rbc-timeslot-group, .rbc-time-slot, .rbc-day-slot .rbc-time-slot, .rbc-agenda-view table.rbc-agenda-table tbody > tr > td + td, .rbc-agenda-view table.rbc-agenda-table tbody > tr + tr, .rbc-agenda-view table.rbc-agenda-table thead > tr > th": {
            borderColor: "rgba(255,255,255,0.12)",
          },
          ".rbc-header, .rbc-label, .rbc-agenda-date-cell, .rbc-agenda-time-cell, .rbc-agenda-event-cell": {
            color: "#e8edf3",
          },
          ".rbc-off-range": { color: "#7f8a99" },
          ".rbc-show-more": { color: "#7db7f0", backgroundColor: "transparent" },
          ".rbc-agenda-empty": { color: "#aab7c7" },
          ".rbc-day-bg, .rbc-month-row, .rbc-time-view, .rbc-month-view, .rbc-agenda-view": {
            backgroundColor: "#1c2430",
          },
        },
      },
    },
  }),
});

const App = () => {
  const user = JSON.parse(localStorage.getItem("profile"));
  const dispatch = useDispatch();
  const { mode } = useColorMode();
  const theme = useMemo(() => createTheme(getDesignTokens(mode)), [mode]);

  useEffect(() => {
    dispatch(getAnoAtenciones());
  }, [dispatch]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <LocalizationProvider dateAdapter={AdapterDateFns} locale={es}>
        <BrowserRouter>
          <Container maxWidth="xxl">
            <Navbar />
            <Routes>
              <Route path="/" element={!user ? <Auth /> : <HomePac />} />
              <Route path="/auth" element={!user ? <Auth /> : <HomePac />} />
              <Route path="/pacientes" element={<HomePac />} />
              <Route path="/pacientes/search" element={<HomePac />} />
              <Route path="/atenciones" element={<HomeAte />} />
              <Route path="/atenciones/search" element={<HomeAte />} />
              <Route path="/calendario" element={<HomeCalendar />} />
              <Route path="/calendario/search" element={<HomeCalendar />} />
              <Route path="/pacientes/:id" element={<PacienteDetails />} />
              <Route
                path="/pacientes/:id/:ateId"
                element={<PacienteDetails />}
              />
            </Routes>
          </Container>
        </BrowserRouter>
      </LocalizationProvider>
    </ThemeProvider>
  );
};

export default App;
