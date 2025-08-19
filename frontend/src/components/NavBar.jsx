import React, { useState } from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import DashboardIcon from '@mui/icons-material/Dashboard'; // ייבוא אייקון הדשבורד
import { authService } from "../api/authService"; // ייבוא השירות
import { useNavigate } from "react-router-dom";
import LogoutIcon from '@mui/icons-material/Logout';

export default function Navbar() {
    const [user, setUser] = useState(authService.getUser());
    const navigate = useNavigate();

    const handleLogout = () => {
        authService.logout(); // ניתוק המשתמש
        setUser(null); // עדכון מצב המשתמש
        navigate("/"); // ניווט לדף הבית או לדף התחברות
    };

    return (
        <AppBar position="static">
            <Toolbar sx={{ direction: 'rtl' }}>
                <Typography variant="h6" sx={{ flexGrow: 1 }}>מערכת פרסומות</Typography>
                {user ? (
                    <Typography sx={{ mx: 2 }}>{user.email}</Typography>)
                    : <Typography>אורח</Typography>
                }
                < Button color="inherit" onClick={handleLogout}>
                    <LogoutIcon sx={{ mr: 1 }} /> {/* אייקון התנתקות */}
                </Button>
                <Button color="inherit" onClick={() => navigate("/dashboard")}>
                    <DashboardIcon sx={{ mr: 1 }} /> {/* אייקון דשבורד */}
                </Button>
            </Toolbar>
        </AppBar >
    );
}