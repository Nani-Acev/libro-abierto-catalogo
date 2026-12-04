const mergeSort = require("./mergeSort");

function ordenarPorIsbn(libros) {
    return mergeSort(
        libros,
        (a, b) => a.isbn.localeCompare(b.isbn)
    );
}

function buscarPorIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);

        comparaciones++;

        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);

        if (comparacion === 0) {
            return {
                libro: librosOrdenados[medio],
                posicion: medio,
                comparaciones
            };
        }

        if (comparacion < 0) {
            inicio = medio + 1;
        } else {
            fin = medio - 1;
        }
    }

    return {
        libro: null,
        posicion: -1,
        comparaciones
    };
}

function buscarPorIsbnRecursivo(
    librosOrdenados,
    isbn,
    inicio = 0,
    fin = librosOrdenados.length - 1,
    comparaciones = 0
) {
    if (inicio > fin) {
        return {
            libro: null,
            posicion: -1,
            comparaciones
        };
    }

    const medio = Math.floor((inicio + fin) / 2);

    comparaciones++;

    const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);

    if (comparacion === 0) {
        return {
            libro: librosOrdenados[medio],
            posicion: medio,
            comparaciones
        };
    }

    if (comparacion < 0) {
        return buscarPorIsbnRecursivo(
            librosOrdenados,
            isbn,
            medio + 1,
            fin,
            comparaciones
        );
    }

    return buscarPorIsbnRecursivo(
        librosOrdenados,
        isbn,
        inicio,
        medio - 1,
        comparaciones
    );
}

function primeraPosicionIsbn(librosOrdenados, isbn) {
    let inicio = 0;
    let fin = librosOrdenados.length - 1;
    let primera = -1;
    let comparaciones = 0;

    while (inicio <= fin) {
        const medio = Math.floor((inicio + fin) / 2);

        comparaciones++;

        const comparacion = librosOrdenados[medio].isbn.localeCompare(isbn);

        if (comparacion === 0) {
            primera = medio;
            fin = medio - 1;
        } else if (comparacion < 0) {
            inicio = medio + 1;
        } else {
            fin = medio - 1;
        }
    }

    return {
        posicion: primera,
        comparaciones
    };
}

function contarCopiasIsbn(librosOrdenados, isbn) {
    const busqueda = primeraPosicionIsbn(librosOrdenados, isbn);

    const copias = [];
    let comparacionesRecorrido = 0;

    if (busqueda.posicion !== -1) {
        for (
            let i = busqueda.posicion;
            i < librosOrdenados.length;
            i++
        ) {
            comparacionesRecorrido++;

            if (librosOrdenados[i].isbn !== isbn) {
                break;
            }

            copias.push(librosOrdenados[i]);
        }
    }

    return {
        primeraPosicion: busqueda.posicion,
        copias,
        cantidad: copias.length,
        comparacionesBinarias: busqueda.comparaciones,
        comparacionesRecorrido
    };
}

module.exports = {
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    primeraPosicionIsbn,
    contarCopiasIsbn
};