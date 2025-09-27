document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("productos");

  fetch("backend/productos.php")
    .then(res => res.json())
    .then(data => {
      console.log("Productos recibidos:", data);

      if (data.error) {
        contenedor.innerHTML = `<p class="error">${data.error}</p>`;
        return;
      }

      contenedor.innerHTML = data.map(prod => `
        <div class="card">
          <img src="${prod.imagen}" alt="${prod.nombre}">
          <h3>${prod.nombre}</h3>
          <p>${prod.descripcion}</p>
          <span class="precio">S/ ${prod.precio}</span>
          <button class="btn-agregar" data-id="${prod.id}">Agregar al carrito</button>
        </div>
      `).join("");
    })
    .catch(err => {
      console.error("Error cargando productos:", err);
      contenedor.innerHTML = `<p class="error">No se pudieron cargar los productos.</p>`;
    });
});
