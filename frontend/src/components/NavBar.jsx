import React from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import DashboardIcon from '@mui/icons-material/Dashboard'; // ייבוא אייקון הדשבורד
import { useAuth } from "../api/authService";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    return (
        <AppBar position="static">
            <Toolbar sx={{direction:'rtl'}}>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>מערכת פרסומות</Typography>
                {user ? (
                    <>
                        <Typography sx={{ mx: 2 }}>{user.email}</Typography>
                        <Button color="inherit" onClick={() => { logout(); navigate("/"); }}>התנתק</Button>
                        <Button color="inherit" onClick={() => navigate("/dashboard")}>
                            <DashboardIcon sx={{ mr: 1 }} /> {/* אייקון דשבורד */}
                        </Button>
                    </>
                ) : (
                    <Button color="inherit" onClick={() => navigate("/dashboard")}>
                        <DashboardIcon sx={{ mr: 1 }} /> {/* אייקון דשבורד */}
                    </Button>
                )}
            </Toolbar>
        </AppBar>
    );
}