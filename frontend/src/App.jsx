import React from "react";
import { BrowserRouter as Router } from 'react-router-dom';
import { CssBaseline } from "@mui/material";
import AppRouter from "./routing/router";


export default function App() {
  return (
    <>
      <CssBaseline />
      <Router>
        <AppRouter />
      </Router>
    </>
  );
}