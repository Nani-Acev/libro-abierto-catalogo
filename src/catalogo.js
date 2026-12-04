const generarCatalogo = require("./generador");
const mergeSort = require("./mergeSort");
const {
    buscarPorTitulo,
    buscarPorAutor,
    buscarPorPalabra
} = require("./busqueda");
const {
    ordenarPorIsbn,
    buscarPorIsbn,
    buscarPorIsbnRecursivo,
    contarCopiasIsbn
} = require("./busquedaBinaria");
const {
    normalizar,
    topPrestados,
    ordenarPorTitulo,
    autocompletar
} = require("./topk");
const {
    ordenarConPivoteFijo,
    ordenarConPivoteAleatorio
} = require("./quickSort");

const CANTIDAD_LIBROS = 10000;
const COPIAS_REPETIDAS = 3;

const catalogo = generarCatalogo(CANTIDAD_LIBROS, {
    copiasRepetidas: COPIAS_REPETIDAS
});

const catalogoPorIsbn = ordenarPorIsbn(catalogo);
const catalogoPorTitulo = ordenarPorTitulo(catalogo);
const catalogoPorAnio = mergeSort(catalogo, (a, b) => a.anio - b.anio);

function mostrarResultados(nombre, algoritmo, resultado, comparaciones = null, limite = 5) {
    console.log(`\nCONSULTA: ${nombre}`);
    console.log(`Algoritmo: ${algoritmo}`);

    if (comparaciones !== null) {
        console.log(`Comparaciones: ${comparaciones}`);
    }

    if (Array.isArray(resultado)) {
        console.log(`Coincidencias: ${resultado.length}`);
        console.table(resultado.slice(0, limite));

        if (resultado.length > limite) {
            console.log(`Se muestran ${limite} de ${resultado.length} resultados.`);
        }
    } else if (resultado) {
        console.table([resultado]);
    } else {
        console.log("No se encontraron resultados.");
    }
}

function estaOrdenado(arreglo, comparar) {
    for (let i = 1; i < arreglo.length; i++) {
        if (comparar(arreglo[i - 1], arreglo[i]) > 0) return false;
    }

    return true;
}

console.log("LIBRO ABIERTO v1.0");
console.log(`Registros generados: ${catalogo.length}`);
console.log(`Copias adicionales del ISBN de prueba: ${COPIAS_REPETIDAS}`);

const ejemploTitulo = catalogo[10].titulo;
const porTitulo = buscarPorTitulo(catalogo, ejemploTitulo);

mostrarResultados(
    `Título exacto: "${ejemploTitulo}"`,
    "Búsqueda lineal",
    porTitulo.libro,
    porTitulo.comparaciones
);

const ejemploAutor = catalogo[20].autor;
const porAutor = buscarPorAutor(catalogo, ejemploAutor);

mostrarResultados(
    `Autor: "${ejemploAutor}"`,
    "Búsqueda lineal completa",
    porAutor.libros,
    porAutor.comparaciones
);

const palabra = catalogo[30].titulo.split(" ")[1];
const porPalabra = buscarPorPalabra(catalogo, palabra);

mostrarResultados(
    `Palabra en título: "${palabra}"`,
    "Búsqueda lineal por subcadena",
    porPalabra.libros,
    porPalabra.comparaciones
);

const isbnRepetido = catalogo[0].isbn;
const binaria = buscarPorIsbn(catalogoPorIsbn, isbnRepetido);

mostrarResultados(
    `ISBN: ${isbnRepetido}`,
    "Búsqueda binaria iterativa",
    binaria.libro,
    binaria.comparaciones
);

const recursiva = buscarPorIsbnRecursivo(catalogoPorIsbn, isbnRepetido);

mostrarResultados(
    `ISBN: ${isbnRepetido}`,
    "Búsqueda binaria recursiva",
    recursiva.libro,
    recursiva.comparaciones
);

const conteo = contarCopiasIsbn(catalogoPorIsbn, isbnRepetido);

console.log("\nCONSULTA: Todas las copias del ISBN repetido");
console.log("Algoritmo: Búsqueda binaria de primera ocurrencia + recorrido a la derecha");
console.log("Primera posición:", conteo.primeraPosicion);
console.log("Copias encontradas:", conteo.cantidad);
console.log("Comparaciones binarias:", conteo.comparacionesBinarias);
console.log("Comparaciones del recorrido:", conteo.comparacionesRecorrido);

console.table(conteo.copias.map(libro => ({
    isbn: libro.isbn,
    titulo: libro.titulo,
    sede: libro.sede
})));

const isbnInexistente = "9799999999999";
const noEncontrado = buscarPorIsbn(catalogoPorIsbn, isbnInexistente);

mostrarResultados(
    `ISBN inexistente: ${isbnInexistente}`,
    "Búsqueda binaria iterativa",
    noEncontrado.libro,
    noEncontrado.comparaciones
);

const ranking = topPrestados(catalogo, 10);

console.log("\nTOP 10 LIBROS MÁS PRESTADOS");

console.table(ranking.map((libro, indice) => ({
    posicion: indice + 1,
    titulo: libro.titulo,
    autor: libro.autor,
    prestamos: libro.prestamos
})));

console.log("\nAUTOCOMPLETAR");

const sugerenciasFrecuentes = autocompletar(catalogoPorTitulo, "la", 5);

mostrarResultados(
    'Prefijo frecuente: "la"',
    "Búsqueda binaria de límite inferior + startsWith",
    sugerenciasFrecuentes
);

const frecuenciasTitulos = new Map();

for (const libro of catalogo) {
    const clave = normalizar(libro.titulo);
    frecuenciasTitulos.set(clave, (frecuenciasTitulos.get(clave) || 0) + 1);
}

let tituloUnico = null;

for (const libro of catalogo) {
    if (frecuenciasTitulos.get(normalizar(libro.titulo)) === 1) {
        tituloUnico = libro;
        break;
    }
}

if (tituloUnico) {
    const sugerenciaUnica = autocompletar(
        catalogoPorTitulo,
        tituloUnico.titulo,
        5
    );

    mostrarResultados(
        `Prefijo de título único: "${tituloUnico.titulo}"`,
        "Búsqueda binaria + startsWith",
        sugerenciaUnica
    );
} else {
    console.log("No se encontró un título único en esta generación.");
}

const sinCoincidencias = autocompletar(
    catalogoPorTitulo,
    "zzzzzzzz",
    5
);

mostrarResultados(
    'Prefijo sin coincidencias: "zzzzzzzz"',
    "Búsqueda binaria + startsWith",
    sinCoincidencias
);

const prefijoVacio = autocompletar(catalogoPorTitulo, "", 5);

mostrarResultados(
    "Prefijo vacío",
    "Búsqueda binaria + startsWith",
    prefijoVacio
);

console.log("\nORDENAMIENTO POR AÑO");
console.log(
    "Merge Sort - orden correcto:",
    estaOrdenado(catalogoPorAnio, (a, b) => a.anio - b.anio)
);

console.table(catalogoPorAnio.slice(0, 10).map(libro => ({
    anio: libro.anio,
    titulo: libro.titulo,
    autor: libro.autor
})));

const compararAnio = (a, b) => a.anio - b.anio;

const quickFijo = ordenarConPivoteFijo(catalogo, compararAnio);
const quickAleatorio = ordenarConPivoteAleatorio(catalogo, compararAnio);

console.log("\nCOMPARACIÓN QUICK SORT POR AÑO");

console.table([
    {
        algoritmo: "Quick Sort - pivote fijo",
        comparaciones: quickFijo.comparaciones,
        tiempoMs: quickFijo.tiempoMs.toFixed(3),
        ordenCorrecto: estaOrdenado(quickFijo.arreglo, compararAnio)
    },
    {
        algoritmo: "Quick Sort - pivote aleatorio",
        comparaciones: quickAleatorio.comparaciones,
        tiempoMs: quickAleatorio.tiempoMs.toFixed(3),
        ordenCorrecto: estaOrdenado(quickAleatorio.arreglo, compararAnio)
    }
]);

console.log("\n FIN DE LA DEMOSTRACIÓN v1.0 ");
