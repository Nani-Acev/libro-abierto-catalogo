const { mezclar, mergeSort } = require("./mergeSort");

function mergeSortContado(arreglo, comparar) {
    let comparaciones = 0;
    const compararContado = (a, b) => {
        comparaciones++;
        return comparar(a, b);
    };

    return {
        resultado: mergeSort(arreglo, compararContado),
        comparaciones
    };
}

function burbuja(arreglo, comparar) {
    const resultado = arreglo.slice();
    for (let fin = resultado.length - 1; fin > 0; fin--) {
        let huboIntercambio = false;
        for (let i = 0; i < fin; i++) {
            if (comparar(resultado[i], resultado[i + 1]) > 0) {
                [resultado[i], resultado[i + 1]] = [resultado[i + 1], resultado[i]];
                huboIntercambio = true;
            }
        }
        if (!huboIntercambio) break;
    }
    return resultado;
}

function seleccion(arreglo, comparar) {
    const resultado = arreglo.slice();
    for (let i = 0; i < resultado.length - 1; i++) {
        let minimo = i;
        for (let j = i + 1; j < resultado.length; j++) {
            if (comparar(resultado[j], resultado[minimo]) < 0) minimo = j;
        }
        if (minimo !== i) {
            [resultado[i], resultado[minimo]] = [resultado[minimo], resultado[i]];
        }
    }
    return resultado;
}

function insercion(arreglo, comparar) {
    const resultado = arreglo.slice();
    for (let i = 1; i < resultado.length; i++) {
        const actual = resultado[i];
        let j = i - 1;
        while (j >= 0 && comparar(resultado[j], actual) > 0) {
            resultado[j + 1] = resultado[j];
            j--;
        }
        resultado[j + 1] = actual;
    }
    return resultado;
}

function crearLibros(cantidad, semilla = 42) {
    let estado = semilla >>> 0;
    return Array.from({ length: cantidad }, (_, id) => {
        estado = (1664525 * estado + 1013904223) >>> 0;
        return { id, anio: 1900 + (estado % 127) };
    });
}

function medir(fn, datos, comparar) {
    const inicio = process.hrtime.bigint();
    const ordenados = fn(datos, comparar);
    const milisegundos = Number(process.hrtime.bigint() - inicio) / 1e6;
    return { milisegundos, correcto: ordenados.every((libro, i) =>
        i === 0 || comparar(ordenados[i - 1], libro) <= 0) };
}

if (require.main === module) {
    const compararAnio = (a, b) => a.anio - b.anio;
    const anios = [2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002];
    const ejemploIzquierda = [1924, 1967, 2006];
    const ejemploDerecha = [1999, 2004, 2007];

    console.log("Mezcla independiente:", mezclar(ejemploIzquierda, ejemploDerecha, (a, b) => a - b));
    console.log("Merge Sort de años:", mergeSort(anios, (a, b) => a - b));

    const estabilidad = [
        { anio: 2000, orden: "A" }, { anio: 1999, orden: "B" },
        { anio: 2000, orden: "C" }, { anio: 1999, orden: "D" },
        { anio: 2000, orden: "E" }
    ];
    const estable = mergeSort(estabilidad, compararAnio);
    console.log("Prueba de estabilidad:", estable.map(libro => `${libro.anio}${libro.orden}`).join(", "));

    const mediciones = [];
    for (const n of [1000, 10000, 100000]) {
        const datos = crearLibros(n);
        const medicion = mergeSortContado(datos, compararAnio);
        const referencia = n * Math.log2(n);
        mediciones.push({
            libros: n,
            comparaciones: medicion.comparaciones,
            nLog2n: Math.floor(referencia),
            debajoDeLaReferencia: medicion.comparaciones < referencia
        });
    }
    console.log("Comparaciones y referencia n·log₂(n):");
    console.table(mediciones);

    const datos4000 = crearLibros(4000, 2026);
    const algoritmos = [
        ["Merge Sort", mergeSort], ["Burbuja", burbuja],
        ["Selección", seleccion], ["Inserción", insercion]
    ];
    console.log("Tiempos para 4.000 libros (ms):");
    console.table(algoritmos.map(([algoritmo, fn]) => ({
        algoritmo,
        ...medir(fn, datos4000, compararAnio)
    })));
}

module.exports = { mergeSortContado, burbuja, seleccion, insercion, crearLibros };
