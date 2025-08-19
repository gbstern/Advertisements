import React, { useEffect, useState } from "react";
import { Grid, Card, CardContent, Typography, CircularProgress, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchAd } from "../api/advertismentService";
import { authService } from "../api/authService";

const NUM_AREAS = 4;

export default function AdGrid() {
    const [ads, setAds] = useState(Array(NUM_AREAS).fill());
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadAds() {
            setLoading(true);
            const results = [];
            for (let i = 1; i <= NUM_AREAS; i++) {
                const ad = await fetchAd(i);
                results.push(ad);
            }
            console.log(results);
            setAds(results);
            setLoading(false);
        }
        loadAds();
    }, []);

    const handleClick = (i) => {
        if (!ads[i]) {
            // קוביה פנויה, נווט ללוגין/פרסום
            console.log("ad num ", i);
            const user = authService.getUser(); // בדוק אם המשתמש מחובר
            if (user) {
                navigate("/package", { state: { area: i + 1 } }); // אם מחובר, נווט לבחירת חבילה
            } else {
                navigate("/login", { state: { area: i + 1 } }); // אם לא מחובר, נווט לעמוד התחברות
            }
        }
    };

    return (
        <Grid container spacing={3} justifyContent="center" sx={{ width: '80%', margin: '0 auto' }}>
            {Array(NUM_AREAS).fill(0).map((_, i) => (
                <Grid item xs={6} key={i}>
                    <Card
                        sx={{ cursor: !ads[i] ? "pointer" : "default", height: '40vh', bgcolor: !ads[i] ? "grey.100" : "white", minWidth: "300px" }}
                        onClick={() => handleClick(i)}
                    >
                        <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                            {loading ? (
                                <CircularProgress />
                            ) : ads[i] ? (
                                <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
                                    <img src={`${ads[i].img}`} alt="פרסומת" style={{ maxWidth: "100%", maxHeight: "100%" }} />
                                    <Typography
                                        variant="h6"
                                        align="center"
                                        color="gray"
                                        sx={{ position: 'absolute', top: 10, left: 0, right: 0 }}
                                    >
                                        {ads[i].text}
                                    </Typography>
                                </Box>) : (
                                <Typography variant="h6" align="center" color="primary">!הקוביה הזאת יכולה להיות שלך</Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}