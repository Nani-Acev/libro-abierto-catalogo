# Bitácora - Proyecto Libro Abierto
## Mini reto 1
## 1. Descripción del proyecto

El proyecto Libro Abierto consiste en desarrollar un catálogo
de libros utilizando JavaScript y Node.js.

El objetivo es construir una muestra inicial de libros y un
generador automático que permita crear catálogos grandes
para probar diferentes algoritmos de búsqueda.

## 2. Modelo de datos

Cada libro se representa mediante un objeto de JavaScript
con las siguientes propiedades:

- isbn
- titulo
- autor
- anio
- prestamos

Ejemplo:

{
    isbn: "9789584295125",
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    anio: 1967,
    prestamos: 412
}

## 3. Justificación del ISBN como texto

El ISBN se representa como String porque es un código
identificador y no un valor numérico para realizar cálculos.

Al utilizar texto podemos conservar los ceros iniciales
y mantener correctamente los 13 caracteres del código.

## 4. Generador de libros

Se creó la función generarCatalogo(n), que permite generar
una cantidad determinada de libros.

Los datos se generan utilizando:

- Math.random() para obtener valores aleatorios.
- Math.floor() para obtener números enteros.
- padStart() para completar los códigos ISBN.
- Set para evitar ISBN repetidos.
- Arreglos de palabras y nombres para construir títulos
  y autores.

Los años se generan entre 1900 y 2026.

Los préstamos se generan entre 0 y 500.

## 5. Verificación de ISBN únicos

Se realizó una prueba utilizando:

generarCatalogo(10000);

Para comprobar la unicidad se utilizó un Set que almacena
los ISBN generados.

Después se comparó el tamaño del Set con la cantidad
de libros del catálogo.

Si ambos valores son iguales, significa que no existen
ISBN repetidos.

El resultado esperado es:

- Libros generados: 10000.
- ISBN únicos: 10000.
- ISBN repetidos: 0.

## 6. Exploración del catálogo

Se creó el archivo explorar.js para mostrar:

- Los primeros cinco libros generados.
- El año de publicación más antiguo.
- El año de publicación más reciente.
- La cantidad total de préstamos.
- La cantidad de ISBN únicos.

## 7. Consultas que realizará la red

Se contemplan tres tipos de consultas:

### Búsqueda por título

Permite buscar libros utilizando su título.

Puede devolver uno o varios libros porque diferentes
libros pueden tener títulos iguales o similares.

### Búsqueda por autor

Permite encontrar libros escritos por un autor determinado.

Debe devolver varios libros porque un autor puede
tener diferentes publicaciones.

### Búsqueda por ISBN

Permite identificar un libro mediante su código ISBN.

Debe devolver un solo libro porque cada ISBN identifica
un libro de manera única dentro del catálogo.

## 8. Conclusión

Se construyó un modelo de datos para representar libros
y un generador automático capaz de producir catálogos
de gran tamaño.

La estructura permitirá realizar posteriormente pruebas
de algoritmos de búsqueda por título, autor e ISBN.


## Mini reto 2

# 9. Implementación de búsqueda lineal

Se implementaron tres funciones de búsqueda utilizando JavaScript y ciclos `for`.

Las funciones desarrolladas son:

- `buscarPorTitulo()`: permite encontrar el primer libro cuyo título coincida exactamente con el texto buscado.
- `buscarPorAutor()`: permite encontrar todos los libros escritos por un autor.
- `buscarPorPalabra()`: permite encontrar libros cuyos títulos contengan una palabra determinada.

Para realizar las comparaciones se implementó una función llamada `normalizar()`, que convierte los textos a minúsculas y elimina los espacios sobrantes.

## 10. Búsqueda por título

La búsqueda por título utiliza un ciclo `for` para recorrer el catálogo.

Cuando encuentra un libro cuyo título coincide con el buscado, devuelve el resultado inmediatamente.

Esto se conoce como retorno temprano y permite reducir las comparaciones cuando el libro está al principio del catálogo.

Si el libro no existe, devuelve `null`.

También se registra la cantidad de comparaciones realizadas.

## 11. Búsqueda por autor

La búsqueda por autor recorre todos los elementos del catálogo.

Esto es necesario porque un mismo autor puede tener diferentes libros y necesitamos encontrar todas sus publicaciones.

Por esta razón, no podemos detener la búsqueda después de encontrar la primera coincidencia.

La función devuelve un arreglo con todos los libros encontrados y el número de comparaciones.

## 12. Búsqueda por palabra

Se implementó una búsqueda que permite encontrar libros cuyo título contenga una palabra específica.

Para esto se utiliza `includes()` sobre una cadena de texto normalizada.

Por ejemplo, al buscar la palabra "casa", se pueden encontrar títulos como "La casa de las dos palmas".

## 13. Medición de comparaciones

Se realizaron pruebas con catálogos de diferentes tamaños:

- 100 libros.
- 1.000 libros.
- 10.000 libros.

Se evaluaron cuatro situaciones:

- Primer libro del catálogo.
- Último libro del catálogo.
- Libro ubicado en la mitad.
- Libro que no existe.

### Tabla de resultados

| Cantidad de libros | Primero | Medio | Último | No existe |
|---|---:|---:|---:|---:|
| 100 | 1 | 51 | 100 | 100 |
| 1.000 | 1 | 501 | 1.000 | 1.000 |
| 10.000 | 1 | 5.001 | 10.000 | 10.000 |

Los resultados demuestran que la cantidad de comparaciones depende de la posición del libro.

## 14. Análisis de complejidad

**Mejor caso: O(1)**

Ocurre cuando el libro está en la primera posición del catálogo. Solo se necesita una comparación.

**Caso promedio: O(n)**

Ocurre cuando el libro se encuentra en una posición intermedia. En promedio, una búsqueda exitosa necesita aproximadamente la mitad de las comparaciones del catálogo.

La fórmula utilizada es:

C(n) = (n + 1) / 2

**Peor caso: O(n)**

Ocurre cuando el libro está al final del catálogo o cuando no existe. En estas situaciones se necesita recorrer todos los elementos.

## 15. Traza de búsqueda: "Delirio"

Se realizó una búsqueda del libro "Delirio" utilizando la muestra inicial de ocho libros.

La búsqueda se ejecutó en el siguiente orden:

| Comparación | Libro evaluado | ¿Coincide? |
|---|---|---|
| 1 | Cien años de soledad | No |
| 2 | La vorágine | No |
| 3 | El olvido que seremos | No |
| 4 | Delirio | Sí |

Resultado:

- Libro encontrado: Delirio.
- Autor: Laura Restrepo.
- Año: 2004.
- Préstamos: 201.
- Comparaciones realizadas: 4.

La búsqueda termina en la cuarta comparación porque se utiliza retorno temprano.

## 16. ¿Cuándo es necesaria la búsqueda lineal?

La búsqueda lineal es una buena alternativa cuando los datos no están ordenados y no contamos con índices o estructuras que permitan acceder directamente a los elementos.

También es útil cuando el catálogo es pequeño o cuando necesitamos recorrer todos los registros para encontrar múltiples coincidencias.

En nuestro proyecto, el catálogo no está ordenado por título ni por autor, por lo que la búsqueda lineal permite consultar los libros sin necesitar una organización previa.

## 17. Conclusión

Se implementaron tres funciones de búsqueda lineal y se midió su rendimiento utilizando diferentes tamaños de catálogo.

Las pruebas permitieron comprobar que la búsqueda por título puede detenerse anticipadamente, mientras que las búsquedas por autor y palabra necesitan recorrer todo el catálogo para encontrar todas las coincidencias.

También se comprobó que la búsqueda lineal tiene un mejor caso O(1), mientras que su caso promedio y peor caso son O(n).



## Mini reto 3

# 18. Implementación de búsqueda binaria

En esta actividad se implementó la búsqueda binaria para optimizar las consultas de libros mediante su ISBN.

La búsqueda binaria permite encontrar elementos de manera eficiente cuando el catálogo está ordenado.

## 19. Ordenamiento del catálogo

Se creó la función `ordenarPorIsbn()`, que recibe el catálogo original y devuelve una copia ordenada por ISBN.

Para realizar el ordenamiento se utilizaron:

- El método `sort()`.
- La función `localeCompare()`.

Se creó una copia del arreglo original para evitar modificar los datos iniciales.

## 20. Búsqueda binaria iterativa

Se implementó la función `buscarPorIsbn()`.

Esta función utiliza un ciclo `while` para buscar un ISBN dentro del catálogo ordenado.

En cada iteración calcula el punto medio utilizando:

medio = Math.floor((inicio + fin) / 2)

Después compara el ISBN buscado con el ISBN ubicado en el punto medio.

Si coincide, devuelve el libro.

Si el ISBN buscado es mayor, continúa por la mitad derecha.

Si es menor, continúa por la mitad izquierda.

También registra el número de comparaciones realizadas.

## 21. Búsqueda binaria recursiva

Se implementó la función `buscarPorIsbnRecursivo()`.

Esta función utiliza recursividad, es decir, se llama a sí misma para continuar la búsqueda en la mitad correspondiente del catálogo.

Su caso base ocurre cuando inicio es mayor que fin. En ese momento significa que el ISBN no existe y devuelve null.

Las dos versiones utilizan el mismo procedimiento de búsqueda y deben encontrar el mismo libro.

## 22. Traza de búsqueda de un ISBN existente

Se ordenó la muestra de ocho libros por ISBN y se buscó:

9789587047462

Este ISBN corresponde al libro Delirio, de Laura Restrepo.

| Paso | Inicio | Fin | Medio | Resultado |
|---|---:|---:|---:|---|
| 1 | 0 | 7 | 3 | ISBN buscado mayor |
| 2 | 4 | 7 | 5 | ISBN buscado menor |
| 3 | 4 | 4 | 4 | Libro encontrado |

Resultado:

- Libro: Delirio.
- Autor: Laura Restrepo.
- Año: 2004.
- Comparaciones: 3.

## 23. Traza de búsqueda de un ISBN inexistente

Se buscó el siguiente ISBN:

9789999999999

Este código no existe en la muestra.

| Paso | Inicio | Fin | Medio | Resultado |
|---|---:|---:|---:|---|
| 1 | 0 | 7 | 3 | ISBN buscado mayor |
| 2 | 4 | 7 | 5 | ISBN buscado mayor |
| 3 | 6 | 7 | 6 | ISBN buscado mayor |
| 4 | 7 | 7 | 7 | ISBN buscado mayor |

Después de la cuarta comparación:

- Inicio: 8.
- Fin: 7.
- Resultado: null.

Esto demuestra que la búsqueda termina cuando ya no quedan posiciones por revisar.

## 24. Comparación entre búsqueda lineal y binaria

Se realizaron pruebas con catálogos de:

- 1.000 libros.
- 10.000 libros.
- 1.000.000 de libros.

Se compararon tres algoritmos:

- Búsqueda lineal por ISBN.
- Búsqueda binaria iterativa.
- Búsqueda binaria recursiva.

La búsqueda lineal puede necesitar recorrer una gran cantidad de registros.

En cambio, la búsqueda binaria reduce el espacio de búsqueda a la mitad en cada comparación.

### Máximo teórico de comparaciones

Para calcular el máximo teórico se utilizó:

Math.ceil(Math.log2(n + 1))

| Cantidad de libros | Máximo de comparaciones binarias |
|---:|---:|
| 1.000 | 10 |
| 10.000 | 14 |
| 1.000.000 | 20 |

Los resultados demuestran que la búsqueda binaria puede encontrar un libro entre un millón de registros utilizando como máximo 20 comparaciones.

## 25. Prueba con catálogo desordenado

Se realizó una prueba utilizando la muestra original sin ordenar.

Se intentó buscar el ISBN:

9789588886121

Este código corresponde a La vorágine.

La búsqueda binaria devolvió null, aunque el libro sí estaba en el catálogo.

Esto ocurrió porque el catálogo original no estaba ordenado por ISBN.

La búsqueda binaria supone que los elementos están organizados y utiliza esa organización para descartar la mitad de los registros.

Cuando los datos están desordenados, puede descartar incorrectamente la parte donde se encuentra el libro.

Por esta razón, primero debemos ordenar el catálogo y después realizar la búsqueda binaria.

## 26. Conclusión

Se implementaron las versiones iterativa y recursiva de la búsqueda binaria.

También se comparó su rendimiento con la búsqueda lineal.

Se comprobó que la búsqueda binaria es más eficiente cuando se trabaja con catálogos grandes y ordenados.

La búsqueda lineal tiene complejidad O(n), mientras que la búsqueda binaria tiene complejidad O(log n).

Finalmente, se comprobó que ambas versiones binarias encuentran los mismos resultados y que el ordenamiento del catálogo es indispensable para su correcto funcionamiento.

# Bitácora – Libro Abierto

## MiniReto v0.1: Buscador integrado

### Objetivo

Integrar un buscador que seleccione el algoritmo según el tipo de consulta y que resuelva las búsquedas de ISBN repetidos en un catálogo ordenado.

### Modelo de datos

Cada libro se representa mediante un objeto con estos campos:

| Campo | Tipo | Descripción |
|---|---|---|
| isbn | String | Identificador ISBN-13 del libro |
| titulo | String | Título del libro |
| autor | String | Autor |
| anio | Number | Año de publicación |
| prestamos | Number | Cantidad de préstamos |
| sede | String | Sede donde está registrada la copia |

El ISBN es una cadena porque identifica el libro y no se utiliza para operaciones aritméticas.

### Generación de copias repetidas

`generarCatalogo(cantidad, { copiasRepetidas })` permite añadir copias del primer registro. Las copias conservan el ISBN y los datos bibliográficos, pero se asignan a sedes diferentes. Al ordenar por ISBN, quedan consecutivas.

Para la demostración se generan 10.000 libros originales y 3 copias adicionales; el catálogo contiene 10.003 registros. El ISBN duplicado aparece en cuatro registros contando el original.

### Tabla de decisión

| Tipo de consulta | ¿Datos ordenados por ese campo? | Algoritmo elegido | Complejidad |
|---|---|---|---|
| Título exacto | No | Búsqueda lineal | O(n) |
| Autor | No | Búsqueda lineal completa | O(n) |
| Palabra dentro del título | No | Búsqueda lineal por subcadena | O(n) |
| ISBN, una coincidencia | Sí, por ISBN | Búsqueda binaria iterativa o recursiva | O(log n) |
| Primera copia de ISBN | Sí, por ISBN | Búsqueda binaria de primera ocurrencia | O(log n) |
| Todas las copias de ISBN | Sí, por ISBN | Primera ocurrencia + recorrido contiguo | O(log n + k) |

`n` representa la cantidad de registros y `k` la cantidad de copias encontradas.

### Traza de primera ocurrencia

La búsqueda binaria de primera ocurrencia mantiene una variable `primera`, inicialmente `-1`.

1. Calcula el punto medio.
2. Si el ISBN coincide, guarda el índice y continúa por la mitad izquierda.
3. Si el ISBN del medio es menor, busca a la derecha.
4. Si es mayor, busca a la izquierda.
5. Al terminar devuelve el índice guardado; si no hubo coincidencia, devuelve `-1`.

Después se recorre el arreglo desde esa posición hacia la derecha hasta que el ISBN sea diferente.

### Casos borde probados por diseño

- Catálogo vacío: la búsqueda devuelve posición `-1` y cero copias.
- ISBN inexistente: devuelve posición `-1`.
- Una sola copia: devuelve esa posición y cantidad 1.
- Varias copias consecutivas: devuelve la primera y cuenta el bloque completo.
- Copias al inicio o al final: el rango de búsqueda respeta los límites del arreglo.

### Reporte y comparaciones

Al ejecutar `node src/catalogo.js` se muestran consultas de ejemplo por título, autor, palabra e ISBN. Cada reporte indica el algoritmo y las comparaciones. Para el ISBN repetido se informan por separado las comparaciones binarias y las del recorrido.

Las consultas por autor y palabra recorren todo el catálogo para garantizar que se devuelvan todas las coincidencias.

### Comparación teórica de búsquedas

| Registros (n) | Lineal, peor caso | Binaria, máximo aproximado |
|---:|---:|---:|
| 1.000 | 1.000 | 10 |
| 10.000 | 10.000 | 14 |
| 1.000.000 | 1.000.000 | 20 |

El máximo de referencia para la búsqueda binaria se calcula con `ceil(log2(n + 1))`. Las comparaciones observadas en una búsqueda concreta dependen de la posición del dato.

### Conclusión

El buscador integrado selecciona búsqueda lineal cuando los datos no están ordenados por el campo consultado y búsqueda binaria cuando el catálogo está ordenado por ISBN. La variante de primera ocurrencia permite localizar el inicio del bloque de copias repetidas y contarlas recorriendo únicamente los registros contiguos.

## MiniReto 9

### Merge Sort estable

Se implementaron `mezclar(izquierda, derecha, comparar)` y `mergeSort(arreglo, comparar)` en `src/mergeSort.js`. La función de mezcla recibe dos arreglos ya ordenados y los recorre con dos índices. Cuando el comparador devuelve cero, toma primero el elemento de la izquierda, conservando el orden original de elementos equivalentes. `mergeSort` devuelve una copia en el caso base, divide con `slice`, ordena recursivamente ambas mitades y las mezcla. No depende de `.sort()` y acepta cualquier comparador que devuelva un número negativo, cero o positivo.

Prueba aislada de mezcla: `[1924, 1967, 2006]` con `[1999, 2004, 2007]` produce `[1924, 1967, 1999, 2004, 2006, 2007]`.

### Árbol de divisiones y mezclas

Entrada: `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]`.

```text
Divisiones
[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]
├── [2006, 1967, 2004, 1924]
│   ├── [2006, 1967] → [2006] + [1967]
│   └── [2004, 1924] → [2004] + [1924]
└── [1999, 2007, 1988, 2002]
    ├── [1999, 2007] → [1999] + [2007]
    └── [1988, 2002] → [1988] + [2002]

Mezclas (de abajo hacia arriba)
[1967] + [2006] → [1967, 2006]
[1924] + [2004] → [1924, 2004]
[1967, 2006] + [1924, 2004] → [1924, 1967, 2004, 2006]
[1999] + [2007] → [1999, 2007]
[1988] + [2002] → [1988, 2002]
[1999, 2007] + [1988, 2002] → [1988, 1999, 2002, 2007]
[1924, 1967, 2004, 2006] + [1988, 1999, 2002, 2007]
→ [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]
```

### Comparaciones y escala

El laboratorio `node src/laboratorioOrdenamientos.js` genera catálogos deterministas de tamaños 1.000, 10.000 y 100.000, cuenta las llamadas al comparador y las contrasta con `n·log₂(n)`. Para la muestra usada, las cantidades exactas se muestran al ejecutar el programa y quedan por debajo de esa referencia. El número de comparaciones puede variar con la entrada; el límite asintótico O(n log n) se mantiene para cualquier orden de entrada porque siempre divide en mitades y cada nivel de mezcla procesa como máximo n elementos.

| n | Comparaciones medidas | Referencia n·log₂(n) | ¿Debajo? |
|---:|---:|---:|:---:|
| 1.000 | 8.673 | 9.965,78 | Sí |
| 10.000 | 120.149 | 132.877,12 | Sí |
| 100.000 | 1.533.322 | 1.660.964,05 | Sí |

### Estabilidad

Se ordenaron objetos por año manteniendo etiquetas de su posición original: `2000A, 1999B, 2000C, 1999D, 2000E`. El resultado del experimento es `1999B, 1999D, 2000A, 2000C, 2000E`. Los objetos con el mismo año conservan su orden inicial; por lo tanto, Merge Sort es estable con esta regla de desempate.

### Comparación de tiempos con 4.000 libros

El laboratorio mide Merge Sort frente a burbuja, selección e inserción sobre la misma lista seudoaleatoria de libros, usando `process.hrtime.bigint()`. Ejecuta cada algoritmo una vez y verifica que la salida esté ordenada. Una ejecución registró:

| Algoritmo | Tiempo (ms) | Salida ordenada |
|---|---:|:---:|
| Merge Sort | 1,136 | Sí |
| Burbuja | 94,059 | Sí |
| Selección | 22,127 | Sí |
| Inserción | 10,819 | Sí |

En esta ejecución, Merge Sort fue más rápido que los tres algoritmos básicos. Los tiempos dependen del equipo y la carga del sistema; se pueden volver a medir ejecutando el laboratorio.

### Complejidad y memoria

- Mejor, promedio y peor caso: O(n log n), independientemente del orden de entrada.
- Memoria adicional: O(n) para los arreglos temporales de mezcla (más la pila recursiva O(log n)).
- La estabilidad se garantiza al tomar primero el elemento de la mitad izquierda en los empates.

## Mini Reto 10 

Traza de la primera partición
Usaremos el esquema Lomuto, que toma el último elemento como pivote.

Arreglo inicial:

[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]

El pivote es 2002. Se recorren los demás elementos y se llevan a la izquierda los que sean menores o iguales al pivote.

| Paso | Elemento revisado | Acción | Arreglo |
|---|---:|---|---|
| Inicial | — | Pivote = 2002 | `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 1 | 2006 | No se mueve | `[2006, 1967, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 2 | 1967 | Se intercambia con 2006 | `[1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 3 | 2004 | No se mueve | `[1967, 2006, 2004, 1924, 1999, 2007, 1988, 2002]` |
| 4 | 1924 | Se intercambia con 2006 | `[1967, 1924, 2004, 2006, 1999, 2007, 1988, 2002]` |
| 5 | 1999 | Se intercambia con 2004 | `[1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002]` |
| 6 | 2007 | No se mueve | `[1967, 1924, 1999, 2006, 2004, 2007, 1988, 2002]` |
| 7 | 1988 | Se intercambia con 2006 | `[1967, 1924, 1999, 1988, 2004, 2007, 2006, 2002]` |
| Final | 2002 | Se coloca el pivote en su posición | `[1967, 1924, 1999, 1988, 2002, 2007, 2006, 2004]` |


Resultado: el pivote queda en la posición 4 (índice basado en cero). A su izquierda quedan los valores menores o iguales a 2002 y a su derecha los mayores.

# Comparación entre Merge Sort y Quick Sort: complejidad en el mejor, promedio y peor caso, memoria adicional y estabilidad.

| Característica | Merge Sort | Quick Sort |
|---|---|---|
| Mejor caso | O(n log n) | O(n log n) |
| Caso promedio | O(n log n) | O(n log n) |
| Peor caso | O(n log n) | O(n²) |
| Memoria adicional | O(n) | O(log n) promedio para la pila |
| Estabilidad | Sí | No |
| Ordenamiento en el lugar | No, normalmente utiliza arreglos auxiliares | Sí, mediante particiones e intercambios |
| Rendimiento | Más predecible | Depende de la elección del pivote |

La ventaja de Merge Sort es que garantiza \(O(n\log n)\), incluso en el peor caso, y es estable. Quick Sort normalmente es rápido y necesita poca memoria auxiliar durante la partición, pero depende de elegir buenos pivotes.

# MiniReto 11: Top-K y autocompletar

## 1. Problema Top-K

Se implementaron dos alternativas para encontrar los libros más prestados.

La primera utiliza Merge Sort para ordenar una copia del catálogo de mayor a menor cantidad de préstamos y seleccionar los primeros K libros.

La segunda utiliza selección parcial, buscando el libro con mayor cantidad de préstamos en cada pasada hasta completar K resultados.

## 2. Comparación de complejidad

| Algoritmo | Complejidad |
|---|---|
| Top-K con Merge Sort | O(n log n) |
| Top-K por selección parcial | O(k · n) |

La selección parcial es conveniente cuando K es pequeño, porque evita ordenar todos los elementos. Merge Sort es más conveniente cuando K es grande.

## 3. Búsqueda por prefijo

Se ordenó una copia del catálogo por título utilizando Merge Sort. Para comparar los títulos se normalizaron los textos, eliminando tildes y diferencias entre mayúsculas y minúsculas.

Se implementó primeraPosicionPrefijo mediante búsqueda binaria. Esta función encuentra la primera posición cuyo título es mayor o igual al prefijo buscado.

Después, autocompletar recorre los títulos desde esa posición y utiliza startsWith para devolver las coincidencias.

## 4. Complejidad del autocompletar

La búsqueda de la primera posición tiene complejidad O(log n).

El recorrido posterior depende de la cantidad de resultados encontrados y del límite solicitado.

Por lo tanto, la complejidad es O(log n + k), donde n es el número de libros y k la cantidad de resultados devueltos, suponiendo que se encuentra el límite solicitado o se agotan las coincidencias.

## 5. Casos de prueba

| Caso | Prefijo | Resultado esperado |
|---|---|---|
| Frecuente | la | Devuelve hasta 10 títulos que comienzan con la |
| Un solo resultado | Título único completo | Devuelve un libro |
| Sin resultados | zzzzzzzz | Devuelve un arreglo vacío |
| Cadena vacía | "" | Devuelve los primeros títulos hasta el límite |

## 6. Casos borde

- Si el prefijo está vacío, se devuelven los primeros títulos hasta alcanzar el máximo solicitado.
- Si no existen coincidencias, se devuelve un arreglo vacío.
- Si el máximo es cero o negativo, no se devuelve ningún resultado.
- Si el máximo supera la cantidad de coincidencias, se devuelven solamente las disponibles.
- La búsqueda no distingue mayúsculas, minúsculas ni tildes.

## 7. Conclusión

Merge Sort permite ordenar eficientemente el catálogo para obtener los libros más prestados y preparar los títulos para el autocompletar.

La selección parcial es útil para valores pequeños de K, mientras que Merge Sort resulta conveniente cuando se necesitan muchos resultados.

La búsqueda binaria permite encontrar el inicio de los títulos coincidentes sin recorrer el catálogo completo, logrando una búsqueda por prefijo de O(log n + k).