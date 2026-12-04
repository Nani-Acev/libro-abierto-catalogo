const mergeSort = require("./mergeSort");

function normalizar(texto) {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim()
        .replace(/\s+/g, " ");
}

function topPrestados(libros, k) {
    const cantidad = Math.max(
        0,
        Math.min(Math.floor(Number(k) || 0), libros.length)
    );

    const ordenados = mergeSort(
        libros,
        (a, b) => b.prestamos - a.prestamos
    );

    return ordenados.slice(0, cantidad);
}

function topPrestadosSeleccion(libros, k) {
    const cantidad = Math.max(
        0,
        Math.min(Math.floor(Number(k) || 0), libros.length)
    );

    const usados = new Array(libros.length).fill(false);
    const resultados = [];

    let comparaciones = 0;

    for (let i = 0; i < cantidad; i++) {
        let mejor = -1;

        for (let j = 0; j < libros.length; j++) {
            if (usados[j]) continue;

            comparaciones++;

            if (
                mejor === -1 ||
                libros[j].prestamos > libros[mejor].prestamos
            ) {
                mejor = j;
            }
        }

        if (mejor !== -1) {
            usados[mejor] = true;
            resultados.push(libros[mejor]);
        }
    }

    return {
        libros: resultados,
        comparaciones
    };
}

function compararTitulo(a, b) {
    const tituloA = normalizar(
        typeof a === "string" ? a : a.titulo
    );

    const tituloB = normalizar(
        typeof b === "string" ? b : b.titulo
    );

    return tituloA.localeCompare(tituloB);
}

function ordenarPorTitulo(libros) {
    return mergeSort(libros, compararTitulo);
}

function primeraPosicionPrefijo(titulosOrdenados, prefijo) {
    const buscado = normalizar(prefijo);

    let inicio = 0;
    let fin = titulosOrdenados.length - 1;
    let primera = titulosOrdenados.length;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);

        if (compararTitulo(titulosOrdenados[medio], buscado) >= 0) {
            primera = medio;
            fin = medio - 1;
        } else {
            inicio = medio + 1;
        }
    }

    return primera;
}

function autocompletar(librosOrdenadosPorTitulo, prefijo, max = 10) {
    const buscado = normalizar(prefijo);

    const limite = Math.max(
        0,
        Math.floor(Number(max) || 0)
    );

    if (limite === 0) return [];

    const inicio = primeraPosicionPrefijo(
        librosOrdenadosPorTitulo,
        buscado
    );

    const resultados = [];

    for (
        let i = inicio;
        i < librosOrdenadosPorTitulo.length &&
        resultados.length < limite;
        i++
    ) {
        if (
            !normalizar(librosOrdenadosPorTitulo[i].titulo)
                .startsWith(buscado)
        ) {
            break;
        }

        resultados.push(librosOrdenadosPorTitulo[i]);
    }

    return resultados;
}

module.exports = {
    normalizar,
    topPrestados,
    topPrestadosSeleccion,
    ordenarPorTitulo,
    primeraPosicionPrefijo,
    autocompletar
};