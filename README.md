# Pokédex Pokémon por Regiones

## Descripción

Aplicación web desarrollada con HTML5, CSS3 y JavaScript que consume información desde la PokéAPI para mostrar Pokémon organizados por regiones o generaciones. La información es obtenida dinámicamente mediante peticiones a una API REST y presentada mediante tarjetas generadas desde JavaScript.

---

## API utilizada

### PokéAPI

Sitio web oficial:

https://pokeapi.co/

Documentación:

https://pokeapi.co/docs/v2

---

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- API REST
- Fetch API
- Programación Asíncrona (async/await)

---

## Características principales

- Visualización de Pokémon por regiones.
- Regiones disponibles:
  - Kanto
  - Johto
  - Hoenn
  - Sinnoh
  - Unova
  - Kalos
  - Alola
  - Galar
  - Paldea

- Número oficial de la Pokédex (#001 - #1025).
- Búsqueda por nombre.
- Imagen de cada Pokémon.
- Imagen oficial ampliada.
- Descripción estilo Pokédex.
- Sonido oficial del Pokémon.
- Evoluciones.
- Tipos traducidos al español.
- Habilidades traducidas al español.
- Estadísticas:
  - HP
  - Ataque
  - Defensa
  - Velocidad
- Tarjetas generadas dinámicamente.
- Colores personalizados según el tipo del Pokémon.
- Fondo diferente para cada región.
- Diseño responsive.
- Animaciones para la ventana modal.

---

## Técnicas modernas de JavaScript implementadas

### async/await

Se utiliza para realizar peticiones asíncronas a la PokéAPI y procesar la información obtenida.

### Funciones de flecha

Se emplean funciones de flecha para simplificar el código y mejorar la legibilidad.

### Desestructuración de objetos

Permite extraer propiedades de los objetos obtenidos desde la API.

Ejemplo:

```javascript
const {
    id,
    name,
    height,
    weight,
    sprites,
    abilities,
    types,
    stats
} = pokemon;
```

### Métodos de arreglos

#### map()

Utilizado para recorrer colecciones y generar información dinámica.

#### forEach()

Empleado para procesar elementos de diferentes colecciones.

#### filter()

Utilizado para implementar el buscador de Pokémon.

---

## Estructura del proyecto

```text
PokemonAPI
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

---

## Funcionamiento

1. El usuario selecciona una región.
2. Se realiza una consulta a la PokéAPI.
3. La información es procesada mediante JavaScript.
4. Las tarjetas son generadas dinámicamente.
5. Al seleccionar un Pokémon se despliega una ventana con:
   - Imagen oficial.
   - Descripción de la Pokédex.
   - Sonido oficial.
   - Evoluciones.

---

## Autor

Francisco Ismael Zamora Toaza

---

## Carrera

Desarrollo de Software

---

## Asignatura

Diseño Web

---

## Docente

Ing. Ernesto Robles, Msc.

---

## Instituto

Instituto Superior Universitario Almirante Illingworth (AITEC)

---

## Referencias

- PokéAPI. (2025). PokéAPI. https://pokeapi.co/

- PokéAPI. (2025). Documentation. https://pokeapi.co/docs/v2

- Mozilla Developer Network. (2025). Fetch API. https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

- Mozilla Developer Network. (2025). JavaScript Guide. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide

- World Wide Web Consortium (W3C). (2025). HTML5. https://html.spec.whatwg.org/

- World Wide Web Consortium (W3C). (2025). CSS. https://www.w3.org/Style/CSS/
