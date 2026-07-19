/*Array de productos en formato json*/
const productos = [
    {
        id: 1,
        nombre: 'Camiseta titular 2026',
        precio: 67.000,
        imagen: "../img/titular2026.webp",
    },
    {
        id: 2,
        nombre: 'Camiseta suplente 2026',
        precio: 60.000,
        imagen: "../img/suplente2026.webp",
    },
    {
        id: 3,
        nombre: 'Camiseta titular 2022',
        precio: 65.000,
        imagen: "../img/titular2022.jfif",
    },
    {
        id: 4,
        nombre: 'Camiseta suplente 2022',
        precio: 60.000,
        imagen: "../img/suplente2022.jfif",
    },
    {
        id: 5,
        nombre: 'Camiseta titular 2018',
        precio: 58.000,
        imagen: "../img/titular2018.webp",
    },
    {
        id: 6,
        nombre: 'Camiseta suplente 2018',
        precio: 55.000,
        imagen: "../img/suplente2018.webp",
    },
    {
        id: 7,
        nombre: 'Camiseta titular 1986',
        precio: 70.000,
        imagen: "../img/titular1986.webp",
    },
    {
        id: 8,
        nombre: 'Camiseta suplente 1986',
        precio: 62.000,
        imagen: "../img/suplente1986.jfif",
    },
    {
        id: 9 ,
        nombre: 'Camiseta titular 2014',
        precio: 45.000,
        imagen: '../img/titular2014.jfif',
    },
    {
        id: 10,
        nombre: 'Camiseta suplente 2014', 
        precio: 40.000,
        imagen: "../img/suplente_2014.jpg",
    },
    {
        id: 11,
        nombre: 'Camiseta titular 2010', 
        precio: 40.000,
        imagen: "../img/titular2010.webp",
    },
    {
        id: 12,
        nombre: 'Camiseta suplente 2010', 
        precio: 37.000,
        imagen: "../img/suplente2010.webp",
    },
    {
        id: 13,
        nombre: 'Camiseta titular 2006', 
        precio: 40.000,
        imagen: "../img/titular2006.webp",
    },
    {
        id: 14,
        nombre: 'Camiseta suplente 2006', 
        precio: 35.000,
        imagen: "../img/suplente2006.webp",
    },
    {
        id: 15,
        nombre: 'Camiseta titular 1978', 
        precio: 50.000,
        imagen: "../img/titular1978.jfif",
    },
    {
        id: 16,
        nombre: 'Camiseta suplente 1978',
        precio: 47.000,
        imagen: "../img/suplente1978.png",
    }
];

/*Carga de productos*/
const cardsHTML = productos.map(({ id, nombre, precio, imagen }) => {
    return `
    <div class="producto">
        <img src="${imagen}" alt="${nombre}">
        <div class="descripcion">
            <h3>${nombre}</h3>
            <h4>$${precio.toFixed(3)}</h4>
            <a id="btn-agregar-${id}" class="carrito">
                <i class="fa-solid fa-bag-shopping"></i>Agregar
            </a>
        </div>
    </div>   
    `;
})


const contenedor = document.querySelector('.productocontainer');
contenedor.innerHTML = cardsHTML.join('');
adjuntarEventos();


/*Agrega el producto al carrito*/
function agregarAlCarrito(producto) {
    // Recuperar el carrito actual o empezar con uno vacío
    let carrito = JSON.parse(localStorage.getItem('carritoDeCompras')) || [];

    // Buscar si el producto ya existe en el carrito
    const indiceExistente = carrito.findIndex(item => item.id === producto.id);

    if (indiceExistente !== -1) {
        // El producto ya está: aumentar cantidad
        carrito[indiceExistente].cantidad++;
    } else {
        // El producto no está: agregarlo con cantidad 1
        carrito.push({
            id: producto.id,
            title: producto.nombre,   // guardamos en inglés para compatibilidad con la API
            price: producto.precio,
            image: producto.imagen,
            cantidad: 1
        });
    }

    // Guardar el carrito actualizado
    localStorage.setItem('carritoDeCompras', JSON.stringify(carrito));
    alert(`${producto.nombre} agregado al carrito!`);
}

/*Carga de productos al carrito*/
function adjuntarEventos() {
    productos.forEach(producto => {
        const boton = document.getElementById(`btn-agregar-${producto.id}`);
        if (boton) {
            boton.addEventListener('click', () => {
                agregarAlCarrito(producto);
            });
        }
    });
}