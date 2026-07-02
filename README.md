# Nutri ESP Control de Versiones

Proyecto web sencillo para la practica **PRACTICA 1 DE LA UNIDAD 2 Control de Versiones**.

La aplicacion simula un sistema local para una clinica de nutricion llamada **Nutri ESP**. Permite iniciar sesion con el nombre del nutriologo, registrar pacientes, calcular su IMC y guardar consultas con historial cronologico.

## Funciones principales

- Login del nutriologo con `sessionStorage`.
- Proteccion del panel: si no hay sesion activa, regresa a `index.html`.
- Registro de pacientes con nombre, edad, peso y altura.
- Calculo automatico de IMC.
- Diagnostico automatico: bajo peso, peso normal, sobrepeso u obesidad.
- Guardado de pacientes en `localStorage`.
- Seleccion de pacientes ya registrados para futuras consultas.
- Registro de consultas con fecha, hora, evolucion y plan de alimentacion.
- Historial actualizado en pantalla sin recargar la pagina.
- Consultas ordenadas de la mas reciente a la mas antigua.
- Edicion de consultas existentes sin duplicarlas.

## Tecnologias usadas

- HTML5
- CSS3
- JavaScript
- ES Modules
- `sessionStorage`
- `localStorage`

## Estructura del proyecto

```text
nutri-esp-control-versiones/
├── index.html
├── panel.html
├── css/
│   └── styles.css
├── js/
│   ├── auth.js
│   ├── pacientes.js
│   ├── consultas.js
│   └── main.js
└── README.md
```

## Como abrirlo localmente

Como el proyecto usa ES Modules, se recomienda abrirlo con un servidor local.

Opcion con Visual Studio Code:

1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extension **Live Server**.
3. Haz clic derecho sobre `index.html`.
4. Selecciona **Open with Live Server**.

Opcion con terminal:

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

## Nota para produccion

Los archivos JavaScript usan rutas relativas correctas para ES Modules, por ejemplo:

```js
import { agregarPaciente } from "./pacientes.js";
```

Por eso el proyecto puede subirse a plataformas como Vercel, Netlify o Render como sitio estatico.
