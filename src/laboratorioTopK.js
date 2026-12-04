const generarCatalogo = require("./generador");

const {
    topPrestados,
    topPrestadosSeleccion,
    ordenarPorTitulo,
    autocompletar
} = require("./topk");

const CANTIDAD = 10000;

function medir(nombre, funcion) {
    const inicio = process.hrtime.bigint();

    const resultado = funcion();

    const fin = process.hrtime.bigint();

    return {
        nombre,
        resultado,
        tiempoMs: Number(fin - inicio) / 1e6
    };
}

function mostrarComparacion(k, catalogo) {
    const completo = medir(
        "Merge Sort",
        () => topPrestados(catalogo, k)
    );

    const seleccion = medir(
        "Selección parcial",
        () => topPrestadosSeleccion(catalogo, k)
    );

    console.log(`\n========== TOP ${k} ==========`);

    console.log("Ordenamiento completo:");
    console.log("Tiempo:", completo.tiempoMs.toFixed(3), "ms");
    console.table(completo.resultado.slice(0, 5));

    console.log("Selección parcial:");
    console.log("Tiempo:", seleccion.tiempoMs.toFixed(3), "ms");
    console.log("Comparaciones:", seleccion.resultado.comparaciones);
    console.table(seleccion.resultado.libros.slice(0, 5));

    console.log(
        "Ambos resultados tienen la misma cantidad:",
        completo.resultado.length === seleccion.resultado.libros.length
    );
}

function mostrarAutocompletar(titulo, librosOrdenados, prefijo, max) {
    const resultados = autocompletar(
        librosOrdenados,
        prefijo,
        max
    );

    console.log(`\nAUTOCOMPLETAR: "${prefijo}"`);
    console.log("Caso:", titulo);
    console.log("Resultados encontrados:", resultados.length);
    console.table(
        resultados.map(libro => ({
            titulo: libro.titulo,
            autor: libro.autor,
            prestamos: libro.prestamos
        }))
    );
}

console.log("LABORATORIO TOP-K Y AUTOCOMPLETAR");

const catalogo = generarCatalogo(CANTIDAD);

console.log("Libros generados:", catalogo.length);

mostrarComparacion(10, catalogo);
mostrarComparacion(5000, catalogo);

const catalogoOrdenadoPorTitulo = ordenarPorTitulo(catalogo);

console.log("\nPRUEBAS DE AUTOCOMPLETAR ");

mostrarAutocompletar(
    "Prefijo frecuente",
    catalogoOrdenadoPorTitulo,
    "la",
    10
);

const frecuencias = new Map();

for (const libro of catalogo) {
    frecuencias.set(
        libro.titulo,
        (frecuencias.get(libro.titulo) || 0) + 1
    );
}

const tituloUnico = [...frecuencias.entries()]
    .find(([titulo, cantidad]) => cantidad === 1)?.[0];

if (tituloUnico) {
    mostrarAutocompletar(
        "Un solo resultado",
        catalogoOrdenadoPorTitulo,
        tituloUnico,
        10
    );
} else {
    console.log("No se generó un título único para esta prueba.");
}

mostrarAutocompletar(
    "Sin resultados",
    catalogoOrdenadoPorTitulo,
    "zzzzzzzz",
    10
);

mostrarAutocompletar(
    "Cadena vacía",
    catalogoOrdenadoPorTitulo,
    "",
    10
);

console.log("\nFIN DEL LABORATORIO");
