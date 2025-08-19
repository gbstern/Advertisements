import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, Grid, Button } from "@mui/material";
import { fetchPackages } from "../api/packageService";
import { useNavigate, useLocation } from "react-router-dom";
// import mockPackages from "../test/mockPackages";

export default function PackageSelect() {
    const [packages, setPackages] = useState([]);
    const navigate = useNavigate();
    const location = useLocation();
    const area = location.state?.area;

    useEffect(() => {
        fetchPackages().then(setPackages);
        // setPackages(mockPackages);
    }, []);

    const handleChoose = (pkgId) => {
        navigate("/publish", { state: { area, packageId: pkgId } });
    };

    return (
        <>
            <Typography variant="h5" align="center" sx={{ mb: 2 }}>בחר חבילת פרסום</Typography>
            <Grid container spacing={2} sx={{ direction: 'rtl', justifyContent: 'center' }}>
                {packages.map(pkg => (
                    <Grid item xs={12} md={6} key={pkg.id} sx={{ display: 'flex', justifyContent: 'center'}}>
                        <Card sx={{ width: '20vw', textAlign: 'center' }}>
                            <CardContent>
                                <Typography variant="h5" fontWeight="bold">{pkg.name}</Typography>
                                <Typography>כמות כניסות: {pkg.entries}</Typography>
                                <Typography>מספר ימים: {pkg.days}</Typography>
                                <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={() => handleChoose(pkg.id)}>
                                    בחר
                                </Button>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>
        </>
    );
}