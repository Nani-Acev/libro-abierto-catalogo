# Libro Abierto – Catálogo v0.1

## ¿Qué es?

Libro Abierto es un catálogo bibliográfico desarrollado en JavaScript con Node.js. Permite generar registros de libros y consultar el catálogo mediante búsquedas lineales y binarias. Esta versión integra búsquedas por título, autor, palabra e ISBN, además de localizar todas las copias de un ISBN repetido en distintas sedes.

## Requisitos

- Node.js instalado.
- No requiere dependencias externas.

## Estructura

```text
src/
├── muestra.js
├── generador.js
├── explorar.js
├── busqueda.js
├── busquedaBinaria.js
├── compararBusquedas.js
├── mergeSort.js
├── laboratorioOrdenamientos.js
└── catalogo.js
bitacora.md
README.md
```

## Cómo ejecutar

Desde la carpeta raíz del proyecto:

```bash
node src/catalogo.js
```

Para explorar una muestra aleatoria:

```bash
node src/explorar.js
```

Para comparar el rendimiento de búsquedas:

```bash
node src/compararBusquedas.js
```

Para ejecutar las pruebas y mediciones de los algoritmos de ordenamiento:

```bash
node src/laboratorioOrdenamientos.js
```

## Consultas soportadas

- **Título:** coincidencia exacta, ignorando mayúsculas y espacios sobrantes. Usa búsqueda lineal.
- **Autor:** devuelve todos los libros del autor. Usa búsqueda lineal.
- **Palabra:** encuentra títulos que contienen una palabra. Usa búsqueda lineal.
- **ISBN:** localiza un libro mediante búsqueda binaria iterativa o recursiva. Requiere el catálogo ordenado por ISBN.
- **Copias de ISBN:** encuentra la primera posición con búsqueda binaria y recorre a la derecha para contar todas las copias consecutivas.

## Modelo de datos

Cada registro contiene `isbn`, `titulo`, `autor`, `anio`, `prestamos` y `sede`. El ISBN se maneja como cadena porque es un identificador.

## Copias repetidas

El generador acepta la opción `copiasRepetidas`. Por ejemplo:

```javascript
const catalogo = generarCatalogo(10000, { copiasRepetidas: 3 });
```

Se agregan tres registros adicionales que comparten el ISBN del primer libro, pero se asignan a sedes distintas.

## Complejidad

- Búsqueda lineal: O(n).
- Búsqueda binaria iterativa: O(log n).
- Búsqueda binaria recursiva: O(log n).
- Primera ocurrencia y recorrido de copias: O(log n + k), donde `k` es la cantidad de copias encontradas.
- Ordenamiento inicial: O(n log n), según el algoritmo de ordenamiento utilizado por el motor.
- Merge Sort: O(n log n) en mejor, promedio y peor caso; usa O(n) de memoria adicional y es estable.

## Versión

v0.1 – Buscador integrado y búsqueda de primera ocurrencia por ISBN.

## Laboratorio Top-K y autocompletar

Este laboratorio implementa dos métodos para encontrar los libros más prestados:

- Top-K utilizando Merge Sort.
- Top-K mediante selección parcial.

También incluye un sistema de autocompletar títulos que utiliza:

- Merge Sort para ordenar el catálogo por título.
- Búsqueda binaria para encontrar la primera posición del prefijo.
- startsWith para identificar las coincidencias.

### Ejecutar

```bash
node src/laboratorioTopK.js
```

### Pruebas

El laboratorio compara Top-10 y Top-5.000 sobre 10.000 libros.

También prueba cuatro situaciones de autocompletar: prefijo frecuente, título único, prefijo sin coincidencias y cadena vacía.
