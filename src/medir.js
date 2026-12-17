const { generarVentas } = require("./generador");

const {
    totalVendido,
    ventaMayor,
    totalPorCiudad
} = require("./analitica");

function primeraVenta(ventas, contador) {
    contador.operaciones++;
    return ventas[0];
}

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);

    const contador1 = { operaciones: 0 };
    const contador2 = { operaciones: 0 };
    const contador3 = { operaciones: 0 };
    const contador4 = { operaciones: 0 };

    totalVendido(ventas, contador1);
    ventaMayor(ventas, contador2);
    totalPorCiudad(ventas, contador3);
    primeraVenta(ventas, contador4);

    resultados.push({
        n: n,
        totalVendido: contador1.operaciones,
        ventaMayor: contador2.operaciones,
        totalPorCiudad: contador3.operaciones,
        primeraVenta: contador4.operaciones
    });
}

console.table(resultados);

const { clientesRecurrentes } = require("./analitica");

const tamanosRecurrentes = [1000, 2000, 4000, 8000, 16000];

for (const n of tamanosRecurrentes) {
    const ventas = generarVentas(n);

    console.time("Ventas " + n);
    clientesRecurrentes(ventas);
    console.timeEnd("Ventas " + n);
}

const {
    totalCiudadCadena,
    totalCiudadDirecto
} = require("./analitica");

const ventasPrueba = generarVentas(10000);

const resultadoCadena = totalCiudadCadena(ventasPrueba, "Medellin");
const resultadoDirecto = totalCiudadDirecto(ventasPrueba, "Medellin");

console.log("Resultado cadena:", resultadoCadena);
console.log("Resultado directo:", resultadoDirecto);
console.log("Son iguales:", resultadoCadena === resultadoDirecto);
console.time("Cadena 10000");
totalCiudadCadena(ventasPrueba, "Medellin");
console.timeEnd("Cadena 10000");
console.time("Directo 10000");
totalCiudadDirecto(ventasPrueba, "Medellin");
console.timeEnd("Directo 10000");