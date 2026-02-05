import { useEffect, useState } from "react";

function EditFurnitureForm({ furniture, onGuardar, loading }) {
    const [codigo, setCodigo] = useState("");
    const [tipo, setTipo] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [categoria, setCategoria] = useState("");
    const [estado, setEstado] = useState("");
    const [msg, setMsg] = useState("");

    useEffect(() => {
        if (furniture) {
        setCodigo(furniture.codigo || "");
        setTipo(furniture.tipo || "");
        setDescripcion(furniture.descripcion || "");
        setCategoria(furniture.categoria || "");
        setEstado(furniture.estado || "");
        }
    }, [furniture]);

    const submit = async (e) => {
        e.preventDefault();
        setMsg("");

        // Validación frontend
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

        const ok = await onGuardar({
        codigo: codigo.trim(),
        tipo: tipo.trim(),
        descripcion: descripcion.trim(),
        categoria: categoria.trim(),
        estado: estado.trim(),
        });

        if (!ok) setMsg("No se pudo actualizar el mobiliario.");
    };

    return (
        <form onSubmit={submit}>
        <input
            placeholder="Código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            disabled={loading}
        />

        <input
            placeholder="Tipo"
            value={tipo}
            onChange={(e) => setTipo(e.target.value)}
            disabled={loading}
        />

        <input
            placeholder="Descripción"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            disabled={loading}
        />

        <input
            placeholder="Categoría"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            disabled={loading}
        />

        <input
            placeholder="Estado"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
            disabled={loading}
        />

        <button type="submit" disabled={loading}>
            {loading ? "Actualizando..." : "Guardar cambios"}
        </button>

        {msg && <p>{msg}</p>}
        </form>
    );
}

export default EditFurnitureForm;
