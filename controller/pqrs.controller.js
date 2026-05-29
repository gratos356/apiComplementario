import PqrsModel from'../models/pqrs.model.js';

const getPQRS = (req, res) => {
    try {
        const datos = PqrsModel.obtenerTodos();
        res.status(200).json({ mensaje: "PQRS obtenidas con éxito", data: datos });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error: error.message });
    }
};

const getPQRSById = (req, res) => {
    try {
        const { id } = req.params;
        const pqrs = PqrsModel.obtenerPorId(id);
        if (!pqrs) {
            return res.status(404).json({ mensaje: `PQRS con id ${id} no encontrada` });
        }
        res.status(200).json({ mensaje: "PQRS encontrada", data: pqrs });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error: error.message });
    }
};

const createPQRS = (req, res) => {
    try {
        const { tipo, detalle } = req.body;
        if (!tipo || !detalle) {
            return res.status(400).json({ mensaje: "Faltan campos obligatorios (tipo, detalle)" });
        }
        const nueva = PqrsModel.crear({ tipo, detalle });
        res.status(201).json({ mensaje: "PQRS creada exitosamente", data: nueva });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error: error.message });
    }
};

const updatePQRS = (req, res) => {
    try {
        const { id } = req.params;
        const actualizada = PqrsModel.actualizar(id, req.body);
        if (!actualizada) {
            return res.status(404).json({ mensaje: "No se pudo actualizar, id no encontrado" });
        }
        res.status(200).json({ mensaje: "PQRS actualizada con éxito", data: actualizada });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error: error.message });
    }
};

const deletePQRS = (req, res) => {
    try {
        const { id } = req.params;
        const eliminada = PqrsModel.eliminar(id);
        if (!eliminada) {
            return res.status(404).json({ mensaje: "No se pudo eliminar, id no encontrado" });
        }
        res.status(200).json({ mensaje: "PQRS eliminada correctamente", data: eliminada });
    } catch (error) {
        res.status(500).json({ mensaje: "Error en el servidor", error: error.message });
    }
};

export default {
    getPQRS,
    getPQRSById,
    createPQRS,
    updatePQRS,
    deletePQRS
};