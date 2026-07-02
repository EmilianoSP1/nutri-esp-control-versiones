# Nutri ESP Control de Versiones

## Nombre del proyecto

**Nutri ESP Control de Versiones** es una aplicacion web escolar para una clinica de nutricion llamada **Nutri ESP**.

## Objetivo

El objetivo del proyecto es facilitar el trabajo basico de un nutriologo durante una consulta. La aplicacion permite iniciar sesion con el nombre del nutriologo, registrar pacientes, calcular su IMC de forma automatica y guardar consultas con historial cronologico.

Este proyecto tambien sirve como practica de control de versiones, por lo que su codigo esta separado en archivos HTML, CSS y JavaScript modular.

## Tecnologias usadas

- HTML5 para la estructura de las pantallas.
- CSS3 para el diseno visual del sistema.
- JavaScript para la logica de la aplicacion.
- ES Modules para separar el codigo por responsabilidades.
- `sessionStorage` para mantener activa la sesion del nutriologo.
- `localStorage` para guardar pacientes y consultas en el navegador.

## Funciones principales

- Pantalla de login para que el nutriologo escriba su nombre.
- Proteccion del panel: si no hay sesion activa, el usuario regresa a `index.html`.
- Registro de pacientes con nombre, edad, peso y altura.
- Calculo automatico del IMC.
- Diagnostico automatico segun el IMC: bajo peso, peso normal, sobrepeso u obesidad.
- Lista de pacientes registrados para seleccionarlos en consultas futuras.
- Registro de consultas con fecha, hora, evolucion y plan de alimentacion.
- Historial de consultas actualizado en pantalla sin recargar la pagina.
- Orden del historial de la consulta mas reciente a la mas antigua.
- Edicion de consultas existentes sin duplicarlas.

## Uso de almacenamiento local

El sistema no usa base de datos en servidor porque es una practica inicial. En su lugar usa almacenamiento del navegador:

- `sessionStorage`: guarda el nombre del nutriologo mientras la sesion del navegador esta activa. Si se cierra la sesion, se elimina este dato.
- `localStorage`: guarda los pacientes registrados y sus consultas para que sigan disponibles aunque se cierre y vuelva a abrir el navegador.

## Estructura del proyecto

```text
nutri-esp-control-versiones/
|-- index.html
|-- panel.html
|-- css/
|   |-- styles.css
|-- js/
|   |-- auth.js
|   |-- pacientes.js
|   |-- consultas.js
|   |-- main.js
|-- README.md
```

## Como abrirlo localmente

Como el proyecto usa ES Modules, se recomienda abrirlo con un servidor local.

### Opcion con Visual Studio Code

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extension **Live Server**.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

### Opcion con terminal

1. Abre una terminal dentro de la carpeta del proyecto.
2. Ejecuta este comando:

```bash
python -m http.server 5500
```

3. Abre en el navegador:

```text
http://localhost:5500
```

4. Escribe el nombre del nutriologo y entra al panel.

## Archivos JavaScript

- `auth.js`: controla login, logout y proteccion del panel.
- `pacientes.js`: registra pacientes, calcula IMC, asigna diagnostico y lista pacientes.
- `consultas.js`: crea, lista y edita consultas.
- `main.js`: conecta los formularios con las funciones de pacientes, consultas y autenticacion.

## Nota para produccion

Los archivos JavaScript usan rutas relativas correctas para ES Modules, por ejemplo:

```js
import { agregarPaciente } from "./pacientes.js";
```

Por eso el proyecto puede publicarse como sitio estatico en plataformas como Vercel, Netlify o Render.
