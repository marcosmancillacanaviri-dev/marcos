// carritoservice1.js

// Productos disponibles - Deben coincidir con los del catálogo
const productos = [
    { id: 1, nombre: "monitor asus", precio: 5.00, imagen: "img/monitor1.jpg" },
    { id: 2, nombre: "monitor asus2", precio: 6.00, imagen: "img/monitor2.jpg" },
    { id: 3, nombre: "monitor acer", precio: 5.50, imagen: "img/monitor3.png" }
];

// Obtener carrito desde localStorage o crear uno vacío
let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

// Guardar carrito en localStorage
function guardarCarrito() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Agregar producto al carrito (expuesto globalmente)
window.agregarAlCarrito = function(idProducto) {
    const producto = productos.find(p => p.id === idProducto);
    if (!producto) {
        alert("Producto no encontrado");
        return;
    }

    const itemExistente = carrito.find(item => item.id === idProducto);
    if (itemExistente) {
        itemExistente.cantidad++;
    } else {
        carrito.push({ ...producto, cantidad: 1 });
    }
    guardarCarrito();
    alert(`Producto "${producto.nombre}" agregado al carrito.`);
    actualizarVistaCarrito();
}

// Remover producto del carrito (expuesto globalmente)
window.removerDelCarrito = function(idProducto) {
    carrito = carrito.filter(item => item.id !== idProducto);
    guardarCarrito();
    actualizarVistaCarrito();
}

// Calcular total del carrito
function calcularTotal() {
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

// Actualizar la vista del carrito en carrito.html
function actualizarVistaCarrito() {
    const contenedor = document.getElementById('carrito-items');
    if(!contenedor) return;  // Si no estamos en carrito.html no hace nada

    contenedor.innerHTML = '';

    if (carrito.length === 0) {
        contenedor.innerHTML = '<p>El carrito está vacío.</p>';
        document.getElementById('total-price').textContent = '0.00';
        return;
    }

    carrito.forEach(item => {
        const div = document.createElement('div');
        div.className = 'item-carrito';
        div.innerHTML = `
            <p>${item.nombre} - Cantidad: ${item.cantidad} - Precio unitario: $${item.precio.toFixed(2)} - Total: $${(item.precio * item.cantidad).toFixed(2)}</p>
            <button onclick="removerDelCarrito(${item.id})">Remover</button>
        `;
        contenedor.appendChild(div);
    });

    document.getElementById('total-price').textContent = calcularTotal().toFixed(2);
}

// Actualizar vista al cargar la página carrito.html
window.onload = function() {
    actualizarVistaCarrito();
};