function particion(arreglo, inicio, fin, comparar) {
    const pivote = arreglo[fin];
    let indiceMenor = inicio - 1;

    for (let j = inicio; j < fin; j++) {
        if (comparar(arreglo[j], pivote) <= 0) {
            indiceMenor++;

            [arreglo[indiceMenor], arreglo[j]] = [
                arreglo[j],
                arreglo[indiceMenor]
            ];
        }
    }

    const posicionPivote = indiceMenor + 1;

    [arreglo[posicionPivote], arreglo[fin]] = [
        arreglo[fin],
        arreglo[posicionPivote]
    ];

    return posicionPivote;
}

function ordenarConPivoteFijo(arreglo, comparar) {
    const inicioTiempo = process.hrtime.bigint();
    const copia = [...arreglo];

    let comparaciones = 0;

    const compararContando = (a, b) => {
        comparaciones++;
        return comparar(a, b);
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const pivote = particion(
                copia,
                inicio,
                fin,
                compararContando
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

    ordenar(0, copia.length - 1);

    const finTiempo = process.hrtime.bigint();

    return {
        arreglo: copia,
        comparaciones,
        tiempoMs: Number(finTiempo - inicioTiempo) / 1e6
    };
}

function ordenarConPivoteAleatorio(
    arreglo,
    comparar,
    obtenerAleatorio = Math.random
) {
    const inicioTiempo = process.hrtime.bigint();
    const copia = [...arreglo];

    let comparaciones = 0;

    const compararContando = (a, b) => {
        comparaciones++;
        return comparar(a, b);
    };

    function ordenar(inicio, fin) {
        while (inicio < fin) {
            const indicePivote = inicio + Math.floor(
                obtenerAleatorio() * (fin - inicio + 1)
            );

            const pivote = copia[indicePivote];

            let menor = inicio;
            let actual = inicio;
            let mayor = fin;

            while (actual <= mayor) {
                const resultado = compararContando(
                    copia[actual],
                    pivote
                );

                if (resultado < 0) {
                    [copia[menor], copia[actual]] = [
                        copia[actual],
                        copia[menor]
                    ];

                    menor++;
                    actual++;
                } else if (resultado > 0) {
                    [copia[actual], copia[mayor]] = [
                        copia[mayor],
                        copia[actual]
                    ];

                    mayor--;
                } else {
                    actual++;
                }
            }

            if (menor - inicio < fin - mayor) {
                ordenar(inicio, menor - 1);
                inicio = mayor + 1;
            } else {
                ordenar(mayor + 1, fin);
                fin = menor - 1;
            }
        }
    }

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

function quickSortAleatorio(
    arreglo,
    comparar,
    obtenerAleatorio = Math.random
) {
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