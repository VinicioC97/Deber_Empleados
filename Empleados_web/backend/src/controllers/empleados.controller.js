const empleadosModel = require('../models/empleados.model');
const empleadosController = {};

// 1. Obtener todos los empleados
empleadosController.getEmpleados = async (req, res) => {
    try {
        const empleados = await empleadosModel.find();
        res.status(200).json({
            codigo: 200,
            mensaje: "Lista de empleados obtenida con éxito",
            data: empleados
        });
    } catch (error) {
        res.status(500).json({
            codigo: 500,
            mensaje: "Error al obtener la lista de empleados",
            data: error.message
        });
    }
};

// 2. Crear un nuevo empleado
empleadosController.createEmpleado = async (req, res) => {
    try {
        const nuevoEmpleado = new empleadosModel(req.body);
        await nuevoEmpleado.save();
        res.status(201).json({
            codigo: 201,
            mensaje: "Empleado creado con éxito",
            data: nuevoEmpleado
        });
    } catch (error) {
        res.status(400).json({
            codigo: 400,
            mensaje: "Error al crear el empleado",
            data: error.message
        });
    }
};

// 3. Obtener un empleado por ID
empleadosController.getEmpleado = async (req, res) => {
    try {
        const empleado = await empleadosModel.findById(req.params.id);
        if (!empleado) {
            return res.status(404).json({
                codigo: 404,
                mensaje: "Empleado no encontrado",
                data: null
            });
        }
        res.status(200).json({
            codigo: 200,
            mensaje: "Empleado obtenido con éxito",
            data: empleado
        });
    } catch (error) {
        res.status(500).json({
            codigo: 500,
            mensaje: "Error al buscar el empleado",
            data: error.message
        });
    }
};

// 4. Actualizar un empleado por ID
empleadosController.updateEmpleado = async (req, res) => {
    try {
        const empleadoActualizado = await empleadosModel.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Retorna el documento ya actualizado
        );
        if (!empleadoActualizado) {
            return res.status(404).json({
                codigo: 404,
                mensaje: "Empleado no encontrado para actualizar",
                data: null
            });
        }
        res.status(200).json({
            codigo: 200,
            mensaje: "Empleado actualizado con éxito",
            data: empleadoActualizado
        });
    } catch (error) {
        res.status(400).json({
            codigo: 400,
            mensaje: "Error al actualizar el empleado",
            data: error.message
        });
    }
};

// 5. Eliminar un empleado por ID
empleadosController.deleteEmpleado = async (req, res) => {
    try {
        const empleadoEliminado = await empleadosModel.findByIdAndDelete(req.params.id);
        if (!empleadoEliminado) {
            return res.status(404).json({
                codigo: 404,
                mensaje: "Empleado no encontrado para eliminar",
                data: null
            });
        }
        res.status(200).json({
            codigo: 200,
            mensaje: "Empleado eliminado con éxito",
            data: empleadoEliminado
        });
    } catch (error) {
        res.status(500).json({
            codigo: 500,
            mensaje: "Error al eliminar el empleado",
            data: error.message
        });
    }
};

module.exports = empleadosController;