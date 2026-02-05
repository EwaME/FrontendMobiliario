import { useEffect, useState } from "react"; 
import { crearFurniture, getFurniture, actualizarFurniture } from "../Servicios/api";
import FurnitureForm from "../Componentes/FurnitureForm"
import Toast from "../Componentes/Toast"
import Loading from "../Componentes/Loading";
import SearchBox from "../Componentes/SearchBox";
import FurnitureCard from "../Componentes/FurnitureCard";
import Modal from "../Componentes/Modal";
import EditFurnitureForm from "../Componentes/EditFurnitureForm";

function Inicio() { 

    const [furniture, setFurniture] = useState([]); 
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [filtro, setFiltro] = useState("");
    const [guardando, setGuardando] = useState(false);
    const [toast, setToast] = useState({type: "", text: ""})
    const [editOpen, setEditOpen] = useState(false);
    const [seleccionado, setSeleccionado] = useState(null);
    const [actualizando, setActualizando] = useState(false);
    const [pagina, setPagina] = useState(1);
    const porPagina = 4;

    const showToast = (type, text) =>{
        setToast({type, text});
        setTimeout(() => setToast({type: "", text: ""}), 3000);
    }

    const cargar = () => {
        setLoading(true);
        getFurniture()
        .then(setFurniture)
        .catch(() => showToast("error", "No se pudo cargar el listado de mobiliarios."))
        .finally(() => setLoading(false));
    };

    useEffect(() => {
        cargar();
    }, []);

    const guardarFurniture = async (payload) => {
        try {
        setGuardando(true);
        await crearFurniture(payload);

        showToast("success", "Mobiliario creado con exito");

        await cargar();

        return true;
        } catch (e) {
        showToast("error", e.message || "Error guardando Mobiliario");
        return false;
        } finally {
        setGuardando(false);
        }
    };

    const abrirEdicion = (furniture) => {
        setSeleccionado(furniture);
        setEditOpen(true);
    };

    const guardarCambios = async (payload) => {
        try {
        setActualizando(true);
        await actualizarFurniture(seleccionado.id, payload);
        showToast("success", "Mobiliario actualizado ✅");
        setEditOpen(false);
        setSeleccionado(null);
        cargar();
        return true;
        } catch (e) {
        showToast("error", e.message || "Error actualizando");
        return false;
        } finally {
        setActualizando(false);
        }
    };

    const filtrados = furniture.filter(f =>
    (
        f.codigo +
        " " +
        f.tipo +
        " " +
        f.descripcion +
        " " +
        f.categoria +
        " " +
        f.estado
    ).toLowerCase().includes(filtro.toLowerCase())
    );

    const totalPaginas = Math.ceil(filtrados.length / porPagina);
    const inicio = (pagina - 1) * porPagina;
    const visibles = filtrados.slice(inicio, inicio + porPagina);

    useEffect(() => {
    setPagina(1);
    }, [filtro]);

    // useEffect(() => {
    //     getFurniture()
    //     .then((data) => setFurniture(data))
    //     .catch(() => setError("No se pudieron cargar los mobiliarios."))
    //     .finally(() => setLoading(false));
    // }, []);

    if (loading) return <Loading />;
    if (error) return <p>{error}</p>;

    return (
    <div className="pagina">
        <h2 className="titulo">FURNITURE WAREHOUSE</h2>

        <Toast
        type={toast.type}
        text={toast.text}
        onClose={() => setToast({ type: "", text: "" })}
        />

        <FurnitureForm onGuardar={guardarFurniture} loading={guardando} />

        <SearchBox value={filtro} onChange={setFiltro} />

        {filtrados.length === 0 && (
        <p className="vacio">No hay resultados</p>
        )}

        {/* LISTADO */}
        <div className="furniture">
        {visibles.map((f) => (
            <FurnitureCard
            key={f.id}
            furniture={f}
            onEdit={abrirEdicion}
            />
        ))}
        </div>

        {/* PAGINACIÓN */}
        {totalPaginas > 1 && (
        <div className="paginacion">
            <button
            disabled={pagina === 1}
            onClick={() => setPagina(pagina - 1)}
            >
            ◀ Anterior
            </button>

            <span>
            Página {pagina} de {totalPaginas}
            </span>

            <button
            disabled={pagina === totalPaginas}
            onClick={() => setPagina(pagina + 1)}
            >
            Siguiente ▶
            </button>
        </div>
        )}

        {/* MODAL */}
        <Modal
        open={editOpen}
        title="Editar Mobiliario"
        onClose={() => setEditOpen(false)}
        >
        <EditFurnitureForm
            furniture={seleccionado}
            onGuardar={guardarCambios}
            loading={actualizando}
        />
        </Modal>
    </div>
    );

} 

export default Inicio;
