const express = require('express');
const app = express();
const PORT = 3000;
// Permite recibir datos en formato JSON
app.use(express.json());
// Publica los archivos de la carpeta public
app.use(express.static('public'));

// "Base de datos" temporal
let productos = [
  { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computación' },
  { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];
let siguienteId = 4;

// Valida que el precio sea un número y no sea negativo
function precioValido(precio) {
  if (precio === '' || precio === null || typeof precio === 'boolean') return false;
  const n = Number(precio);
  return !isNaN(n) && isFinite(n) && n >= 0;
}

// Listar todos los productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

// 3. Búsqueda: GET /buscar?nombre=mouse
app.get('/buscar', (req, res) => {
  const nombre = (req.query.nombre || '').toLowerCase();
  const resultado = productos.filter(p =>
    p.nombre.toLowerCase().includes(nombre)
  );
  res.json(resultado);
});

// Obtener un producto por su id
app.get('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(producto);
});

// Crear un producto nuevo
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({
      error: 'Nombre y precio son obligatorios'
    });
  }
  // 2. Validación del precio
  if (!precioValido(precio)) {
    return res.status(400).json({
      error: 'El precio debe ser un número no negativo'
    });
  }
  const nuevo = {
    id: siguienteId++,
    nombre,
    precio: Number(precio),
    categoria: categoria || 'Sin categoría' // 1. Nuevo campo
  };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// Actualizar un producto
app.put('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  const { nombre, precio, categoria } = req.body;
  // 2. Validación del precio
  if (precio !== undefined && !precioValido(precio)) {
    return res.status(400).json({
      error: 'El precio debe ser un número no negativo'
    });
  }
  if (nombre !== undefined) producto.nombre = nombre;
  if (precio !== undefined) producto.precio = Number(precio);
  if (categoria !== undefined) producto.categoria = categoria; // 1. Nuevo campo
  res.json(producto);
});

// Eliminar un producto
app.delete('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  const existe = productos.some(p => p.id === id);
  if (!existe) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: 'Producto eliminado' });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});