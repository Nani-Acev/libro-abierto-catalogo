function bubbleSort(arreglo, comparar) {
    const copia = [...arreglo];

    for (let i = 0; i < copia.length - 1; i++) {
        let huboCambio = false;

        for (let j = 0; j < copia.length - 1 - i; j++) {
            if (comparar(copia[j], copia[j + 1]) > 0) {
                [copia[j], copia[j + 1]] = [
                    copia[j + 1],
                    copia[j]
                ];

                huboCambio = true;
            }
        }

        if (!huboCambio) break;
    }

    return copia;
}

function selectionSort(arreglo, comparar) {
    const copia = [...arreglo];

    for (let i = 0; i < copia.length - 1; i++) {
        let menor = i;

        for (let j = i + 1; j < copia.length; j++) {
            if (comparar(copia[j], copia[menor]) < 0) {
                menor = j;
            }
        }

        if (menor !== i) {
            [copia[i], copia[menor]] = [
                copia[menor],
                copia[i]
            ];
        }
    }

    return copia;
}

function insertionSort(arreglo, comparar) {
    const copia = [...arreglo];

    for (let i = 1; i < copia.length; i++) {
        const actual = copia[i];
        let j = i - 1;

        while (j >= 0 && comparar(copia[j], actual) > 0) {
            copia[j + 1] = copia[j];
            j--;
        }

        copia[j + 1] = actual;
    }

    return copia;
}

module.exports = {
    bubbleSort,
    selectionSort,
    insertionSort
};