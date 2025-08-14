export async function fetchPackages() {
    const res = await fetch("/api/packages");
    return await res.json();
}