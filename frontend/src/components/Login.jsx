import React, { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { authService } from "../api/authService"; // ייבוא השירות
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
    // const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    const location = useLocation();
    const area = location.state?.area;

    const handleLogin = async () => {
        if (!email || !password) return;
        console.log(email, password);
        const success = await authService.login(email, password); // קריאה לשירות
        console.log("success: ", success);
        if (success) {
            console.log("success: ", success);
            navigate("/package", { state: { area } });
        } else {
            console.log("error משתמש לא נמצא");
            setError("משתמש לא נמצא");
        }
    };

    return (
        <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
            <Typography variant="h5" align="center">התחברות</Typography>
            <TextField fullWidth margin="normal" label="מייל" value={email} onChange={e => setEmail(e.target.value)} />
            <TextField fullWidth margin="normal" label="סיסמה" type="password" value={password} onChange={e => setPassword(e.target.value)} />
            {error && <Typography color="error">{error}</Typography>}
            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handleLogin}>התחבר</Button>
            <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/register", { state: { area } })}>אין לך חשבון? עבור להרשמה</Button>
        </Box>
    );
}