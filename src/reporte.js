const { generarVentas } = require("./generador.js");
const analitica = require("./analitica.js");
const { catalogo, comboRegaloMap } = require("./catalogo.js");

const cantidad = Number(process.argv[2]);

const ventas = cantidad > 0
    ? generarVentas(cantidad, 42)
    : require("./datos.js").ventas;

console.time("Tiempo total v1.0");

function formatoPesos(valor) {
    return "$" + valor.toLocaleString("es-CO");
}

console.log("================================");
console.log("     CAFE ORIGEN - V1.0");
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

console.log("\n5. CLIENTES RECURRENTES");
console.log(analitica.clientesRecurrentesSet(ventas));

console.log("\n6. PRODUCTO ESTRELLA POR CIUDAD");

for (const [ciudad, producto] of analitica.productoEstrellaPorCiudad(ventas)) {
    console.log(`${ciudad}: ${producto}`);
}

console.log("\n7. COMBO DE REGALO SUGERIDO");
console.log(comboRegaloMap(catalogo, 87000));

console.log("\n8. CLIENTE PARA CUPON");
console.log(analitica.primerClienteUnico(ventas));

console.log("\n9. MEJOR SEMANA DE SEPTIEMBRE");

const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

const semana = analitica.mejorSemana(ventasDiarias, 7);

console.log(`Dia de inicio: ${semana.diaInicio}`);
console.log(`Total: ${formatoPesos(semana.total * 1000)}`);
console.log("\nFIN DEL REPORTE");
console.timeEnd("Tiempo total v1.0");