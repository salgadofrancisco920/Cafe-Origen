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