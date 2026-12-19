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
if (ventas[i].cantidad > 0 && ventas[j].cantidad > 0 && ventas[i].cliente === ventas[j].cliente) {
                if (!recurrentes.includes(ventas[i].cliente)) {
                    recurrentes.push(ventas[i].cliente);
                }
            }
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const v of ventas) {
        if (!(v.cantidad > 0)) continue;
        if (vistos.has(v.cliente)) {
            recurrentes.add(v.cliente);
        }
        vistos.add(v.cliente);
    }

    return [...recurrentes];
}

function contarPorCliente(ventas) {
    const conteo = new Map();

    for (const v of ventas) {
        if (!(v.cantidad > 0)) continue;
        conteo.set(v.cliente, (conteo.get(v.cliente) || 0) + 1);
    }

    return conteo;
}

function clientesRecurrentesMap(ventas) {
    const recurrentes = [];

    for (const [cliente, cantidad] of contarPorCliente(ventas)) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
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

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();
    const resultado = new Map();

    for (const v of ventas) {
        if (!(v.cantidad > 0)) continue;
        const ciudad = v.ciudad.trim().toLowerCase();
        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        const productos = ciudades.get(ciudad);

        productos.set(v.producto,
            (productos.get(v.producto) || 0) + 1);
    }

    for (const [ciudad, productos] of ciudades) {
        let estrella = null;
        let mayor = 0;

        for (const [producto, cantidad] of productos) {
            if (cantidad > mayor) {
                mayor = cantidad;
                estrella = producto;
            }
        }

        resultado.set(ciudad, estrella);
    }

    return resultado;
}

function primerClienteUnico(ventas) {
    const conteo = contarPorCliente(ventas);

    for (const v of ventas) {
            if (v.cantidad > 0 && conteo.get(v.cliente) === 1) {
            return v.cliente;
        }
    }

    return null;
}

function mejorSemanaBruta(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let mejorTotal = -Infinity;
    let diaInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total += dias[j];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = i + 1;
        }
    }

    return { total: mejorTotal, diaInicio };
}

function mejorSemana(dias, k) {
    if (k > dias.length || k <= 0) {
        return null;
    }

    let total = 0;

    for (let i = 0; i < k; i++) {
        total += dias[i];
    }

    let mejorTotal = total;
    let diaInicio = 1;

    for (let i = k; i < dias.length; i++) {
        total = total + dias[i] - dias[i - k];

        if (total > mejorTotal) {
            mejorTotal = total;
            diaInicio = i - k + 2;
        }
    }

    return { total: mejorTotal, diaInicio };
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

const original = clientesRecurrentes(ventas).sort();
const versionSet = clientesRecurrentesSet(ventas).sort();
const versionMap = clientesRecurrentesMap(ventas).sort();

console.log("Original:", original);
console.log("Set:", versionSet);
console.log("Map:", versionMap);

console.log("Original y Set:", JSON.stringify(original) === JSON.stringify(versionSet));
console.log("Original y Map:", JSON.stringify(original) === JSON.stringify(versionMap));

const { generarVentas } = require("./generador.js");
const ventas5000 = generarVentas(5000);

const original5000 = clientesRecurrentes(ventas5000).sort();
const set5000 = clientesRecurrentesSet(ventas5000).sort();
const map5000 = clientesRecurrentesMap(ventas5000).sort();

console.log("Set con 5000:",
    JSON.stringify(original5000) === JSON.stringify(set5000));

console.log("Map con 5000:",
    JSON.stringify(original5000) === JSON.stringify(map5000));

    for (const cantidad of [1000, 10000, 100000]) {
    const datos = generarVentas(cantidad);

    console.log("Ventas:", cantidad);

    console.time("Original");
    clientesRecurrentes(datos);
    console.timeEnd("Original");

    console.time("Set");
    clientesRecurrentesSet(datos);
    console.timeEnd("Set");

    console.time("Map");
    clientesRecurrentesMap(datos);
    console.timeEnd("Map");
}

console.log("Producto estrella por ciudad:",
    productoEstrellaPorCiudad(ventas));

console.log("Primer cliente unico:",
    primerClienteUnico(ventas));

    console.log("Productos sin ventas:",
    productoEstrellaPorCiudad([]));

console.log("Cliente sin ventas:",
    primerClienteUnico([]));

console.log("Prueba de empate:",
    productoEstrellaPorCiudad([
        { ciudad: "Cali", producto: "Cafe", cantidad: 1 },
        { ciudad: "Cali", producto: "Taza", cantidad: 1 }
    ]));

    const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700, 300, 290, 450,
    480, 530, 610, 680, 350, 330, 420, 470, 560, 640,
    710, 380, 360, 440, 500, 590, 650, 720, 400, 370
];

const semanaBruta = mejorSemanaBruta(ventasDiarias, 7);
const semanaOptimizada = mejorSemana(ventasDiarias, 7);

console.log("Semana fuerza bruta:", semanaBruta);
console.log("Semana optimizada:", semanaOptimizada);

console.log("Resultados iguales:",
    JSON.stringify(semanaBruta) === JSON.stringify(semanaOptimizada));

    const diasGenerados = [];

for (let i = 0; i < 100000; i++) {
    diasGenerados.push(Math.floor(Math.random() * 1000));
}

console.time("Semana bruta");
const bruta100000 = mejorSemanaBruta(diasGenerados, 7);
console.timeEnd("Semana bruta");

console.time("Semana optimizada");
const optimizada100000 = mejorSemana(diasGenerados, 7);
console.timeEnd("Semana optimizada");

console.log("Comparacion con 100000 dias:",
    JSON.stringify(bruta100000) === JSON.stringify(optimizada100000));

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
    totalCiudadDirecto,
    clientesRecurrentesSet,
    contarPorCliente,
    clientesRecurrentesMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana
};