const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');

// GET: obtiene y muestra los productos
async function cargarProductos() {
  const respuesta = await fetch('/productos');
  const productos = await respuesta.json();
  lista.innerHTML = '';
  productos.forEach(p => {
    const li = document.createElement('li');

    const texto = document.createElement('span');
    texto.textContent = `${p.id} - ${p.nombre} (${p.categoria}): $${p.precio}`;

    // 4. Botón Eliminar que invoca DELETE
    const boton = document.createElement('button');
    boton.textContent = 'Eliminar';
    boton.className = 'eliminar';
    boton.addEventListener('click', async () => {
      await fetch(`/productos/${p.id}`, { method: 'DELETE' });
      cargarProductos();
    });

    li.appendChild(texto);
    li.appendChild(boton);
    lista.appendChild(li);
  });
}

// POST: envía el formulario a la API
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  const respuesta = await fetch('/productos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: document.getElementById('nombre').value,
      precio: document.getElementById('precio').value,
      categoria: document.getElementById('categoria').value
    })
  });
  if (!respuesta.ok) {
    const error = await respuesta.json();
    alert(error.error);
    return;
  }
  formulario.reset();
  cargarProductos();
});

cargarProductos();