function FurnitureCard({ furniture, onEdit }) {
    return (
        <div
        style={{
            border: "1px solid #ccc",
            padding: 12,
            marginBottom: 10,
            borderRadius: 6,
        }}
        >
        <h3>
            {furniture.tipo} — {furniture.codigo}
        </h3>

        <p>
            <strong>Descripción:</strong> {furniture.descripcion}
        </p>

        <p>
            <strong>Categoría:</strong> {furniture.categoria}
        </p>

        <p>
            <strong>Estado:</strong> {furniture.estado}
        </p>

        <button onClick={() => onEdit(furniture)}>Editar</button>
        </div>
    );
}

export default FurnitureCard;
