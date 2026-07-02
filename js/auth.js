const SESSION_KEY = "nutriESP_nutriologo";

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

export function protegerPanel() {
  const nutriologo = obtenerNutriologo();

  if (!nutriologo) {
    window.location.href = "./index.html";
    return null;
  }

  return nutriologo;
}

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
