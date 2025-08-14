import React, { useEffect, useState } from "react";
import { Grid, Card, CardContent, Typography, CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { fetchAd } from "../api/advertismentService";
import { mockAds } from "../test/mockData";

const NUM_AREAS = 4;

export default function AdGrid() {
    // const [ads, setAds] = useState(Array(NUM_AREAS).fill(null));
    const [ads, setAds] = useState(mockAds); // השתמש בנתוני הדמה
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        async function loadAds() {
            setLoading(true);
            const results = await Promise.all(
                Array(NUM_AREAS).map((_, i) => fetchAd(i + 1))
            );
            console.log(results);
            // const results = [];
            setAds(results);
            setLoading(false);
        }
        loadAds();
    }, []);

    const handleClick = (i) => {
        if (!ads[i]) {
            // קוביה פנויה, נווט ללוגין/פרסום
            // navigate("/login", { state: { area: i + 1 } });
            navigate("/package", { state: { area: i + 1 } });
        }
    };

    return (
        <Grid container spacing={3} justifyContent="center" sx={{ width: '80%', margin: '0 auto' }}>
            {Array(NUM_AREAS).fill(0).map((_, i) => (
                <Grid item xs={6} key={i}>
                    <Card
                        sx={{ cursor: !ads[i] ? "pointer" : "default", height: '40vh', bgcolor: !ads[i] ? "grey.100" : "white" }}
                        onClick={() => handleClick(i)}
                    >
                        <CardContent sx={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%" }}>
                            {loading ? (
                                <CircularProgress />
                            ) : ads[i] ? (
                                <img src={`/images/${ads[i]}`} alt="פרסומת" style={{ maxWidth: "100%", maxHeight: "100%" }} />
                            ) : (
                                <Typography variant="h6" align="center" color="primary">!הקוביה הזאת יכולה להיות שלך</Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Grid>
    );
}