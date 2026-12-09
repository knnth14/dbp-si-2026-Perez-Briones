const express = require('express');
const app = express();
const PORT = 3000;
app.get('/nombre', (req, res) => {
    res.json({
        mensaje: 'Hola soy Juleidy Mayte Briones Delgado y estoy en la asignatura de desarrollo basado en plataforma'
    });
});
app.get('/mensaje', (req, res) => {
    res.json({
        mensaje: 'Hola desde el servidor'
    });
}); app.listen(PORT, () => {
    console.log(`Servidor ejecutandose en http://localhost:${PORT}`);
});
