const ventas = require("./datos.js").ventas;

function valorVenta(v) {
    return v.cantidad * v.precio;
}

function totalVendido(ventas, contador = { operaciones: 0 }) {
    let total = 0;
    for (const v of ventas) {
        contador.operaciones++;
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

function ventaMayor(ventas, contador = { operaciones: 0 }) {
    let mayor = null;
    for (const v of ventas) {
        contador.operaciones++;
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

function totalVendidoM(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .map(v => valorVenta(v))
        .reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
    return ventas
        .filter(v => v.cantidad > 0)
        .map(v => v.cantidad)
        .reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    return ventas
        .filter(v => v.cantidad > 0)
        .filter(v => v.ciudad.trim().toLowerCase() === ciudad.trim().toLowerCase())
        .map(v => valorVenta(v))
        .reduce((total, valor) => total + valor, 0);
}

function totalPorCiudad(ventas, contador = { operaciones: 0 }) {
    const ciudades = {};

    for (const v of ventas) {
        contador.operaciones++;
        if (v.cantidad > 0) {
            const ciudad = v.ciudad.trim().toLowerCase();

            if (ciudades[ciudad] === undefined) {
                ciudades[ciudad] = 0;
            }

            ciudades[ciudad] = ciudades[ciudad] + valorVenta(v);
        }
    }

    return ciudades;
}

function unidadesPorProducto(ventas) {
    const productos = {};

    for (const v of ventas) {
        if (v.cantidad > 0) {
            if (productos[v.producto] === undefined) {
                productos[v.producto] = 0;
            }

            productos[v.producto] = productos[v.producto] + v.cantidad;
        }
    }

    return productos;
}

function topProductosPorValor(ventas, k) {
    const productos = {};

    for (const v of ventas) {
        if (v.cantidad > 0) {
            if (productos[v.producto] === undefined) {
                productos[v.producto] = 0;
            }

            productos[v.producto] = productos[v.producto] + valorVenta(v);
        }
    }

    const lista = Object.entries(productos);

    return [...lista]
        .sort((a, b) => b[1] - a[1])
        .slice(0, k);
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(v => v.fecha === fecha);
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {
            if (ventas[i].cliente === ventas[j].cliente) {
                if (!recurrentes.includes(ventas[i].cliente)) {
                    recurrentes.push(ventas[i].cliente);
                }
            }
        }
    }

    return recurrentes;
}

function totalCiudadCadena(ventas, ciudad) {
    return ventas
        .map(v => ({
            ...v,
            ciudad: v.ciudad.trim().toLowerCase()
        }))
        .filter(v => v.ciudad === ciudad.trim().toLowerCase() && v.cantidad > 0)
        .map(v => valorVenta(v))
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadDirecto(ventas, ciudad) {
    let total = 0;
    const ciudadBuscada = ciudad.trim().toLowerCase();

    for (const v of ventas) {
        if (v.ciudad.trim().toLowerCase() === ciudadBuscada && v.cantidad > 0) {
            total += valorVenta(v);
        }
    }

    return total;
}


if (require.main === module) {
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
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadDirecto
};