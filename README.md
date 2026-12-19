# ☕ Café Origen — Motor de Analítica de Ventas v1.0

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)
![Version](https://img.shields.io/badge/Versión-1.0-795548?style=for-the-badge)

Proyecto de **analítica de ventas** desarrollado en JavaScript, enfocado en el procesamiento, análisis y optimización de información comercial de Café Origen.

El motor permite generar reportes de ventas, identificar patrones de consumo, analizar clientes y productos, y resolver problemas comerciales mediante estructuras de datos y algoritmos eficientes.

---

## 🎯 Objetivos

1. Procesar información comercial mediante JavaScript.
2. Generar indicadores que faciliten la toma de decisiones.
3. Identificar productos destacados y clientes recurrentes.
4. Aplicar estructuras de datos como Set y Map.
5. Analizar la complejidad temporal y espacial de los algoritmos.
6. Optimizar el procesamiento de grandes cantidades de ventas.
7. Construir un motor de analítica capaz de procesar 100.000 ventas en menos de cinco segundos.

---

## 📊 Funcionalidades principales

| Funcionalidad | Descripción |
| :--- | :--- |
| **Resumen general** | Calcula ingresos, unidades vendidas, ticket promedio y venta mayor. |
| **Ventas por ciudad** | Agrupa los ingresos generados en cada ciudad. |
| **Unidades por producto** | Identifica la cantidad de unidades vendidas por producto. |
| **Ranking de productos** | Presenta los tres productos con mayores ingresos. |
| **Reporte por fecha** | Consulta los indicadores de ventas de un día específico. |
| **Clientes recurrentes** | Identifica clientes con más de una compra mediante Set. |
| **Producto estrella** | Identifica el producto con mayor frecuencia por ciudad. |
| **Combos de regalo** | Encuentra dos productos que sumen un valor determinado. |
| **Cliente para cupón** | Identifica el primer cliente con una sola compra. |
| **Mejor semana** | Encuentra los siete días consecutivos con mayores ventas. |
| **Presupuesto comercial** | Encuentra dos precios que se acerquen al presupuesto sin superarlo. |
| **Generador de ventas** | Produce datos simulados para realizar pruebas de rendimiento. |

---

## ❓ Preguntas de negocio que responde

- ¿Cuánto dinero ha generado Café Origen?
- ¿Cuántas unidades se han vendido?
- ¿Cuál es el valor promedio de una venta?
- ¿Cuál fue la venta de mayor valor?
- ¿Cuánto dinero genera cada ciudad?
- ¿Cuáles son los tres productos con mayores ingresos?
- ¿Qué clientes han comprado más de una vez?
- ¿Cuál es el producto estrella de cada ciudad?
- ¿Qué productos pueden formar un combo de regalo?
- ¿Qué cliente puede recibir un cupón de regreso?
- ¿Cuál fue la mejor semana de septiembre?
- ¿Qué combinación de productos aprovecha mejor un presupuesto?

---

## 🗂️ Estructura del proyecto

```text
Cafe-Origen/
├── src/
│   ├── analitica-v01.js
│   ├── analitica.js
│   ├── catalogo.js
│   ├── datos.js
│   ├── explorar.js
│   ├── generador.js
│   ├── medir.js
│   ├── reporte-v01.js
│   ├── reporte.js
│   └── verificar.js
├── bitacora.md
├── README.md
└── RENDIMIENTO.md
```

### Descripción de los archivos

| Archivo | Descripción |
| :--- | :--- |
| `src/analitica-v01.js` | Conserva las funciones originales de la versión 0.1. |
| `src/analitica.js` | Contiene las funciones de análisis y los algoritmos optimizados. |
| `src/catalogo.js` | Contiene el catálogo de productos y las funciones de combos y presupuestos. |
| `src/datos.js` | Contiene los datos originales de ventas. |
| `src/explorar.js` | Exploración inicial de los datos. |
| `src/generador.js` | Genera ventas simuladas para pruebas de rendimiento. |
| `src/medir.js` | Mediciones de rendimiento y operaciones. |
| `src/reporte-v01.js` | Permite ejecutar y medir el reporte original. |
| `src/reporte.js` | Ejecuta el reporte comercial definitivo de la versión 1.0. |
| `src/verificar.js` | Verificación de resultados. |
| `bitacora.md` | Registro del desarrollo, pruebas, decisiones y aprendizajes de los 12 miniretos. |
| `README.md` | Documentación general del producto. |
| `RENDIMIENTO.md` | Documentación de complejidades, mediciones y optimizaciones. |

### 📚 Documentación complementaria

- [Bitácora de desarrollo](./bitacora.md)
- [Informe de rendimiento](./RENDIMIENTO.md)

---

## ⚙️ Instalación y ejecución

### Requisitos

- Node.js instalado.
- Git instalado.
- Una terminal para ejecutar los comandos.

El proyecto fue probado utilizando **Node.js v24.22.0**.

No requiere instalar dependencias externas.

### 1. Clonar el repositorio

```bash
git clone https://github.com/salgadofrancisco920/Cafe-Origen.git
```

### 2. Ingresar a la carpeta

```bash
cd Cafe-Origen
```

### 3. Ejecutar el reporte principal

```bash
node src/reporte.js
```

Este comando utiliza los datos originales del proyecto.

### 4. Ejecutar el reporte con ventas generadas

```bash
node src/reporte.js 10000
```

```bash
node src/reporte.js 100000
```

La cantidad de ventas se recibe mediante `process.argv`.

Se utiliza una semilla con valor `42` para generar datos reproducibles y facilitar la comparación de rendimiento entre versiones.

### 5. Ejecutar las pruebas de analítica

```bash
node src/analitica.js
```

Estas pruebas incluyen mediciones de la función original de clientes recurrentes, por lo que pueden tardar varios segundos.

### 6. Ejecutar las pruebas del catálogo

```bash
node src/catalogo.js
```

### 7. Ejecutar la versión original

```bash
node src/reporte-v01.js 10000
```

```bash
node src/reporte-v01.js 100000
```

Estos comandos permiten comparar el rendimiento de la versión original con el reporte final.

---

## 📈 Resultados del análisis

### Producto estrella por ciudad

Resultados obtenidos utilizando los datos originales:

| Ciudad | Producto estrella |
| :--- | :--- |
| **Medellín** | Origen Huila 500 g |
| **Bogotá** | Origen Nariño 250 g |
| **Cali** | Prensa francesa |
| **Pereira** | Origen Huila 500 g |

### Combo de regalo sugerido

| Producto | Precio |
| :--- | ---: |
| Origen Huila 500 g | $42.000 |
| Origen Sierra 500 g | $45.000 |
| **Total** | **$87.000** |

### Cliente para cupón

El primer cliente identificado con una sola compra en los datos originales fue:

**`CO4`**

### Mejor semana de septiembre

| Indicador | Resultado |
| :--- | :---: |
| Día de inicio | 24 de septiembre |
| Día final | 30 de septiembre |
| Duración | 7 días |
| **Total vendido** | **$3.670.000 COP** |

Este resultado corresponde a los totales diarios de septiembre proporcionados para el análisis de la mejor semana.

### Presupuestos comerciales

Resultados de las pruebas de la función `parMasCercano`:

| Presupuesto | Combinación | Total |
| ---: | :--- | ---: |
| $100.000 | $18.000 + $79.000 | $97.000 |
| $140.000 | $45.000 + $95.000 | $140.000 |
| $40.000 | Sin solución | `null` |

---

## 🧠 Algoritmos y estructuras de datos

| Técnica | Aplicación | Complejidad temporal |
| :--- | :--- | :---: |
| Recorrido directo | Indicadores generales | O(n) |
| Set | Clientes recurrentes | O(n) |
| Map | Conteo de clientes | O(n) |
| Map | Combos de regalo | O(n) |
| Map | Producto estrella por ciudad | O(n) |
| Map | Primer cliente único | O(n) |
| Ventana deslizante | Mejor semana de ventas | O(n) |
| Dos punteros | Presupuesto comercial | O(n log n) |

Las complejidades de Set y Map consideran operaciones de búsqueda e inserción de tiempo constante promedio.

En cada función, `n` representa la cantidad de elementos procesados.

La técnica de dos punteros realiza un recorrido lineal después de ordenar los precios.

---

## ⚡ Análisis de rendimiento

### Optimización de clientes recurrentes

| Cantidad de ventas | Fuerza bruta | Set | Map |
| ---: | ---: | ---: | ---: |
| 1.000 | 5.336 ms | 0.219 ms | 0.339 ms |
| 10.000 | 447.275 ms | 2.734 ms | 1.985 ms |
| 100.000 | 34.332 s | 16.251 ms | 20.088 ms |

La implementación mediante Set fue aproximadamente **2.112 veces más rápida** que la versión original durante la prueba con 100.000 ventas.

Las versiones optimizadas permiten evitar las comparaciones repetidas entre ventas mediante estructuras de datos adicionales.

### Optimización de ingresos por ciudad

Prueba realizada con 10.000 ventas:

| Versión | Tiempo | Resultado |
| :--- | ---: | ---: |
| Cadena de métodos | 3.002 ms | $488.480.000 |
| Recorrido directo | 0.405 ms | $488.480.000 |

El recorrido directo presentó una reducción aproximada del **86,51 %** en el tiempo de ejecución.

Ambas funciones devolvieron el mismo resultado, pero el recorrido directo evita la creación de arreglos intermedios.

### Optimización de la mejor semana

Prueba realizada con 100.000 días generados:

| Versión | Tiempo |
| :--- | ---: |
| Fuerza bruta | 2.612 ms |
| Ventana deslizante | 0.695 ms |

La ventana deslizante fue aproximadamente **3,76 veces más rápida** durante esta prueba.

### Comparación del reporte v0.1 y v1.0

| Cantidad de ventas | v0.1 | v1.0 |
| ---: | ---: | ---: |
| 10.000 | 56.256 ms | 70.722 ms |
| 100.000 | 122.252 ms | 197.517 ms |

Para garantizar que ambas versiones recibieran los mismos datos, se utilizó una semilla de generación con valor `42`.

La versión 1.0 incorpora cinco secciones adicionales respecto a la versión original:

- Clientes recurrentes.
- Producto estrella por ciudad.
- Combo de regalo sugerido.
- Cliente para cupón.
- Mejor semana de septiembre.

Por esta razón, ambas versiones no realizan exactamente la misma cantidad de trabajo.

Aunque el reporte completo v1.0 presenta un tiempo de ejecución mayor, las mediciones individuales demuestran mejoras importantes en los algoritmos optimizados.

Los tiempos registrados incluyen el procesamiento y la salida por consola, pero no la generación de ventas.

### Cumplimiento del objetivo

| Indicador | Resultado |
| :--- | :---: |
| Ventas procesadas | 100.000 |
| Tiempo máximo permitido | 5 segundos |
| Tiempo medido | 197.517 ms |
| Tiempo equivalente | 0.198 segundos |
| Porcentaje del tiempo permitido | 3,95 % |
| **Objetivo de rendimiento** | **Cumplido en la medición** |

Los tiempos corresponden a mediciones realizadas durante el desarrollo y pueden variar según el equipo y las condiciones de ejecución.

Para consultar el análisis completo:

📄 [Informe de rendimiento](./RENDIMIENTO.md)

---

## 🧪 Pruebas y validaciones

Durante el desarrollo se realizaron pruebas con:

- Datos originales de ventas.
- Arreglos vacíos.
- Arreglos con una sola venta.
- Fechas sin registros.
- Ciudades con diferencias de mayúsculas y minúsculas.
- Clientes recurrentes y clientes únicos.
- Combos sin solución.
- Empates entre productos.
- Presupuestos insuficientes.
- Comparaciones entre algoritmos originales y optimizados.
- Grandes cantidades de datos generados.

También se contempla el caso en el que el tamaño de la ventana supera la cantidad de días disponibles.

Las pruebas permitieron verificar el comportamiento de las funciones y comparar los resultados obtenidos mediante diferentes estrategias de resolución.

---

## 📅 Evolución del proyecto

| Minireto | Desarrollo |
| :---: | :--- |
| 01 | Exploración del repositorio y los datos. |
| 02 | Indicadores básicos de ventas. |
| 03 | Métodos de arreglos, agrupaciones y rankings. |
| 04 | Primer reporte comercial v0.1. |
| 05 | Generación de ventas y medición de operaciones. |
| 06 | Análisis del rendimiento de clientes recurrentes. |
| 07 | Comparación de tiempo y memoria. |
| 08 | Informe de rendimiento v0.2. |
| 09 | Optimización mediante Set y Map. |
| 10 | Combos de regalo y conteo de frecuencias. |
| 11 | Ventana deslizante y técnica de dos punteros. |
| 12 | Integración y lanzamiento de Café Origen v1.0. |

### Versiones del producto

| Versión | Descripción |
| :---: | :--- |
| **v0.1** | Primera versión del motor con indicadores y reportes comerciales. |
| **v0.2** | Análisis de complejidades, mediciones y planificación de optimizaciones. |
| **v1.0** | Integración de algoritmos optimizados, nuevas funcionalidades y documentación final. |

El proceso de desarrollo se encuentra documentado en la [bitácora del proyecto](./bitacora.md).

---

## 🛠️ Tecnologías utilizadas

- **JavaScript:** desarrollo de funciones, algoritmos y procesamiento de datos.
- **Node.js:** ejecución del motor de analítica desde la terminal.
- **CommonJS:** organización e integración de módulos mediante require y module.exports.
- **Git:** control de versiones y seguimiento del desarrollo.
- **GitHub:** almacenamiento y gestión del repositorio.
- **Visual Studio Code:** entorno de desarrollo.
- **Markdown:** documentación técnica del producto.

---

## 📚 Aprendizajes

El desarrollo de Café Origen permitió fortalecer conocimientos relacionados con:

- Lógica de programación.
- Funciones y modularización.
- Arreglos y objetos.
- Métodos map, filter y reduce.
- Estructuras de datos Set y Map.
- Complejidad temporal y espacial.
- Optimización de algoritmos.
- Ventana deslizante.
- Técnica de dos punteros.
- Resolución de problemas comerciales.
- Medición de rendimiento.
- Control de versiones y documentación técnica.

---

## 👤 Autor

- **Nombre:** Francisco Javier Salgado Hernández
- **Clan:** Tesla
- **Formación:** Desarrollo de Software — Riwi
- **GitHub:** [@salgadofrancisco920](https://github.com/salgadofrancisco920)

---

<p align="center">
    <strong>☕ Café Origen — Analítica de Ventas v1.0</strong>
</p>

<p align="center">
    <em>"El éxito no es definitivo; el aprendizaje sí."</em>
</p>