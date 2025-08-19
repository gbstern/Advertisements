export async function fetchAd(areaNumber) {
    const res = await fetch(`http://localhost:8080/api/advertisments/show/${areaNumber}`);
    console.log("Response status:", res.status);
    if (!res.ok) {
        console.error("Failed to fetch ad:", res.statusText);
    }
    const text = await res.text();
    return text ? JSON.parse(text) : null; // בדוק אם התגובה לא ריקה
}

export async function publishAd(adData) {
    const res = await fetch("http://localhost:8080/api/advertisments", {
        method: "POST",
        headers: {
            "Content-Type": "application/json", // שימוש ב-JSON
        },
        body: JSON.stringify(adData),
    });
    return await res.json();
}