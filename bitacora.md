# Registro Bitacora
## Dia 1
### MiniReto 1
## Glosario de Javascript

* **length:** Propiedad que indica cuántos elementos tiene un arreglo ([]) o cuántos caracteres tiene un texto (""). Por ejemplo, ventas.length vale 12 en la muestra inicial.
* **module.exports:** Es la "puerta de salida" de un archivo en Node.js. Sirve para exportar funciones o datos desde un archivo hacia otro del proyecto.
* **require:** Es la función que importa o trae lo que otro archivo exportó con module.exports (o módulos integrados de Node.js) para reutilizar código.
* **console.table:** Método de consola en Node.js que imprime arreglos u objetos en forma de tabla ordenada con filas y columnas, facilitando la revisión visual en terminal.

* **{} (Llaves):** Agrupan pares de clave y valor para crear **objetos** (ej. { ciudad: "Medellín", cantidad: 3 }) o delimitan bloques de código dentro de funciones, condicionales (if) o bucles.
* **[] (Corchetes):** Definen un **arreglo (*array*)**, es decir, una lista ordenada de elementos (ej. venta1, venta2), o permiten acceder a una posición específica como ventas[0].
* **, (Coma):** Separa elementos dentro de un arreglo ([]), propiedades dentro de un objeto ({}) o argumentos al llamar una función.
* **" (Comillas dobles):** Delimitan cadenas de texto (string), como "Medellín" o "CLI-001". Todo lo que va entre comillas se interpreta como texto literal.
* **() (Paréntesis):** Sirven para ejecutar funciones (ej. limpiarDatos(ventas)), pasarles datos de entrada o agrupar condiciones lógicas.
* **: (Dos puntos):** Dentro de un objeto ({}), separa el nombre de una propiedad de su valor (ej. cantidad: 5).
* **; (Punto y coma):** Marca el final de una instrucción o sentencia en JavaScript para indicar dónde termina una línea de código.

### Diccionario de datos

| Campo | Tipo de dato | Descripción |
|---|---|---|
| id | number | Identificador de la venta. |
| fecha | string | Fecha de la venta. |
| cliente | string | Código del cliente. |
| producto | string | Nombre del producto vendido. |
| ciudad | string | Ciudad donde se realizó la venta. |
| cantidad | number | Cantidad de unidades vendidas. |
| precio | number | Precio unitario del producto. |
---
## 4. Casos Borde y Reglas de Limpieza
Errores encontrados en los datos que hay que limpiar antes de sacar cuentas:

1. **Arreglar los textos (ciudad):** Quitar espacios al inicio o al final y pasar todo a un mismo formato (ej. minúsculas) para que no se cuenten ciudades repetidas por error de escritura.
2. **Filtrar números malos (cantidad):** Ignorar o separar las filas donde la cantidad esté vacía, sea 0 o sea un número negativo, porque dañan la suma total.
3. **Revisar códigos (Cliente):** Asegurar que cada venta tenga un código válido y sin errores de formato antes de agrupar compras por cliente.

---
### MiniReto 2

**valorVenta** empieza sin sumar nada solo multiplica cantidad por precio de una venta y lo devuelve

**totalVendido:** empieza en cero revisa cada venta si la cantidad es mayor que cero suma el valor de la venta y al final da el total

**unidadesVendidas:** empieza en cero mira cada venta si la cantidad es mayor que cero suma la cantidad y al final da el total de cosas vendidas

**ventaMayor:** empieza vacio revisa cada venta si la cantidad es mayor que cero y vale mas que lo que tenia guardado antes guarda esa venta completa y al final la devuelve

**ticketPromedio:** empieza la plata en cero y las ventas buenas en cero revisa cada venta si la cantidad es mayor que cero suma la plata y suma uno al contador al final si no hubo ventas buenas da cero y si si hubo divide la plata entre las ventas buenas

**ventasPorCiudad:** empieza en cero limpia los textos y los pone en minuscula revisa cada venta si la cantidad es mayor que cero y la ciudad es igual suma el valor de la venta y al final da el total

traza manual 

**en ventaMayor:** si hay una venta de 10 y otra de 25 primero guarda 10 luego ve 25 como es mayor cambia a 25 y queda 25 igual que en el programa
en **ticketPromedio:** si hay dos ventas buenas de 10 y 20 suman 30 dividido entre 2 da 15 igual que en el programa

**si la lista esta vacia:**
los totales y el promedio dan cero para no sacar error ni raro y ventaMayor da vacio porque no hay ninguna venta para mostrar

### Resultados de las pruebas

- Total vendido: $985.000.
- Unidades vendidas: 21.
- Venta mayor: $168.000.
- Ticket promedio: $89.545.
- Ventas en Medellin: $356.000.

### Observaciones

La ciudad Medellin está escrita sin tilde en los datos
originales. Por eso, al buscar Medellín con tilde,
el resultado es cero.

Las pruebas con el arreglo vacío fueron exitosas.
Los totales y el promedio devuelven 0 y la función
ventaMayor devuelve null.

### Prueba con una sola venta

La primera venta tiene una cantidad de 2 y un
precio de 42000. Al multiplicarlos obtenemos 84000.

Las funciones devolvieron los resultados esperados
sin presentar errores.

---

### Minirreto 3

#### Métodos de arreglos

- filter: selecciona las ventas que cumplen una condicion.
- map: transforma los elementos de un arreglo.
- reduce: acumula los valores y devuelve un resultado.
- sort: ordena los elementos.
- slice: selecciona una parte del arreglo.
- Object.entries: convierte las propiedades de un objeto en un arreglo.
- Spread (...): permite crear una copia de un arreglo.

#### Preguntas sobre las funciones

| Funcion | Que recorro | Que filtro | Que transformo | Que acumulo | Como agrupo |
|---|---|---|---|---|---|
| totalVendidoM | Ventas | Cantidades positivas | Valor de venta | Dinero | No agrupa |
| unidadesVendidasM | Ventas | Cantidades positivas | Cantidad | Unidades | No agrupa |
| ventasPorCiudadM | Ventas | Cantidad y ciudad | Valor de venta | Dinero | Por ciudad buscada |
| totalPorCiudad | Ventas | Cantidades positivas | Nombre de ciudad | Dinero | Por ciudad |
| unidadesPorProducto | Ventas | Cantidades positivas | No aplica | Unidades | Por producto |
| topProductosPorValor | Ventas | Cantidades positivas | Objeto a arreglo | Dinero | Por producto |

#### Decisiones

Se utilizaron metodos de arreglos para obtener los mismos
resultados que las funciones con ciclos.

Se normalizaron los nombres de las ciudades utilizando
trim y toLowerCase para evitar grupos duplicados.

Se utilizo spread antes de ordenar para no modificar
el arreglo que se esta ordenando.

---

### Minirreto 4

#### Reporte de ventas v0.1

Se integraron las funciones de analitica.js en un
archivo reporte.js para mostrar los resultados de
las ventas de Cafe Origen.

Se utilizo toLocaleString para mostrar los valores
en pesos colombianos.

#### Registro de depuracion

##### Error 1: Ciudad duplicada

- Sintoma: Bogota aparece dos veces.
- Entrada: Ventas con diferencias en los nombres de ciudad.
- Hipotesis: Los textos tienen espacios o diferencias entre mayusculas y minusculas.
- Prueba: Revisar la agrupacion de ciudades en verificar.js.
- Causa: Los textos con diferentes formatos se pueden interpretar como ciudades distintas.
- Correccion: Utilizar trim y toLowerCase antes de agrupar.

##### Error 2: Promedio NaN

- Sintoma: El promedio de un dia sin ventas puede dar NaN.
- Entrada: Un arreglo vacio.
- Hipotesis: Se esta dividiendo cero entre cero.
- Prueba: Ejecutar el reporte de una fecha sin ventas.
- Causa: No existen ventas para calcular el promedio.
- Correccion: Retornar cero cuando el contador de ventas es cero.

## Día 2 — Minirreto 5

### Predicciones de rendimiento

Antes de realizar las mediciones, considero que si la cantidad de ventas se multiplica por 10, el número de operaciones de las funciones `totalVendido`, `ventaMayor` y `totalPorCiudad` también se multiplicará por 10, porque cada función recorre todas las ventas una vez.

En cambio, una función que solamente consulta el primer elemento del arreglo mantendrá una cantidad constante de operaciones, sin importar el tamaño de los datos.

### Análisis de resultados

Las mediciones coincidieron con las predicciones iniciales. Al multiplicar por 10 la cantidad de ventas, las operaciones de las tres funciones también se multiplicaron por 10, demostrando una complejidad O(n).

La función primeraVenta mantuvo una sola operación independientemente de la cantidad de ventas, demostrando una complejidad O(1).

Concluyo que acceder directamente a un elemento de un arreglo requiere menos operaciones que recorrerlo completamente.

### Tabla de operaciones

| Cantidad de ventas (n) | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 100 | 100 | 100 | 1 |
| 1000 | 1000 | 1000 | 1000 | 1 |
| 10000 | 10000 | 10000 | 10000 | 1 |
| 100000 | 100000 | 100000 | 100000 | 1 |
| Complejidad Big O | O(n) | O(n) | O(n) | O(1) |

## Minirreto 6 — El reporte que se volvió lento

### Tabla de rendimiento

| Cantidad de ventas | Tiempo | Comparaciones |
|---:|---:|---:|
| 1000 | 6.973 ms | 499500 |
| 2000 | 22.18 ms | 1999000 |
| 4000 | 74.909 ms | 7998000 |
| 8000 | 308.21 ms | 31996000 |
| 16000 | 1123 ms | 127992000 |

### Análisis de complejidad

La función clientesRecurrentes utiliza dos ciclos anidados. Al duplicar la cantidad de ventas, el número de comparaciones crece aproximadamente cuatro veces.

Los ciclos presentan una complejidad O(n²), aunque el método includes puede añadir operaciones adicionales.

### Estimación de tiempos

Tomando como referencia el comportamiento cuadrático y la medición de 16000 ventas:

- 100000 ventas: aproximadamente 43.87 segundos.
- 1000000 de ventas: aproximadamente 73.11 minutos.

Estos tiempos son estimaciones, no mediciones reales.

### Diagnóstico

El reporte se vuelve lento porque compara cada venta con las demás. A medida que aumenta la cantidad de datos, el tiempo de espera crece considerablemente, afectando la experiencia del cliente.


## Minirreto 7 — Tiempo, memoria y cadenas de métodos

Se comprobó con 10000 ventas que ambas funciones devuelven el mismo resultado. La comparación retornó true.

### Comparación de recursos

| Característica | totalCiudadCadena | totalCiudadDirecto |
|---|---|---|
| Etapas de recorrido | 4 | 1 |
| Arreglos intermedios | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |

Ambas funciones tienen complejidad temporal O(n), porque en Big O se eliminan las constantes. Sin embargo, la versión directa realiza menos recorridos y consume menos memoria.

### Clasificación de complejidad espacial

| Función | Complejidad auxiliar |
|---|---|
| valorVenta | O(1) |
| totalVendido | O(1) |
| unidadesVendidas | O(1) |
| ventaMayor | O(1) |
| ticketPromedio | O(1) |
| ventasPorCiudad | O(1) |
| totalVendidoM | O(n) |
| unidadesVendidasM | O(n) |
| ventasPorCiudadM | O(n) |
| totalPorCiudad | O(n) |
| unidadesPorProducto | O(n) |
| topProductosPorValor | O(n) |
| ventasDelDia | O(n) |
| generarVentas | O(n) incluyendo su resultado |
| primeraVenta | O(1) |
| clientesRecurrentes | O(n) |
| totalCiudadCadena | O(n) |
| totalCiudadDirecto | O(1) |

La clasificación considera el peor caso. En las funciones que agrupan por ciudad o producto, la memoria depende de la cantidad de elementos distintos. Si estos son fijos, su espacio es O(1).

### Decisión final

Dejaría totalCiudadDirecto en el motor porque devuelve el mismo resultado utilizando un solo recorrido y sin crear arreglos intermedios. Aunque la versión encadenada es legible, la directa aprovecha mejor los recursos del servidor.


## Minireto 8 - Informe de rendimiento

- Clasificación de funciones según su complejidad temporal y espacial.
- Medición con 10000 ventas.
- Método cadena: 3.002 ms.
- Método directo: 0.405 ms.
- Reducción del tiempo de ejecución: 86.51 %.
- Proyección para 1000000 de ventas.
- Identificación de clientesRecurrentes como prioridad de optimización.
- Revisión por un compañero: no realizada.

Se documentaron los resultados, riesgos y posibles mejoras en RENDIMIENTO.md.


## Minireto 9 - Clientes recurrentes en tiempo lineal

- Entender: recibir un arreglo de ventas y obtener
  los clientes que realizaron más de una compra.
- Ejemplos: ventas vacías, clientes sin repetir
  y clientes con varias compras.
- Fuerza bruta: comparar las ventas mediante ciclos
  anidados, con complejidad O(n²).
- Optimizar: utilizar Set y Map para evitar
  comparaciones repetidas.
- Implementar: crear dos nuevas funciones.
- Probar: comparar resultados y medir los tiempos.

### Tabla comparativa de rendimiento

| Ventas | Original | Set | Map |
|---|---|---|---|
| 1000 | 5.336 ms | 0.219 ms | 0.339 ms |
| 10000 | 447.275 ms | 2.734 ms | 1.985 ms |
| 100000 | 34332 ms | 16.251 ms | 20.088 ms |

### Resultados

Las tres versiones devuelven los mismos clientes
recurrentes con los datos del Día 1 y las 5000
ventas generadas.

Las versiones Set y Map procesaron 100000 ventas
en menos de un segundo.

### Intercambio entre tiempo y memoria

La versión original tiene una complejidad temporal
O(n²). Las versiones Set y Map tienen una complejidad
temporal promedio O(n) y utilizan memoria adicional
O(n) para almacenar los clientes.

Se utiliza más memoria para reducir el tiempo
de ejecución y evitar comparaciones repetidas.

## Minireto 10 - Combos de regalo y frecuencias

### Traza del combo de $87000 con Map

| Producto | Precio | Complemento | Encontrado |
|---|---|---|---|
| Origen Nariño 250 g | 26000 | 61000 | No |
| Origen Huila 500 g | 42000 | 45000 | No |
| Origen Sierra 500 g | 45000 | 42000 | Sí |

### Pruebas realizadas

| Valor | Fuerza bruta | Map |
|---|---|---|
| 87000 | Huila + Sierra | Huila + Sierra |
| 61000 | Nariño + Taza | Nariño + Taza |
| 1000 | null | null |

La versión por fuerza bruta tiene complejidad
temporal O(n²) y espacial O(1).

La versión optimizada con Map tiene complejidad
temporal promedio O(n) y espacial O(n).

### Producto estrella por ciudad

| Ciudad | Producto estrella |
|---|---|
| Medellin | Origen Huila 500 g |
| Bogota | Origen Nariño 250 g |
| Cali | Prensa francesa |
| Pereira | Origen Huila 500 g |

Se utilizó Map para contar las apariciones de cada
producto por ciudad.

Se normalizaron las ciudades con trim() y
toLowerCase() para evitar duplicados.

En caso de empate se selecciona el producto
que apareció primero.

### Primer cliente único

Resultado obtenido: CO4.

Se reutilizó contarPorCliente para identificar
el primer cliente con una sola compra.

### Complejidades

| Funcion | Tiempo promedio | Memoria auxiliar |
|---|---|---|
| comboRegaloMap | O(n) | O(n) |
| productoEstrellaPorCiudad | O(n) | O(n) |
| primerClienteUnico | O(n) | O(n) |

### Casos borde

| Prueba | Resultado |
|---|---|
| Combo sin solución | null |
| Producto estrella sin ventas | Map vacío |
| Cliente único sin ventas | null |
| Empate entre productos | Primer producto registrado |

Todas las pruebas realizadas fueron correctas.

## Minireto 11 - La mejor racha y el presupuesto exacto

### Traza de la ventana deslizante

| Ventana | Dias | Operacion | Total |
|---|---|---|---|
| 1 | 1 al 7 | Suma inicial | 3230 |
| 2 | 2 al 8 | 3230 - 320 + 300 | 3210 |
| 3 | 3 al 9 | 3210 - 410 + 290 | 3090 |

### Resultado de septiembre

- Dia de inicio: 24.
- Dia final: 30.
- Total vendido: $3670000.
- Comparacion entre versiones: true.

La fuerza bruta tiene complejidad temporal O(n*k).
La ventana deslizante tiene complejidad temporal
O(n), porque resta el dato que sale y suma el
dato que entra sin repetir toda la suma.

Ambas versiones utilizan memoria auxiliar O(1).


### Rendimiento con 100000 dias

| Version | Tiempo |
|---|---|
| Fuerza bruta | 2.612 ms |
| Ventana deslizante | 0.695 ms |

Comparacion de resultados: true.

La ventana deslizante fue aproximadamente
3.76 veces mas rapida en esta prueba.

### Traza de dos punteros con presupuesto de $100000

| Izquierda | Derecha | Suma | Accion |
|---|---|---|---|
| 18000 | 120000 | 138000 | Mover derecha |
| 18000 | 95000 | 113000 | Mover derecha |
| 18000 | 79000 | 97000 | Guardar y mover izquierda |
| 26000 | 79000 | 105000 | Mover derecha |
| 26000 | 45000 | 71000 | Mover izquierda |
| 35000 | 45000 | 80000 | Mover izquierda |
| 42000 | 45000 | 87000 | Mover izquierda |

### Resultados de presupuestos

| Presupuesto | Mejor par | Total |
|---|---|---|
| 100000 | 18000 + 79000 | 97000 |
| 140000 | 45000 + 95000 | 140000 |
| 40000 | null | Sin solucion |

### Complejidad

parMasCercano tiene complejidad temporal O(n log n)
por el ordenamiento y O(n) por el recorrido
de los dos punteros.

Su complejidad espacial es O(n) debido a la
copia del arreglo de precios.

### Caso borde

Cuando k es mayor que la cantidad de dias,
ambas funciones devuelven null.

---

## Minireto 12 - Analítica Café Origen v1.0: lanzamiento

### Integración del reporte final

Se actualizaron las funciones de reporte.js para integrar
las optimizaciones y funcionalidades desarrolladas durante
los miniretos anteriores.

Las nuevas secciones del reporte son:

- Clientes recurrentes mediante Set.
- Producto estrella por ciudad mediante Map.
- Combo de regalo sugerido.
- Primer cliente con una sola compra.
- Mejor semana de septiembre mediante ventana deslizante.

Se conservaron los indicadores y reportes de la versión
original.

### Ejecución mediante parámetros

Se utilizó process.argv para recibir la cantidad de
ventas desde la terminal.

El reporte puede ejecutarse con los datos originales
o con ventas generadas.

Comandos:

- node src/reporte.js
- node src/reporte.js 10000
- node src/reporte.js 100000

### Comparación de versiones

Se recuperaron los archivos de la versión v0.1
desde el commit 86650b6.

Se agregó una semilla de valor 42 al generador
para utilizar los mismos datos en ambas versiones.

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10000 | 56.256 ms | 70.722 ms |
| 100000 | 122.252 ms | 197.517 ms |

La versión v1.0 tarda más que la versión original,
pero incluye cinco secciones adicionales.

El tiempo medido con 100000 ventas fue de
aproximadamente 0.198 segundos, sin incluir
la generación de los datos.

Este resultado se encuentra por debajo del límite
de cinco segundos establecido para el reporte.

### Decisiones finales

- Utilizar Set para identificar clientes recurrentes.
- Utilizar Map para contar frecuencias y buscar complementos.
- Utilizar ventana deslizante para evitar sumas repetidas.
- Utilizar dos punteros para resolver problemas de presupuesto.
- Conservar las funciones originales para realizar comparaciones.
- Evitar algoritmos cuadráticos en el reporte final.
- Utilizar una semilla para obtener datos reproducibles.

### Documentación del producto

Se actualizó RENDIMIENTO.md con las nuevas funciones,
complejidades y mediciones reales.

Se organizó README.md con la descripción del producto,
objetivos, funcionalidades, estructura del proyecto,
instrucciones de ejecución y resultados de rendimiento.

---

## Resumen de los 12 miniretos

| Minireto | Qué construí | Estrategia aplicada |
|---|---|---|
| 1 | Exploración y diccionario de datos | Identificación de campos y casos borde |
| 2 | Indicadores básicos de ventas | Ciclos, condiciones y acumuladores |
| 3 | Agrupaciones y rankings | Map, filter, reduce y objetos |
| 4 | Reporte comercial v0.1 | Modularización y depuración |
| 5 | Generador de ventas y mediciones | Contadores de operaciones |
| 6 | Diagnóstico de clientes recurrentes | Análisis de ciclos anidados y Big O |
| 7 | Comparación de tiempo y memoria | Recorrido directo y cadenas de métodos |
| 8 | Informe de rendimiento v0.2 | Clasificación, proyecciones y plan de optimización |
| 9 | Clientes recurrentes optimizados | Set y Map |
| 10 | Combos y frecuencias | Complementos y conteo mediante Map |
| 11 | Mejor semana y presupuesto | Ventana deslizante y dos punteros |
| 12 | Motor de analítica v1.0 | Integración, medición y documentación |

## Principales resultados de optimización

| Optimización | Antes | Después |
|---|---:|---:|
| Clientes recurrentes con 100000 ventas | 34.332 s | 16.251 ms |
| Ingresos por ciudad con 10000 ventas | 3.002 ms | 0.405 ms |
| Mejor semana con 100000 días | 2.612 ms | 0.695 ms |

Los resultados corresponden a mediciones reales
realizadas durante el desarrollo.

## Verificación final del lanzamiento

Se verificó el funcionamiento de Café Origen v1.0
desde un clon limpio del repositorio.

El reporte procesó 100000 ventas en un tiempo
completo de 0.718 segundos, cumpliendo el límite
establecido de cinco segundos.

Commit de lanzamiento: af18ff3.

La prueba confirmó que el producto puede ejecutarse
desde una copia independiente del repositorio.

## Correcciones finales v1.0

- Se corrigió el conteo de clientes y productos para ignorar ventas con cantidades no positivas.
- Se corrigió el identificador CO4 en la documentación.
- Se verificó el funcionamiento del reporte sin alterar los resultados originales.

## Reflexión final

Durante el desarrollo de Café Origen aprendí que
no basta con que una función entregue el resultado
correcto. También es importante analizar cuánto
tiempo tarda y cuánta memoria necesita.

Comprendí que utilizar estructuras como Set y Map
permite evitar comparaciones innecesarias.

También aprendí que existen estrategias como la
ventana deslizante y los dos punteros que permiten
resolver problemas sin repetir tantas operaciones.

Las mediciones me permitieron comprobar las diferencias
entre las soluciones originales y las optimizadas.

Finalmente, entendí la importancia de probar,
documentar y organizar el código para que otra
persona pueda utilizar el proyecto.

---

<p align="center">
    <strong>Café Origen v1.0</strong>
</p>

<p align="center">
    <em>"El éxito no es definitivo; el aprendizaje sí."</em>
</p>