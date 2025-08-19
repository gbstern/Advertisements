import React, { useState } from "react";
import { TextField, Button, Typography, Box } from "@mui/material";
import { authService } from "../api/authService"; // ייבוא השירות
import { publishAd } from "../api/advertismentService";
import { useNavigate, useLocation } from "react-router-dom";

export default function PublishAd() {
    const [user, setUser] = useState(null); // ניהול מצב המשתמש
    const [image, setImage] = useState(null);
    const [ads, setAds] = useState([]); // מצב חדש לאחסון פרסומות
    const [adText, setAdText] = useState("");
    const [imagePreview, setImagePreview] = useState(null);
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const area = location.state?.area;
    const packageId = location.state?.packageId;

    // בדוק אם המשתמש מחובר
    React.useEffect(() => {
        const fetchUser = async () => {
            const currentUser = authService.getUser(); // פונקציה לבדוק אם המשתמש מחובר
            console.log("Current User:", currentUser); // לוג כאן
            setUser(currentUser);
        };
        fetchUser();
    }, []);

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
        const imagePath = `/uploads/${image.name}`; // נתיב מקומי

        const adData = {
            user: {
                email: user.email,
            },
            type: {
                id: packageId, // או מה שה-ID של הסוג שלך
            },
            areaNumber: area,
            img: imagePath,
            text: adText,
            active: true,
        };

        console.log("Ad Data:", adData); // לוג כאן

        try {
            console.log("try publishAd(adData");
            const response = await publishAd(adData);
            console.log("Response Status:", response.status); // לוג כאן
            setAds(prevAds => {
                const newAds = [...prevAds, { customerEmail: user.email, packageId, areaNumber: area, image }];
                return newAds;
            });
            setSuccess(true);
            setTimeout(() => navigate("/"), 2000);
        } catch (error) {
            console.error("Error publishing ad:", error);
        }
    };

    return (
        <Box sx={{ maxWidth: 400, mx: "auto", mt: 4 }}>
            <Typography variant="h5" align="center">יצירת פרסומת</Typography>
            {success && <Typography color="success.main" align="center" sx={{ mt: 2 }}>הפרסומת פורסמה בהצלחה!</Typography>}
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
        </Box>
    );
}