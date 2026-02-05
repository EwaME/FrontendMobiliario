const BASE_URL = "http://localhost:5246/api/furniture";

export async function getFurniture() {
    const res = await fetch(BASE_URL);
    if (!res.ok) throw new Error("Error cargando mobiliario");
    return res.json();
    }

    export async function crearFurniture(payload) {
    const res = await fetch(BASE_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg);
    }

    return res.json();
    }

    export async function actualizarFurniture(id, payload) {
    const res = await fetch(`${BASE_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
    });

    if (!res.ok) {
        const msg = await res.text();
        throw new Error(msg);
    }

    return res.json();
}
