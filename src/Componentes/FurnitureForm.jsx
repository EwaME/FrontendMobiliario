import { useState } from "react";

function FurnitureForm({ onGuardar, loading }) {
    const [codigo, setCodigo] = useState("");
    const [tipo, setTipo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [categoria, setCategoria] = useState("");
    const [estado, setEstado] = useState("");
    const [msg, setMsg] = useState("");

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");

        if (
        !codigo.trim() ||
        !tipo.trim() ||
        !descripcion.trim() ||
        !categoria.trim() ||
        !estado.trim()
        ) {
        setMsg("Todos los campos son obligatorios.");
        return;
        }

        if (codigo.trim().length < 3) {
        setMsg("El código debe tener al menos 3 caracteres.");
        return;
        }

        const ok = await onGuardar({
        codigo: codigo.trim(),
        tipo: tipo.trim(),
        descripcion: descripcion.trim(),
        categoria: categoria.trim(),
        estado: estado.trim(),
        });

        if (ok) {
        setCodigo("");
        setTipo("");
        setDescripcion("");
        setCategoria("");
        setEstado("");
        }
    };

    return (
        <form onSubmit={submit} style={{ marginBottom: 16 }}>
        <h3>Nuevo Mobiliario</h3>

        <input
            type="text"
            placeholder="Código (ej: MB-001)"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            disabled={loading}
        />

        <input
            type="text"
            placeholder="Tipo (Escritorio, Silla...)"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            disabled={loading}
        />

        <input
            type="text"
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            disabled={loading}
        />

        <input
            type="text"
            placeholder="Categoría (Oficina, Hogar...)"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            disabled={loading}
        />

        <input
            type="text"
            placeholder="Estado (Nuevo, Decente...)"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            disabled={loading}
        />

        <button type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar"}
        </button>

        {msg && <p>{msg}</p>}
        </form>
    );
}

export default FurnitureForm;
