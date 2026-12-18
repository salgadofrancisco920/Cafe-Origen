const catalogo = [
    { producto: "Origen Nariño 250 g", precio: 26000 },
    { producto: "Origen Huila 500 g", precio: 42000 },
    { producto: "Origen Sierra 500 g", precio: 45000 },
    { producto: "Filtros de papel x100", precio: 18000 },
    { producto: "Taza de cerámica", precio: 35000 },
    { producto: "Origen Huila 1 kg", precio: 79000 },
    { producto: "Prensa francesa", precio: 95000 },
    { producto: "Molino manual", precio: 120000 }
];

function comboRegalo(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            if (catalogo[i].precio + catalogo[j].precio === valor) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;

        if (vistos.has(complemento)) {
            return [vistos.get(complemento), producto];
        }

        vistos.set(producto.precio, producto);
    }

    return null;
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a - b);
    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejorSuma = 0;
    let mejorPar = null;

    while (izquierda < derecha) {
        const suma = ordenados[izquierda] + ordenados[derecha];

        if (suma > presupuesto) {
            derecha--;
        } else {
            if (mejorPar === null || suma > mejorSuma) {
                mejorSuma = suma;
                mejorPar = [ordenados[izquierda], ordenados[derecha]];
            }

            izquierda++;
        }
    }

    return mejorPar;
}

if (require.main === module) {
    for (const valor of [87000, 61000, 1000]) {
        console.log("Valor:", valor);
        console.log("Original:", comboRegalo(catalogo, valor));
        console.log("Map:", comboRegaloMap(catalogo, valor));
    }

    const precios = catalogo.map(p => p.precio);

for (const presupuesto of [100000, 140000, 40000]) {
    console.log("Presupuesto:", presupuesto);
    console.log("Mejor par:", parMasCercano(precios, presupuesto));
}
}

module.exports = { catalogo, comboRegalo, comboRegaloMap, parMasCercano };