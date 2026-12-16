const ventas = require("./datos.js").ventas;
const analitica = require("./analitica.js");

function verificar(nombre, resultado1, resultado2) {
    if (resultado1 === resultado2) {
        console.log(nombre + ": OK");
    } else {
        console.log(nombre + ": DIFERENTE");
    }
}

verificar(
    "Total vendido",
    analitica.totalVendido(ventas),
    analitica.totalVendidoM(ventas)
);

verificar(
    "Unidades vendidas",
    analitica.unidadesVendidas(ventas),
    analitica.unidadesVendidasM(ventas)
);

verificar(
    "Ventas por ciudad",
    analitica.ventasPorCiudad(ventas, "Medellin"),
    analitica.ventasPorCiudadM(ventas, "Medellin")
);

console.log("Total por ciudad:");
console.table(analitica.totalPorCiudad(ventas));

console.log("Unidades por producto:");
console.table(analitica.unidadesPorProducto(ventas));

console.log("Top 3 productos:");
console.table(analitica.topProductosPorValor(ventas, 3));