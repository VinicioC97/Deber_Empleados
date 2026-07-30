const express = require('express');
const morgan = require('morgan');
const app = express();
require('./database');
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended: false}));
app.use('/api/empleados', require('./routes/empleados.routes'));
app.set('port', process.env.PORT || 4000);
app.listen(app.get('port'), () => {
    console.log(`aplicación en puerto ${app.get('port')}`);
});
module.exports = app;