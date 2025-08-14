import React, { useState } from "react";
import { BrowserRouter as Router } from 'react-router-dom';
import { CssBaseline } from "@mui/material";
import { AuthProvider } from "./api/authService";
import AppRouter from "./routing/router";


export default function App() {
  return (
    <AuthProvider>
      <CssBaseline />
      <Router>
        <AppRouter />
      </Router>
    </AuthProvider>
  );
}