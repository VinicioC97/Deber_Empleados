const {Schema, model}= require('mongoose');


const EmpleadosShema = new Schema(
    {
        nombre: {type: String, required: true},
        apellido: {type: String, required: true},
        profesión: {type: String, required: true},
        salario: { type: Number, required: true},
    },
    {
        timestamps: true,
        versionKey: false,
    }
);
module.exports = model('Empleado', EmpleadosShema);
