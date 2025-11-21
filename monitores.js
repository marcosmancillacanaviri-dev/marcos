// Módulo de helados
const helados = [
    { id: 1, nombre: "Asus launches a 27-inch 144Hz curved gaming monitor with RGB lighting", precio: 5.00, descripcion: "Mejor monitor curvo buenos fps." },
    { id: 2, nombre: "ASUS TUF Gaming VG279Q1R - Monitor de 27", precio: 6.00, descripcion: "Bueno y de buen precio." },
    { id: 3, nombre: "Acer  ED242QR ", precio: 5.50, descripcion: "Equilibrio entre gamer y curvo." },
    { id: 4, nombre: "LG 24GL600F-B ", precio: 5.50, descripcion: "MOnitor durable de LG." },
    { id: 5, nombre: "32 G65B Odyssey G6 QHD 240Hz ", precio: 5.50, descripcion: "Monitor curvo de samsung" }
];

// Exportar para uso en otros scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = helados;
} else {
    window.helados = helados;
}