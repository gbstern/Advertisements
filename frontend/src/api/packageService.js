export async function fetchPackages() {
    const res = await fetch("http://localhost:8080/api/packages");
    return await res.json();
}