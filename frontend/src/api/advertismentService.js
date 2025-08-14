export async function fetchAd(areaNumber) {
    const res = await fetch(`/api/advertisments/show/${areaNumber}`);
    return await res.text();
}

export async function publishAd(ad) {
    const res = await fetch("/api/advertisments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(ad),
    });
    return await res.json();
}