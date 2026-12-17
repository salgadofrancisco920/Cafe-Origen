# Informe de rendimiento — Café Origen v0.2

## Objetivo

Analizar el rendimiento del motor de ventas, identificar las funciones que consumen más recursos y proponer mejoras.

## Clasificación de funciones

| Función | Descripción | Tiempo Big O | Espacio auxiliar | Justificación | Medición con 10000 ventas |
|---|---|---|---|---|---|
| valorVenta | Calcula el valor de una venta | O(1) | O(1) | Multiplicación directa | No medida |
| totalVendido | Calcula ingresos totales | O(n) | O(1) | Un recorrido | 10000 operaciones |
| unidadesVendidas | Suma las unidades | O(n) | O(1) | Un recorrido | No medida |
| ventaMayor | Busca la venta mayor | O(n) | O(1) | Un recorrido | 10000 operaciones |
| ticketPromedio | Calcula el promedio | O(n) | O(1) | Un recorrido | No medida |
| ventasPorCiudad | Calcula ingresos por ciudad | O(n) | O(1) | Un recorrido | No medida |
| totalVendidoM | Calcula ingresos con métodos | O(n) | O(n) | Arreglos intermedios | No medida |
| unidadesVendidasM | Suma unidades con métodos | O(n) | O(n) | Arreglos intermedios | No medida |
| ventasPorCiudadM | Filtra y suma por ciudad | O(n) | O(n) | Arreglos intermedios | No medida |
| totalPorCiudad | Agrupa ingresos por ciudad | O(n) | O(n) | Objeto acumulador | 10000 operaciones |
| unidadesPorProducto | Agrupa unidades por producto | O(n) | O(n) | Objeto acumulador | No medida |
| topProductosPorValor | Ordena productos por ingresos | O(n + p log p) | O(p) | Agrupación y ordenamiento | No medida |
| ventasDelDia | Filtra ventas por fecha | O(n) | O(n) | Crea un arreglo | No medida |
| generarVentas | Genera ventas aleatorias | O(n) | O(1) | Generación mediante un ciclo | No medida |
| primeraVenta | Consulta la primera venta | O(1) | O(1) | Acceso directo | 1 operación |
| clientesRecurrentes | Identifica clientes repetidos | O(n²) en comparaciones entre ventas | O(n) | Ciclos anidados y búsqueda de duplicados | No medida para este tamaño |
| totalCiudadCadena | Calcula ingresos mediante métodos | O(n) | O(n) | Cuatro etapas de recorrido | 3.002 ms |
| totalCiudadDirecto | Calcula ingresos directamente | O(n) | O(1) | Un solo recorrido | 0.405 ms |

n representa la cantidad de ventas y p la cantidad de productos distintos.

El espacio auxiliar no incluye el arreglo devuelto por generarVentas. Las funciones de agrupación pueden tener espacio O(1) cuando la cantidad de categorías es fija.

## Mediciones de clientes recurrentes

| Ventas | Primera medición | Segunda medición |
|---:|---:|---:|
| 1000 | 6.973 ms | 7.58 ms |
| 2000 | 22.18 ms | 27.28 ms |
| 4000 | 74.909 ms | 74.032 ms |
| 8000 | 308.21 ms | 315.166 ms |
| 16000 | 1123 ms | 1264 ms |

Las mediciones muestran que el tiempo de ejecución aumenta considerablemente al incrementar la cantidad de ventas, lo cual es consistente con un crecimiento cuadrático.

## Comparación de métodos con 10000 ventas

| Método | Tiempo de ejecución | Resultado |
|---|---:|---:|
| totalCiudadCadena | 3.002 ms | 488480000 |
| totalCiudadDirecto | 0.405 ms | 488480000 |

La comparación de los resultados devolvió true, confirmando que ambas funciones entregaron el mismo valor durante la prueba.

El método directo presentó una reducción aproximada del 86.51 % en el tiempo de ejecución respecto al método cadena.

Aunque ambas funciones tienen una complejidad temporal O(n), el método directo realiza un solo recorrido y evita la creación de arreglos intermedios.

## Proyección

Para 1000000 de ventas:

| Función o clasificación | Proyección |
|---|---|
| Funciones O(1) | Mantienen una cantidad constante de operaciones |
| Funciones O(n) | Aproximadamente 1000000 de iteraciones por recorrido |
| totalCiudadCadena | 300.2 ms |
| totalCiudadDirecto | 40.5 ms |
| clientesRecurrentes | Aproximadamente 82.29 minutos |

La proyección de clientesRecurrentes se calculó utilizando la medición más reciente de 16000 ventas, con un tiempo de 1264 ms y suponiendo un crecimiento cuadrático.

Las proyecciones de totalCiudadCadena y totalCiudadDirecto se calcularon multiplicando por 100 los tiempos obtenidos con 10000 ventas, suponiendo un crecimiento lineal.

Estas proyecciones son estimaciones matemáticas y no mediciones reales con un millón de ventas. Los tiempos pueden variar según los recursos del equipo y las condiciones de ejecución.

Las demás funciones no cuentan con mediciones individuales de tiempo para realizar una proyección en segundos.

## Riesgos

1. Riesgo bajo: funciones de complejidad constante.
2. Riesgo moderado: funciones lineales con un solo recorrido.
3. Riesgo medio: cadenas de métodos que generan arreglos intermedios y aumentan el consumo de memoria.
4. Riesgo alto: ordenamiento cuando aumenta la cantidad de productos distintos.
5. Riesgo crítico: clientesRecurrentes debido a las comparaciones repetidas entre ventas y al aumento considerable del tiempo de ejecución.

## Plan de optimización

La función que se debe optimizar primero es clientesRecurrentes.

Actualmente compara cada venta con las siguientes y verifica si el cliente ya fue registrado. Este trabajo se repite constantemente.

Una posible mejora consiste en utilizar un objeto o Map para almacenar la cantidad de compras de cada cliente durante un solo recorrido.

Al guardar el identificador del cliente y su cantidad de compras, se evitarían las comparaciones repetidas entre ventas y las búsquedas innecesarias.

Con esta mejora se espera reducir la complejidad temporal de O(n²) a O(n), utilizando un espacio auxiliar proporcional a la cantidad de clientes distintos.

La optimización queda pendiente de implementación para el siguiente minireto.

## Conclusión

Las mediciones permitieron identificar las diferencias entre las funciones constantes, lineales y cuadráticas.

El método directo redujo el tiempo de ejecución en aproximadamente un 86.51 % respecto al método cadena durante la prueba con 10000 ventas. Ambas funciones devolvieron el mismo resultado.

La prioridad es optimizar el reporte de clientes recurrentes y reducir la creación de arreglos intermedios cuando sea posible.

Los resultados obtenidos permiten identificar oportunidades de mejora y comprender cómo el crecimiento de los datos afecta el rendimiento del motor de ventas.