// Simulación de Base de Datos en memoria
let listadoPQRS = [
    { id: 1, tipo: "Petición", detalle: "Solicitud de información sobre cursos", estado: "Abierto" },
    { id: 2, tipo: "Queja", detalle: "Mal servicio en la plataforma virtual", estado: "En proceso" }
];

class PqrsModel {
    static obtenerTodos() {
        return listadoPQRS;
    }

    static obtenerPorId(id) {
        return listadoPQRS.find(p => p.id === parseInt(id));
    }

    static crear(nuevaPqrs) {
        const nuevoRegistro = {
            id: listadoPQRS.length > 0 ? listadoPQRS[listadoPQRS.length - 1].id + 1 : 1,
            ...nuevaPqrs,
            estado: "Abierto"
        };
        listadoPQRS.push(nuevoRegistro);
        return nuevoRegistro;
    }

    static actualizar(id, datosActualizados) {
        const index = listadoPQRS.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            listadoPQRS[index] = { ...listadoPQRS[index], ...datosActualizados };
            return listadoPQRS[index];
        }
        return null;
    }

    static eliminar(id) {
        const index = listadoPQRS.findIndex(p => p.id === parseInt(id));
        if (index !== -1) {
            const eliminado = listadoPQRS.splice(index, 1);
            return eliminado[0];
        }
        return null;
    }
}

export default PqrsModel;