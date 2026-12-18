# Informe de rendimiento — Café Origen v1.0

## 1. Objetivo

Analizar el rendimiento del motor de ventas, identificar las funciones que consumen más recursos, implementar optimizaciones y comparar los resultados obtenidos durante el desarrollo de las versiones v0.1, v0.2 y v1.0.

## 2. Clasificación de funciones

| Función | Tiempo Big O | Espacio auxiliar | Justificación |
|---|---|---|---|
| valorVenta | O(1) | O(1) | Multiplicación directa |
| totalVendido | O(n) | O(1) | Un recorrido |
| unidadesVendidas | O(n) | O(1) | Un recorrido |
| ventaMayor | O(n) | O(1) | Búsqueda del valor mayor |
| ticketPromedio | O(n) | O(1) | Acumulación y promedio |
| ventasPorCiudad | O(n) | O(1) | Recorrido y comparación |
| totalVendidoM | O(n) | O(n) | Arreglos intermedios |
| unidadesVendidasM | O(n) | O(n) | Arreglos intermedios |
| ventasPorCiudadM | O(n) | O(n) | Filtrado y acumulación |
| totalPorCiudad | O(n) | O(c) | Agrupación por ciudad |
| unidadesPorProducto | O(n) | O(p) | Agrupación por producto |
| topProductosPorValor | O(n + p log p) | O(p) | Agrupación y ordenamiento |
| ventasDelDia | O(n) | O(n) | Filtrado de ventas |
| generarVentas | O(n) | O(1) | Generación mediante un ciclo |
| primeraVenta | O(1) | O(1) | Acceso directo |
| clientesRecurrentes | O(n²) en comparaciones | O(u) | Ciclos anidados y búsqueda con includes |
| totalCiudadCadena | O(n) | O(n) | Creación de arreglos intermedios |
| totalCiudadDirecto | O(n) | O(1) | Un solo recorrido |
| clientesRecurrentesSet | O(n) | O(u) | Búsqueda mediante Set |
| contarPorCliente | O(n) | O(u) | Conteo mediante Map |
| clientesRecurrentesMap | O(n) | O(u) | Conteo y selección de clientes |
| comboRegalo | O(m²) | O(1) | Comparación de pares |
| comboRegaloMap | O(m) | O(m) | Búsqueda del complemento |
| productoEstrellaPorCiudad | O(n) | O(n) | Conteo de frecuencias por ciudad |
| primerClienteUnico | O(n) | O(u) | Conteo y búsqueda |
| mejorSemanaBruta | O(d × k) | O(1) | Suma repetida de ventanas |
| mejorSemana | O(d) | O(1) | Ventana deslizante |
| parMasCercano | O(m log m) | O(m) | Ordenamiento y dos punteros |

### Convenciones

- n: cantidad de ventas.
- p: cantidad de productos distintos en las ventas.
- c: cantidad de ciudades distintas.
- u: cantidad de clientes distintos.
- m: cantidad de productos o precios del catálogo.
- d: cantidad de días analizados.
- k: tamaño de la ventana.

Las complejidades de las funciones que utilizan Map y Set consideran búsquedas e inserciones de tiempo constante promedio.

El espacio auxiliar de generarVentas no incluye el arreglo generado.

La función original clientesRecurrentes realiza una cantidad cuadrática de comparaciones entre ventas. La búsqueda adicional con includes puede incrementar su costo, con una cota superior de O(n³).

Las funciones de agrupación pueden utilizar espacio constante cuando la cantidad de categorías es fija.

## 3. Mediciones iniciales de operaciones

| Función | Cantidad de ventas | Operaciones |
|---|---:|---:|
| primeraVenta | 10000 | 1 |
| totalVendido | 10000 | 10000 |
| ventaMayor | 10000 | 10000 |
| totalPorCiudad | 10000 | 10000 |

Estas mediciones representan las operaciones registradas por los contadores, no todas las instrucciones internas ejecutadas por JavaScript.

## 4. Mediciones iniciales de clientes recurrentes

| Ventas | Primera medición | Segunda medición |
|---:|---:|---:|
| 1000 | 6.973 ms | 7.580 ms |
| 2000 | 22.180 ms | 27.280 ms |
| 4000 | 74.909 ms | 74.032 ms |
| 8000 | 308.210 ms | 315.166 ms |
| 16000 | 1123 ms | 1264 ms |

Las mediciones muestran un aumento considerable del tiempo de ejecución al incrementar la cantidad de ventas.

Este comportamiento es consistente con el crecimiento cuadrático de las comparaciones entre ventas.

## 5. Comparación de métodos con 10000 ventas

| Método | Tiempo de ejecución | Resultado |
|---|---:|---:|
| totalCiudadCadena | 3.002 ms | 488480000 |
| totalCiudadDirecto | 0.405 ms | 488480000 |

La comparación de resultados devolvió true.

El método directo presentó una reducción aproximada del 86.51 % en el tiempo de ejecución respecto al método cadena.

Aunque ambas funciones tienen complejidad temporal O(n), el método directo realiza un solo recorrido y evita la creación de arreglos intermedios.

## 6. Proyección con un millón de ventas

| Función o clasificación | Proyección |
|---|---|
| Funciones O(1) | Cantidad constante de operaciones |
| Funciones O(n) | Aproximadamente 1000000 de iteraciones por recorrido |
| totalCiudadCadena | 300.2 ms |
| totalCiudadDirecto | 40.5 ms |
| clientesRecurrentes original | Aproximadamente 82.29 minutos |

La proyección de clientesRecurrentes se calculó utilizando la medición de 1264 ms con 16000 ventas y suponiendo un crecimiento cuadrático.

Las proyecciones de totalCiudadCadena y totalCiudadDirecto se calcularon multiplicando por 100 los tiempos obtenidos con 10000 ventas.

Estas cifras corresponden a estimaciones matemáticas realizadas durante el análisis de la v0.2 y no representan mediciones reales con un millón de ventas.

## 7. Optimización de clientes recurrentes

La función original comparaba cada venta con las siguientes y verificaba si el cliente ya había sido registrado.

Para eliminar este trabajo repetido se implementaron dos versiones optimizadas:

- Set: registra los clientes visitados y los clientes recurrentes.
- Map: almacena la cantidad de compras realizadas por cada cliente.

### Comparación de rendimiento

| Ventas | Original | Set | Map |
|---:|---:|---:|---:|
| 1000 | 5.336 ms | 0.219 ms | 0.339 ms |
| 10000 | 447.275 ms | 2.734 ms | 1.985 ms |
| 100000 | 34332 ms | 16.251 ms | 20.088 ms |

Las tres versiones devolvieron los mismos clientes en las pruebas realizadas con los datos originales y con 5000 ventas generadas, después de ordenar los resultados.

### Resultados con 100000 ventas

| Versión | Tiempo | Mejora aproximada |
|---|---:|---:|
| Original | 34.332 s | Referencia |
| Set | 16.251 ms | 2112 veces más rápida |
| Map | 20.088 ms | 1709 veces más rápida |

Las dos versiones optimizadas lograron procesar 100000 ventas en menos de un segundo.

El intercambio entre tiempo y memoria consiste en utilizar estructuras adicionales para almacenar los clientes y evitar las comparaciones repetidas.

## 8. Combos de regalo y frecuencias

Se implementaron nuevas funciones mediante Map para resolver problemas de complementos y conteo de frecuencias.

### Combos de regalo

| Presupuesto | Fuerza bruta | Map |
|---:|---|---|
| $87000 | Huila + Sierra | Huila + Sierra |
| $61000 | Nariño + Taza | Nariño + Taza |
| $1000 | null | null |

La versión original utiliza dos ciclos anidados con complejidad O(m²).

La versión optimizada utiliza un Map para buscar el complemento de cada precio durante un solo recorrido, obteniendo una complejidad temporal promedio O(m).

### Producto estrella por ciudad

| Ciudad | Producto estrella |
|---|---|
| Medellín | Origen Huila 500 g |
| Bogotá | Origen Nariño 250 g |
| Cali | Prensa francesa |
| Pereira | Origen Huila 500 g |

Se normalizaron los nombres de las ciudades mediante trim() y toLowerCase() para evitar duplicados.

En caso de empate se selecciona el producto que apareció primero en las ventas de la ciudad.

### Primer cliente único

El resultado obtenido con los datos originales fue C04.

Se reutilizó la función contarPorCliente para identificar el primer cliente que realizó una sola compra.

Las pruebas con arreglos vacíos y empates también fueron correctas.

No se realizaron mediciones individuales de tiempo para estas funciones.

## 9. Ventana deslizante

Se implementaron dos versiones para encontrar los siete días consecutivos con mayores ventas.

La versión por fuerza bruta vuelve a sumar todos los elementos de cada ventana.

La versión optimizada calcula la primera ventana y posteriormente resta el día que sale y suma el día que entra.

### Resultado de septiembre

| Indicador | Resultado |
|---|---|
| Día de inicio | 24 |
| Día final | 30 |
| Total vendido | $3670000 |
| Comparación entre versiones | true |

### Rendimiento con 100000 días

| Versión | Tiempo | Complejidad |
|---|---:|---|
| Fuerza bruta | 2.612 ms | O(d × k) |
| Ventana deslizante | 0.695 ms | O(d) |

La versión optimizada fue aproximadamente 3.76 veces más rápida durante esta prueba.

Ambas funciones devolvieron el mismo resultado y utilizaron espacio auxiliar constante.

Cuando el tamaño de la ventana supera la cantidad de días disponibles, ambas funciones devuelven null.

## 10. Técnica de dos punteros

Se implementó la función parMasCercano para encontrar dos productos cuya suma se acerque lo máximo posible al presupuesto sin superarlo.

| Presupuesto | Mejor combinación | Total |
|---:|---|---:|
| $100000 | $18000 + $79000 | $97000 |
| $140000 | $45000 + $95000 | $140000 |
| $40000 | null | Sin solución |

La función ordena los precios de menor a mayor y utiliza dos punteros para buscar la mejor combinación.

Su complejidad temporal es O(m log m) debido al ordenamiento. El recorrido posterior tiene complejidad O(m).

Su espacio auxiliar es O(m) debido a la copia del arreglo de precios.

No se realizaron mediciones individuales de tiempo para esta función.

## 11. Comparación final v0.1 vs. v1.0

Para comparar las dos versiones se recuperaron los archivos originales del reporte y de analítica correspondientes al commit 86650b6.

Se adaptó la entrada de datos de la versión original y se incorporaron cronómetros en ambas versiones.

También se agregó una semilla al generador de ventas para producir los mismos datos en las dos versiones.

La semilla utilizada fue 42.

### Mediciones reales

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10000 | 56.256 ms | 70.722 ms |
| 100000 | 122.252 ms | 197.517 ms |

### Metodología

- Se utilizó Node.js v24.22.0.
- Las dos versiones utilizaron la misma semilla y cantidad de ventas.
- Los tiempos se registraron mediante console.time() y console.timeEnd().
- La generación de datos no se incluyó en el tiempo medido.
- Las mediciones incluyen la ejecución del reporte y sus llamadas de salida por consola.
- Se registró una ejecución final por cada versión y cantidad de ventas.

### Interpretación

La v1.0 presenta un tiempo de ejecución mayor que la v0.1 debido a que incorpora nuevas funcionalidades y genera más información en consola. Las mediciones no permiten determinar por separado el costo exacto de cada funcionalidad adicional.

Las nuevas secciones del reporte son:

- Clientes recurrentes.
- Producto estrella por ciudad.
- Combo de regalo sugerido.
- Cliente para cupón.
- Mejor semana de septiembre.

El reporte final procesó 100000 ventas en 197.517 ms, aproximadamente 0.198 segundos.

El límite establecido para el reporte es de cinco segundos.

La medición obtenida representa aproximadamente el 3.95 % del tiempo máximo permitido.

Aunque el reporte completo v1.0 no fue más rápido que el reporte original, las mediciones individuales demuestran mejoras importantes en los algoritmos optimizados.

## 12. Riesgos de rendimiento

| Riesgo | Descripción | Estado |
|---|---|---|
| Bajo | Funciones de complejidad constante | Controlado |
| Moderado | Funciones lineales con un solo recorrido | Controlado |
| Medio | Creación de arreglos intermedios | Identificado |
| Alto | Ordenamiento de grandes cantidades de productos | Identificado |
| Crítico | Comparaciones repetidas de clientes recurrentes | Optimizado |

Las versiones originales se conservaron para realizar comparaciones y comprender las diferencias entre las estrategias de resolución.

El reporte final utiliza las versiones optimizadas y no ejecuta los algoritmos originales de fuerza bruta.

## 13. Plan de optimización ejecutado

| Optimización | Técnica aplicada | Resultado |
|---|---|---|
| Clientes recurrentes | Set y Map | Eliminación de comparaciones repetidas |
| Combo de regalo | Map | Búsqueda del complemento en tiempo lineal promedio |
| Producto estrella | Map | Conteo de frecuencias por ciudad |
| Primer cliente único | Map | Identificación mediante conteo |
| Mejor semana | Ventana deslizante | Eliminación de sumas repetidas |
| Presupuesto | Dos punteros | Búsqueda lineal después del ordenamiento |
| Ingresos por ciudad | Recorrido directo | Reducción de arreglos intermedios |
| Comparación de versiones | Semilla reproducible | Generación de datos equivalentes |

## 14. Conclusión

Durante el desarrollo de Café Origen se analizaron diferentes estrategias de resolución de problemas y sus efectos sobre el tiempo de ejecución y el consumo de memoria.

Las optimizaciones mediante Set, Map, ventana deslizante y dos punteros permitieron reducir el trabajo repetido y mejorar la eficiencia de funciones específicas.

La optimización más significativa fue la de clientes recurrentes, que pasó de tardar 34.332 segundos a 16.251 ms mediante Set en una prueba con 100000 ventas.

El reporte final de Café Origen v1.0 incorporó nuevas funcionalidades y procesó 100000 ventas en aproximadamente 0.198 segundos de tiempo medido, cumpliendo el objetivo de rendimiento establecido para el reporte.

Los resultados demuestran la importancia de seleccionar estructuras de datos y algoritmos adecuados según las necesidades del problema.

## 15. Verificación final desde un clon limpio

Se clonó el repositorio en una carpeta independiente
para comprobar el funcionamiento del producto.

Se ejecutó el comando:

time node src/reporte.js 100000

| Indicador | Resultado |
|---|---:|
| Ventas procesadas | 100000 |
| Tiempo interno del reporte | 192.607 ms |
| Tiempo completo de ejecución | 0.718 s |
| Límite establecido | 5 s |
| Resultado | Cumplido |

El tiempo completo incluye el inicio de Node.js,
la generación de datos y la ejecución del reporte.

El proyecto funcionó correctamente desde el clon limpio.

---

**Café Origen — Motor de analítica v1.0**