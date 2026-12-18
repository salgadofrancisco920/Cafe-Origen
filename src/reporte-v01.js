const { generarVentas } = require("./generador.js");
const cantidad = Number(process.argv[2]);

const ventas = cantidad > 0
    ? generarVentas(cantidad, 42)
    : require("./datos.js").ventas;
const analitica = require("./analitica-v01.js");
console.time("Tiempo total v0.1");

function formatoPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

console.log("================================");
console.log("     CAFE ORIGEN - V0.1");
console.log("================================");

console.log("\n1. RESUMEN GENERAL");

console.log(`Total vendido: ${formatoPesos(analitica.totalVendido(ventas))}`);
console.log(`Unidades vendidas: ${analitica.unidadesVendidas(ventas)}`);
console.log(`Ticket promedio: ${formatoPesos(analitica.ticketPromedio(ventas))}`);

const mayor = analitica.ventaMayor(ventas);

if (mayor !== null) {
    console.log(`Venta mayor: ${mayor.producto}`);
    console.log(`Valor: ${formatoPesos(analitica.valorVenta(mayor))}`);
}

console.log("\n2. VENTAS POR CIUDAD");

const ciudades = analitica.totalPorCiudad(ventas);

for (const ciudad in ciudades) {
    console.log(`${ciudad}: ${formatoPesos(ciudades[ciudad])}`);
}

console.log("\n3. UNIDADES POR PRODUCTO");

console.table(analitica.unidadesPorProducto(ventas));

console.log("\n4. TOP 3 PRODUCTOS POR VALOR");

const ranking = analitica.topProductosPorValor(ventas, 3);

for (const producto of ranking) {
    console.log(`${producto[0]}: ${formatoPesos(producto[1])}`);
}

function reporteDia(fecha) {
    const ventasDia = analitica.ventasDelDia(ventas, fecha);

    console.log(`\nREPORTE DEL DIA: ${fecha}`);

    if (ventasDia.length === 0) {
        console.log("No hay ventas para esta fecha.");
    }

    console.log(`Total: ${formatoPesos(analitica.totalVendido(ventasDia))}`);
    console.log(`Unidades: ${analitica.unidadesVendidas(ventasDia)}`);
    console.log(`Promedio: ${formatoPesos(analitica.ticketPromedio(ventasDia))}`);
}

reporteDia("2026-09-01");
reporteDia("2026-09-30");

console.log("\nFIN DEL REPORTE");
console.timeEnd("Tiempo total v0.1");