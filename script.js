const productos = [
    {
        nombre: 'VENGEANCE a7500',
        descripcion: 'PC Gamer 2024 con especificaciones avanzadas para gaming: GEFORCE RTX 5090, RYZEN 9 9900X3D, 64GB RGB DDR5,4TB NVMe SSD, WINDOWS 11 HOME',
        precio: 25000.99,
        imagen: 'img1.jpg'
    },
    {
        nombre: 'Personal gaming pc gamer pc desktop',
        descripcion: 'personal gaming pc gamer i9 rtx 3090 gaming pc desktop computer cpu core i9 computadoras pc',
        precio: 17000.80,
        imagen: 'img2.jpg'
    },
    {
        nombre: 'PC Gamer "BULLDOG PRO" AMD Ryzen 5 Pro RGB 16GB Ram 512GB Ssd',
        descripcion: 'Oferta de Computadora / PC Gamer 2022 excelente para correr Fortnite, Valorant, League Of Legends, GTA V entre otros títulos del momento. Totalmente garantizada y con envío gratis!',
        precio: 8999.99,
        imagen: 'img3.jpg'
    },
    {
        nombre: 'Computadora Escolar',
        descripcion: 'Cpu Computadora Escolar rapida Intel 8gb Ram 960gb Ssd ECONOMICA.',
        precio: 7390.00,
        imagen: 'img4.jpg'
    }
];

const catalogo = document.getElementById('catalogo');
function crearTarjetaProducto(producto) {
    const card = document.createElement('div');
    card.className = 'producto-card';
    const imagen = document.createElement('img');
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    const titulo = document.createElement('h2');
    titulo.textContent = producto.nombre;
    const descripcion = document.createElement('p');
    descripcion.textContent = producto.descripcion;
    const precio = document.createElement('span');
    precio.className = 'precio';
    precio.textContent = `$${producto.precio.toFixed(2)}`;
    const boton = document.createElement('button');
    boton.className = 'btn-comprar';
    boton.textContent = 'Comprar';
    card.appendChild(imagen);
    card.appendChild(titulo);
    card.appendChild(descripcion);
    card.appendChild(precio);

    card.appendChild(boton);
    return card;
}

function renderizarCatalogo() {
    productos.forEach(producto => {
        const tarjeta = crearTarjetaProducto(producto);
        catalogo.appendChild(tarjeta);
    });
}

window.onload = renderizarCatalogo;