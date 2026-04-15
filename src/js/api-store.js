const API_URL = 'https://fakestoreapi.com/products';

async function obtenerProductos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Error al conectar con la API');
        return await response.json();
    } catch (error) {
        console.error("Error obteniendo productos:", error);
        return [];
    }
}

function mostrarCatalogo(productos) {
    const contenedor = document.getElementById('catalogo');
    contenedor.innerHTML = productos.map(p => `
        <div class="col">
            <div class="card h-100 shadow-sm">
                <img src="${p.image}" class="card-img-top p-3" alt="${p.title}" style="height: 200px; object-fit: contain;">
                <div class="card-body d-flex flex-column">
                    <h6 class="card-title text-truncate">${p.title}</h6>
                    <p class="fw-bold text-primary">$${p.price}</p>
                    <button class="btn btn-outline-dark mt-auto" onclick="mostrarDetalles(${p.id})">Ver Detalles</button>
                </div>
            </div>
        </div>
    `).join('');
}

function mostrarOfertas(productos) {
    const contenedor = document.getElementById('ofertas');
    const indices = [0, 3, 6];
    const ofertas = productos.filter((_, index) => indices.includes(index));

    contenedor.innerHTML = ofertas.map(p => `
        <div class="col-md-4">
            <div class="card border-danger h-100 shadow">
                <span class="position-absolute top-0 start-0 badge bg-danger m-2">OFERTA</span>
                <img src="${p.image}" class="card-img-top p-3" alt="${p.title}" style="height: 150px; object-fit: contain;">
                <div class="card-body">
                    <h5 class="card-title text-truncate">${p.title}</h5>
                    <p class="text-danger fw-bold fs-4">$${p.price}</p>
                    <button class="btn btn-danger w-100" onclick="mostrarDetalles(${p.id})">¡Aprovechar!</button>
                </div>
            </div>
        </div>
    `).join('');
}

function mostrarCarrusel(productos) {
    const contenedor = document.getElementById('carrusel');
    const aleatorios = [...productos].sort(() => 0.5 - Math.random()).slice(0, 3);

    contenedor.innerHTML = `
        <div class="carousel-inner">
            ${aleatorios.map((p, i) => `
                <div class="carousel-item ${i === 0 ? 'active' : ''}">
                    <div class="d-flex align-items-center bg-white p-5" style="height: 400px;">
                        <img src="${p.image}" class="d-block mx-auto" style="max-height: 300px; width: auto;" alt="${p.title}">
                        <div class="ms-4">
                            <h3>${p.title}</h3>
                            <button class="btn btn-primary" onclick="mostrarDetalles(${p.id})">Ver más</button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
        <button class="carousel-control-prev" type="button" data-bs-target="#carrusel" data-bs-slide="prev">
            <span class="carousel-control-prev-icon bg-dark rounded-circle" aria-hidden="true"></span>
        </button>
        <button class="carousel-control-next" type="button" data-bs-target="#carrusel" data-bs-slide="next">
            <span class="carousel-control-next-icon bg-dark rounded-circle" aria-hidden="true"></span>
        </button>
    `;
}

async function mostrarDetalles(idProducto) {
    try {
        const res = await fetch(`${API_URL}/${idProducto}`);
        const p = await res.json();
        const contenedor = document.getElementById('contenidoModal');

        contenedor.innerHTML = `
            <div class="modal-header">
                <h5 class="modal-title">${p.title}</h5>
                <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div class="modal-body">
                <div class="row">
                    <div class="col-md-5 text-center">
                        <img src="${p.image}" class="img-fluid rounded" alt="${p.title}">
                    </div>
                    <div class="col-md-7">
                        <p class="badge bg-info text-dark">${p.category.toUpperCase()}</p>
                        <p>${p.description}</p>
                        <h3 class="text-primary">$${p.price}</h3>
                        <p class="text-muted small">Calificación: ${p.rating.rate}(${p.rating.count} reviews)</p>
                    </div>
                </div>
            </div>
        `;

        const myModal = new bootstrap.Modal(document.getElementById('modalDetalles'));
        myModal.show();
    } catch (error) {
        console.error("Error al cargar detalles:", error);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const productos = await obtenerProductos();
    
    if (productos.length > 0) {
        mostrarCarrusel(productos);
        mostrarOfertas(productos);
        mostrarCatalogo(productos);
    }
});