const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/empleados')
    .then(() => console.log('Base de datos conectada'))
    .catch(err => console.error(err));