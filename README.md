# Conversor de Divisas en React

Aplicación web desarrollada 100% en **React** que permite convertir una cantidad en dólares estadounidenses (**USD**) a **Bolivianos (Bs.)** y **Euros (EUR)** utilizando distintos tipos de cambio seleccionables.

## Funcionalidades

- Ingreso de montos numéricos en dólares (admite decimales).
- Selección de tipo de cambio en **Bolivianos (Bs.)**: `6.96`, `7`, `8`, `9`, `10`, `11` y `12.5`.
- Selección de tipo de cambio en **Euros (EUR)**: `0.86`, `0.90`, `0.95` y `1`.
- Cálculo simultáneo de ambas divisas con formato a dos decimales al presionar **Aceptar**.

## Conceptos de React utilizados

El proyecto está resuelto de forma minimalista usando únicamente dos hooks nativos de React:

- **`useRef`**: Lee los valores del `<input>` y los `<select>` directamente al momento de enviar el formulario, evitando re-renderizados innecesarios mientras el usuario escribe.
- **`useState`**: Almacena los resultados calculados (`bolivianos` y `euros`) para actualizar la interfaz automáticamente.
- **Componentes y Props**: Separación clara de responsabilidades donde `Conversor` maneja la lógica y envía los resultados mediante `props` al componente presentacional `Resultado`.

## Estructura del proyecto

```text
src/
├── componentes/
│   ├── Conversor.jsx   # Formulario, lógica de cálculo (useRef y useState)
│   └── Resultado.jsx   # Componente presentacional que recibe los resultados por props
├── estilos/
│   └── Conversor.css   # Estilos visuales del conversor
├── index.css           # Estilos globales
└── main.jsx            # Punto de entrada y montaje de la aplicación
```

## Cómo ejecutar el proyecto

1. **Clonar el repositorio** (o descargar los archivos del proyecto):
   ```bash
   git clone <url-del-repositorio>
   cd <nombre-del-proyecto>
   ```

2. **Instalar las dependencias**:
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run dev
   ```

4. Abrir en el navegador la dirección que indique la terminal (por lo general `http://localhost:5173`).

## Tecnologías

- **React** (Componentes funcionales, `useRef`, `useState`, Props)
- **Vite** (Entorno de desarrollo)
- **HTML5 semántico y CSS3** (Grid y Flexbox)