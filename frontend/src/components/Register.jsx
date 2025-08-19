import React, { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { authService } from "../api/authService"; // ייבוא השירות
import { useNavigate, useLocation } from "react-router-dom";

export default function Register() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const area = location.state?.area;

    const handleRegister = async () => {
        if (!email || !password || !name) return;
        try {
            const success = await authService.register(email, password, name); // ודא שהשירות מחזיר ערך נכון
            if (success) {
                navigate("/package", { state: { area } });
            } else {
                setError("ההרשמה נכשלה");
            }
        } catch (err) {
            setError("שגיאה במהלך ההרשמה: " + err.message); // טיפול בשגיאות
        }
    };

    return (
        <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
            <Typography variant="h5" align="center">הרשמה</Typography>
            <TextField fullWidth margin="normal" label="שם מלא" value={name} onChange={e => setName(e.target.value)} />
            <TextField fullWidth margin="normal" label="מייל" value={email} onChange={e => setEmail(e.target.value)} />
            <TextField fullWidth margin="normal" label="סיסמה" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            {error && <Typography color="error">{error}</Typography>}
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleRegister}>הרשם</Button>
            <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/login", { state: { area } })}>יש לך חשבון? הכנס לחשבון</Button>
        </Box>
    );
}