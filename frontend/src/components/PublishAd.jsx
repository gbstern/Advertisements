import React, { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { useAuth } from "../api/authService";
import { publishAd } from "../api/advertismentService";
import { useNavigate, useLocation } from "react-router-dom";
import { mockAds } from "../test/mockData";

export default function PublishAd() {
    const { user } = useAuth();
    const [image, setImage] = useState(null);
    const [ads, setAds] = useState(mockAds); // מצב חדש לאחסון פרסומות
    const [adText, setAdText] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const area = location.state?.area;
    const packageId = location.state?.packageId;

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        if (file) {
            const previewUrl = URL.createObjectURL(file);
            setImagePreview(previewUrl);
        }
    };

    const handlePublish = async () => {
        if (!image) return;
        const ad = {
            // customerEmail: user.email,
            packageId,
            areaNumber: area,
            image,
            // daysToShow: Number(daysToShow),
        };
        // await publishAd(ad);
        setAds(prevAds => {
            const newAds = [...prevAds];
            const emptyIndex = newAds.findIndex(ad => ad === null); // חפש מקום פנוי
            if (emptyIndex !== -1) {
                newAds[emptyIndex] = ad; // הוסף את הפרסומת במקום הפנוי
            } else {
                newAds.push(ad); // אם אין מקום פנוי, הוסף בסוף
            }
            return newAds;
        });
        setSuccess(true);
        setTimeout(() => navigate("/"), 2000);
    };

    return (
        <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
            <Typography variant="h5" align="center">יצירת פרסומת</Typography>
            <TextField
                fullWidth
                margin="normal"
                label="טקסט לפרסומת"
                value={adText}
                onChange={e => setAdText(e.target.value)}
            />
            <input
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                id="upload-button"
                onChange={handleImageChange}
            />
            <label htmlFor="upload-button">
                <Button variant="outlined" component="span" fullWidth sx={{ mt: 2 }}>
                    הוסף תמונה
                </Button>
            </label>
            {imagePreview && (
                <img
                    src={imagePreview}
                    alt="Preview"
                    style={{ width: '100%', height: 'auto', marginTop: '10px' }}
                />
            )}

            <Button fullWidth variant="contained" sx={{ mt: 2 }} onClick={handlePublish}>פרסם</Button>
            {success && <Typography color="success.main" align="center" sx={{ mt: 2 }}>הפרסומת פורסמה בהצלחה!</Typography>}
        </Box>
    );
}