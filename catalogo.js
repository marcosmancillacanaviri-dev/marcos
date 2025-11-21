// catalogo.js

const productos = [
    { id: 1, nombre: "monitor asus laucher", precio: 80.00, imagen: "img/monitor1.jpg" },
    { id: 2, nombre: "monitor asus tuf", precio: 900.00, imagen: "img/monitor2.jpg" },
    { id: 2, nombre: "monitor Acer", precio: 660.00, imagen: "img/monitor3.png" },
    { id: 2, nombre: "monitor asus2", precio: 799.00, imagen: "img/monitor4.jpg" },
    { id: 3, nombre: "monitor acer", precio: 800.50, imagen: "img/monitor5.png" }
];

function cargarProductos() {
    const contenedor = document.getElementById('productos');
    contenedor.innerHTML = '';  // limpiar para evitar duplicados

    productos.forEach(producto => {
        const div = document.createElement('div');
        div.className = 'producto';
        div.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}" />
            <h3>${producto.nombre}</h3>
            <p>Precio: $${producto.precio.toFixed(2)}</p>
            <button>Agregar al Carrito</button>
        `;

        const boton = div.querySelector('button');
        boton.addEventListener('click', () => {
            agregarAlCarrito(producto.id);
        });

        contenedor.appendChild(div);
    });
}

window.onload = cargarProductos;