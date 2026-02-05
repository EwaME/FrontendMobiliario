function Modal({ open, title, children, onClose }) {
    if (!open) return null;

    return (
        <div
        className="modal-backdrop"
        onClick={onClose}
        style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000
        }}
        >
        <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
            style={{
            background: "#fff",
            padding: 20,
            borderRadius: 6,
            minWidth: 320
            }}
        >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
            <h3>{title}</h3>
            <button onClick={onClose}>✕</button>
            </div>

            {children}
        </div>
        </div>
    );
}

export default Modal;
