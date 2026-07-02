// Modulo de consultas: guarda, ordena y muestra el historial del paciente.
const CONSULTATIONS_KEY = "nutriESP_consultas";

// Lee todas las consultas guardadas en el navegador.
export function obtenerConsultas() {
  const consultasGuardadas = localStorage.getItem(CONSULTATIONS_KEY);
  return consultasGuardadas ? JSON.parse(consultasGuardadas) : [];
}

export function guardarConsultas(consultas) {
  localStorage.setItem(CONSULTATIONS_KEY, JSON.stringify(consultas));
}

// Filtra por paciente y ordena de la consulta mas reciente a la mas antigua.
export function obtenerConsultasPorPaciente(idPaciente) {
  return obtenerConsultas()
    .filter((consulta) => consulta.idPaciente === idPaciente)
    .sort((a, b) => {
      const fechaA = new Date(`${a.fecha}T${a.hora}`);
      const fechaB = new Date(`${b.fecha}T${b.hora}`);
      return fechaB - fechaA;
    });
}

// Crea una consulta nueva o actualiza una existente si ya tiene id.
export function guardarConsulta(datosConsulta) {
  const consultas = obtenerConsultas();

  if (datosConsulta.id) {
    const indice = consultas.findIndex((consulta) => consulta.id === datosConsulta.id);

    if (indice !== -1) {
      consultas[indice] = {
        ...consultas[indice],
        ...datosConsulta,
        actualizadaEn: new Date().toISOString()
      };
      guardarConsultas(consultas);
      return consultas[indice];
    }
  }

  const nuevaConsulta = {
    ...datosConsulta,
    id: crypto.randomUUID(),
    creadaEn: new Date().toISOString()
  };

  consultas.push(nuevaConsulta);
  guardarConsultas(consultas);

  return nuevaConsulta;
}

export function buscarConsultaPorId(idConsulta) {
  return obtenerConsultas().find((consulta) => consulta.id === idConsulta) || null;
}

// Dibuja el historial visible y conecta el boton de edicion.
export function renderizarHistorial(contenedor, idPaciente, onEditar) {
  if (!idPaciente) {
    contenedor.classList.add("empty");
    contenedor.textContent = "Selecciona un paciente para consultar su historial.";
    return;
  }

  const consultas = obtenerConsultasPorPaciente(idPaciente);

  if (consultas.length === 0) {
    contenedor.classList.add("empty");
    contenedor.textContent = "Este paciente aun no tiene consultas registradas.";
    return;
  }

  contenedor.classList.remove("empty");
  contenedor.innerHTML = "";

  consultas.forEach((consulta) => {
    const article = document.createElement("article");
    article.className = "consultation-card";

    article.innerHTML = `
      <header>
        <div>
          <time>${consulta.fecha} - ${consulta.hora}</time>
          <h3>Consulta registrada</h3>
        </div>
        <button type="button" class="secondary">Editar</button>
      </header>
      <div>
        <strong>Evolucion</strong>
        <p>${consulta.evolucion}</p>
      </div>
      <div>
        <strong>Plan de alimentacion</strong>
        <p>${consulta.plan}</p>
      </div>
    `;

    article.querySelector("button").addEventListener("click", () => onEditar(consulta.id));
    contenedor.appendChild(article);
  });
}
