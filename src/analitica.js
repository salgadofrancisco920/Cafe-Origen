const ventas = require("./datos.js").ventas;

function valorVenta(v) {
    return v.cantidad * v.precio;
}

function totalVendido(ventas) {
    let total = 0;
    for (const v of ventas) {
        if (v.cantidad > 0) {
            total += valorVenta(v);
        }
    }
    return total;
}   

function unidadesVendidas(ventas) {
    let total = 0;
    for (const v of ventas) {
        if (v.cantidad > 0) {
            total += v.cantidad;
        }
    }
    return total;
}   

function ventaMayor(ventas) {
    let mayor = null;
    for (const v of ventas) {
        if (v.cantidad > 0) {
            if (mayor === null || valorVenta(v) > valorVenta(mayor)) {
                mayor = v;
            }
        }
    }
    return mayor;
}   

function ticketPromedio(ventas) {
    let total = 0;
    let contador = 0;
    for (const v of ventas) {
        if (v.cantidad > 0) {
            total += valorVenta(v);
            contador++;
        }
    }
    if (contador === 0) {
        return 0;
    }
    return Math.round(total / contador);
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    const ciudadBuscada = ciudad.trim().toLowerCase();
    for (const v of ventas) {
        if (v.cantidad > 0 && v.ciudad.trim().toLowerCase() === ciudadBuscada) {
            total += valorVenta(v);
        }
    }
    return total;
}

console.log("Total vendido:", totalVendido(ventas));
console.log("Unidades vendidas:", unidadesVendidas(ventas));
console.log("Venta mayor:", ventaMayor(ventas));
console.log("Ticket promedio:", ticketPromedio(ventas));
console.log("Ventas en Medellin:", ventasPorCiudad(ventas, "Medellin"));


console.log("Pruebas con arreglo vacio");
console.log(totalVendido([]));
console.log(unidadesVendidas([]));
console.log(ventaMayor([]));
console.log(ticketPromedio([]));
console.log(ventasPorCiudad([], "Medellin"));


const unaVenta = [ventas[0]];

console.log("Prueba con una venta");
console.log(totalVendido(unaVenta));
console.log(unidadesVendidas(unaVenta));
console.log(ventaMayor(unaVenta));
console.log(ticketPromedio(unaVenta));
console.log(ventasPorCiudad(unaVenta, ventas[0].ciudad));

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
};