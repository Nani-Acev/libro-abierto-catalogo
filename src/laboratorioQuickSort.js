const generarCatalogo = require("./generador");
const mergeSort = require("./mergeSort");

const {
    ordenarConPivoteFijo,
    ordenarConPivoteAleatorio
} = require("./quickSort");

const CANTIDAD = 10000;

function compararPorAnio(a, b) {
    return a.anio - b.anio;
}

function estaOrdenado(arreglo, comparar) {
    for (let i = 1; i < arreglo.length; i++) {
        if (comparar(arreglo[i - 1], arreglo[i]) > 0) {
            return false;
        }
    }

    return true;
}

function mostrarMedicion(nombre, medicion) {
    console.log(`\n${nombre}`);
    console.log("Comparaciones:", medicion.comparaciones);
    console.log("Tiempo (ms):", medicion.tiempoMs.toFixed(3));

    console.log(
        "Orden correcto:",
        estaOrdenado(medicion.arreglo, compararPorAnio)
    );
}

const catalogoAleatorio = generarCatalogo(CANTIDAD);

const catalogoOrdenado = mergeSort(
    catalogoAleatorio,
    compararPorAnio
);

const catalogoInvertido = [...catalogoOrdenado].reverse();

console.log("========== LABORATORIO QUICK SORT ==========");
console.log("Cantidad de libros:", CANTIDAD);

mostrarMedicion(
    "Pivote fijo - datos aleatorios",
    ordenarConPivoteFijo(catalogoAleatorio, compararPorAnio)
);

mostrarMedicion(
    "Pivote fijo - datos ordenados",
    ordenarConPivoteFijo(catalogoOrdenado, compararPorAnio)
);

mostrarMedicion(
    "Pivote fijo - datos invertidos",
    ordenarConPivoteFijo(catalogoInvertido, compararPorAnio)
);

mostrarMedicion(
    "Pivote aleatorio - datos aleatorios",
    ordenarConPivoteAleatorio(catalogoAleatorio, compararPorAnio)
);

mostrarMedicion(
    "Pivote aleatorio - datos ordenados",
    ordenarConPivoteAleatorio(catalogoOrdenado, compararPorAnio)
);

mostrarMedicion(
    "Pivote aleatorio - datos invertidos",
    ordenarConPivoteAleatorio(catalogoInvertido, compararPorAnio)
);

const librosParaEstabilidad = [
    {
        titulo: "Libro A",
        anio: 2000,
        ordenEntrada: 1
    },
    {
        titulo: "Libro B",
        anio: 2000,
        ordenEntrada: 2
    },
    {
        titulo: "Libro C",
        anio: 1999,
        ordenEntrada: 3
    }
];

const compararPorAnioEstabilidad = (a, b) => a.anio - b.anio;

const fijoEstabilidad = ordenarConPivoteFijo(
    librosParaEstabilidad,
    compararPorAnioEstabilidad
).arreglo;

const aleatorioEstabilidad = ordenarConPivoteAleatorio(
    librosParaEstabilidad,
    compararPorAnioEstabilidad,
    () => 0
).arreglo;

function conservaOrdenRelativo(original, ordenado, clave) {
    const gruposOriginales = new Map();
    const gruposOrdenados = new Map();

    for (const elemento of original) {
        const valor = elemento[clave];

        if (!gruposOriginales.has(valor)) {
            gruposOriginales.set(valor, []);
        }

        gruposOriginales.get(valor).push(elemento.ordenEntrada);
    }

    for (const elemento of ordenado) {
        const valor = elemento[clave];

        if (!gruposOrdenados.has(valor)) {
            gruposOrdenados.set(valor, []);
        }

        gruposOrdenados.get(valor).push(elemento.ordenEntrada);
    }

    for (const [valor, entradas] of gruposOriginales) {
        if (
            entradas.join(",") !==
            gruposOrdenados.get(valor).join(",")
        ) {
            return false;
        }
    }

    return true;
}

console.log("\n========== PRUEBA DE ESTABILIDAD ==========");
console.table(librosParaEstabilidad);

console.log(
    "Pivote fijo conserva el orden de iguales:",
    conservaOrdenRelativo(
        librosParaEstabilidad,
        fijoEstabilidad,
        "anio"
    )
);

console.table(fijoEstabilidad);

console.log(
    "Pivote aleatorio conserva el orden de iguales:",
    conservaOrdenRelativo(
        librosParaEstabilidad,
        aleatorioEstabilidad,
        "anio"
    )
);

console.table(aleatorioEstabilidad);