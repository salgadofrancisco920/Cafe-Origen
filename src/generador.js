const productos = [
    "Origen Huila 500 g",
    "Origen Nariño 250 g",
    "Prensa francesa",
    "Origen Sierra 500 g",
    "Molino manual"
];

const ciudades = [
    "Medellin",
    "Bogota",
    "Cali",
    "Pereira"
];

const precios = [
    42000,
    26000,
    95000,
    45000,
    120000
];

function generarVentas(n, semilla) {
    const ventas = [];

    function aleatorio() {
        if (semilla === undefined) {
            return Math.random();
        }

        semilla = (semilla * 16807) % 2147483647;
        return semilla / 2147483647;
    }

    for (let i = 0; i < n; i++) {
        const indice = Math.floor(aleatorio() * productos.length);

        ventas.push({
            id: i + 1,
            fecha: "2026-09-01",
            cliente: "CO" + (Math.floor(aleatorio() * n) + 1),
            producto: productos[indice],
            ciudad: ciudades[Math.floor(aleatorio() * ciudades.length)],
            cantidad: Math.floor(aleatorio() * 5) + 1,
            precio: precios[indice]
        });
    }

    return ventas;
}

module.exports = { generarVentas };