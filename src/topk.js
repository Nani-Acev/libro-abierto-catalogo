const mergeSort = require("./mergeSort");

function normalizar(texto) {
    return String(texto)
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();
}

function topPrestados(libros, k) {
    const cantidad = Math.max(
        0,
        Math.min(Math.floor(k), libros.length)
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
        Math.min(Math.floor(k), libros.length)
    );

    const seleccionados = new Array(libros.length).fill(false);
    const resultados = [];

    let comparaciones = 0;

    for (let i = 0; i < cantidad; i++) {
        let mejorIndice = -1;

        for (let j = 0; j < libros.length; j++) {
            if (seleccionados[j]) {
                continue;
            }

            comparaciones++;

            if (
                mejorIndice === -1 ||
                libros[j].prestamos > libros[mejorIndice].prestamos
            ) {
                mejorIndice = j;
            }
        }

        if (mejorIndice !== -1) {
            seleccionados[mejorIndice] = true;
            resultados.push(libros[mejorIndice]);
        }
    }

    return {
        libros: resultados,
        comparaciones
    };
}

function primeraPosicionPrefijo(titulosOrdenados, prefijo) {
    const buscado = normalizar(prefijo);

    let inicio = 0;
    let fin = titulosOrdenados.length - 1;
    let primera = titulosOrdenados.length;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);

        const titulo = normalizar(
            typeof titulosOrdenados[medio] === "string"
                ? titulosOrdenados[medio]
                : titulosOrdenados[medio].titulo
        );

        if (titulo >= buscado) {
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

    const limite = Math.max(0, Math.floor(max));

    if (limite === 0) {
        return [];
    }

    const posicion = primeraPosicionPrefijo(
        librosOrdenadosPorTitulo,
        buscado
    );

    const resultados = [];

    for (
        let i = posicion;
        i < librosOrdenadosPorTitulo.length && resultados.length < limite;
        i++
    ) {
        const libro = librosOrdenadosPorTitulo[i];

        if (!normalizar(libro.titulo).startsWith(buscado)) {
            break;
        }

        resultados.push(libro);
    }

    return resultados;
}

function ordenarPorTitulo(libros) {
    return mergeSort(libros, (a, b) =>
        normalizar(a.titulo).localeCompare(normalizar(b.titulo))
    );
}

module.exports = {
    topPrestados,
    topPrestadosSeleccion,
    primeraPosicionPrefijo,
    autocompletar,
    ordenarPorTitulo,
    normalizar
};