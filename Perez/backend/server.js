const express = require ('express');
const app = express();
const PORT = 3000;

app.get('/mensaje', (req, res)=>{res.json({mensaje : 'Hola desde el servidor'});});
app.get('/datos', (req, res) => {res.json({mensaje: 'Matias Kenneth Perez Toala / Desarrollo basado en plataformas'});
});
app.listen(PORT,()=>{console.log ('servidor ejecutandose en http://localhost: ${PORT}');});