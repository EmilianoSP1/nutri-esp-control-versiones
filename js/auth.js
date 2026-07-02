// Modulo de autenticacion: maneja la sesion del nutriologo y protege el panel.
const SESSION_KEY = "nutriESP_nutriologo";

// Guarda el nombre del nutriologo solo durante la sesion actual del navegador.
export function guardarSesion(nombre) {
  sessionStorage.setItem(SESSION_KEY, nombre.trim());
}

export function obtenerNutriologo() {
  return sessionStorage.getItem(SESSION_KEY);
}

export function cerrarSesion() {
  sessionStorage.removeItem(SESSION_KEY);
  window.location.href = "./index.html";
}

// Evita que alguien entre a panel.html sin haber iniciado sesion.
export function protegerPanel() {
  const nutriologo = obtenerNutriologo();

  if (!nutriologo) {
    window.location.href = "./index.html";
    return null;
  }

  return nutriologo;
}

// Conecta el formulario de login con el guardado de sesion.
export function iniciarLogin() {
  const formLogin = document.querySelector("#loginForm");

  if (!formLogin) {
    return;
  }

  formLogin.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.querySelector("#nombreNutriologo").value.trim();

    if (!nombre) {
      return;
    }

    guardarSesion(nombre);
    window.location.href = "./panel.html";
  });
}

iniciarLogin();
