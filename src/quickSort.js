function particion(arreglo, inicio, fin, comparar) {
    const pivote = arreglo[fin];
    let indiceMenor = inicio - 1;

    for (let j = inicio; j < fin; j++) {
        if (comparar(arreglo[j], pivote) <= 0) {
            indiceMenor++;
            [arreglo[indiceMenor], arreglo[j]] = [arreglo[j], arreglo[indiceMenor]];
        }
    }

    const posicionPivote = indiceMenor + 1;
    [arreglo[posicionPivote], arreglo[fin]] = [arreglo[fin], arreglo[posicionPivote]];

    return posicionPivote;
}

function ordenarConPivoteFijo(arreglo, comparar) {
    const copia = [...arreglo];
    let comparaciones = 0;

    const compararContando = (a, b) => {
        comparaciones++;
        return comparar(a, b);
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const pivote = particion(copia, inicio, fin, compararContando);

            if (pivote - inicio < fin - pivote) {
                ordenar(inicio, pivote - 1);
                inicio = pivote + 1;
            } else {
                ordenar(pivote + 1, fin);
                fin = pivote - 1;
            }
        }
    }

    const inicioTiempo = process.hrtime.bigint();
    ordenar(0, copia.length - 1);
    const finTiempo = process.hrtime.bigint();

    return {
        arreglo: copia,
        comparaciones,
        tiempoMs: Number(finTiempo - inicioTiempo) / 1e6
    };
}

function quickSort(arreglo, comparar) {
    return ordenarConPivoteFijo(arreglo, comparar).arreglo;
}

function particionAleatoria(arreglo, inicio, fin, comparar, obtenerAleatorio) {
    const indiceAleatorio = inicio + Math.floor(
        obtenerAleatorio() * (fin - inicio + 1)
    );

    [arreglo[indiceAleatorio], arreglo[fin]] =
        [arreglo[fin], arreglo[indiceAleatorio]];

    return particion(arreglo, inicio, fin, comparar);
}

function ordenarConPivoteAleatorio(arreglo, comparar, obtenerAleatorio = Math.random) {
    const copia = [...arreglo];
    let comparaciones = 0;

    const compararContando = (a, b) => {
        comparaciones++;
        return comparar(a, b);
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const pivote = particionAleatoria(
                copia,
                inicio,
                fin,
                compararContando,
                obtenerAleatorio
            );

            if (pivote - inicio < fin - pivote) {
                ordenar(inicio, pivote - 1);
                inicio = pivote + 1;
            } else {
                ordenar(pivote + 1, fin);
                fin = pivote - 1;
            }
        }
    }

    const inicioTiempo = process.hrtime.bigint();
    ordenar(0, copia.length - 1);
    const finTiempo = process.hrtime.bigint();

    return {
        arreglo: copia,
        comparaciones,
        tiempoMs: Number(finTiempo - inicioTiempo) / 1e6
    };
}

function quickSortAleatorio(arreglo, comparar, obtenerAleatorio = Math.random) {
    return ordenarConPivoteAleatorio(
        arreglo,
        comparar,
        obtenerAleatorio
    ).arreglo;
}

module.exports = {
    particion,
    quickSort,
    quickSortAleatorio,
    ordenarConPivoteFijo,
    ordenarConPivoteAleatorio
};