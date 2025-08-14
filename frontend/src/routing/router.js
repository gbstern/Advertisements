import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Container } from "@mui/material";
import Navbar from "../components/NavBar";
import AdGrid from "../components/AdGrid";
import Login from "../components/Login";
import Register from "../components/Register";
import PackageSelect from "../components/PackageSelect";
import PublishAd from "../components/PublishAd";

export default function AppRouter() {
    return (
        <>
            <Navbar />
            <Container maxWidth="md" sx={{ mt: 4 }}>
                <Routes>
                    <Route path="/" element={<AdGrid />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/package" element={<PackageSelect />} />
                    <Route path="/publish" element={<PublishAd />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </Container>
        </>
    );
}