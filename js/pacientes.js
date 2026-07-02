// Modulo de pacientes: registra datos antropometricos y calcula IMC.
const PATIENTS_KEY = "nutriESP_pacientes";

// Lee la lista de pacientes guardada en el navegador.
export function obtenerPacientes() {
  const pacientesGuardados = localStorage.getItem(PATIENTS_KEY);
  return pacientesGuardados ? JSON.parse(pacientesGuardados) : [];
}

export function guardarPacientes(pacientes) {
  localStorage.setItem(PATIENTS_KEY, JSON.stringify(pacientes));
}

// Calcula el IMC usando peso en kg y altura en centimetros.
export function calcularImc(peso, alturaCm) {
  const alturaMetros = Number(alturaCm) / 100;

  if (!Number(peso) || !alturaMetros) {
    return 0;
  }

  return Number((Number(peso) / (alturaMetros * alturaMetros)).toFixed(2));
}

// Clasifica el IMC con los rangos basicos usados en la practica.
export function obtenerDiagnostico(imc) {
  if (!imc) {
    return "Sin diagnostico";
  }

  if (imc < 18.5) {
    return "Bajo peso";
  }

  if (imc < 25) {
    return "Peso normal";
  }

  if (imc < 30) {
    return "Sobrepeso";
  }

  return "Obesidad";
}

// Prepara el objeto completo del paciente antes de guardarlo.
export function crearPaciente({ nombre, edad, peso, altura }) {
  const imc = calcularImc(peso, altura);
  const diagnostico = obtenerDiagnostico(imc);

  return {
    id: crypto.randomUUID(),
    nombre: nombre.trim(),
    edad: Number(edad),
    peso: Number(peso),
    altura: Number(altura),
    imc,
    diagnostico,
    creadoEn: new Date().toISOString()
  };
}

// Agrega un paciente nuevo sin borrar los anteriores.
export function agregarPaciente(datosPaciente) {
  const pacientes = obtenerPacientes();
  const paciente = crearPaciente(datosPaciente);

  pacientes.push(paciente);
  guardarPacientes(pacientes);

  return paciente;
}

export function buscarPacientePorId(idPaciente) {
  return obtenerPacientes().find((paciente) => paciente.id === idPaciente) || null;
}

// Llena el menu desplegable con los pacientes disponibles.
export function renderizarPacientes(selectPaciente, idSeleccionado = "") {
  const pacientes = obtenerPacientes();

  selectPaciente.innerHTML = '<option value="">Selecciona un paciente</option>';

  pacientes.forEach((paciente) => {
    const option = document.createElement("option");
    option.value = paciente.id;
    option.textContent = paciente.nombre;
    selectPaciente.appendChild(option);
  });

  selectPaciente.value = idSeleccionado;
}

// Muestra en pantalla los datos principales del paciente seleccionado.
export function renderizarResumenPaciente(contenedor, paciente) {
  if (!paciente) {
    contenedor.classList.add("empty");
    contenedor.textContent = "Selecciona un paciente para ver sus datos.";
    return;
  }

  contenedor.classList.remove("empty");
  contenedor.innerHTML = `
    <strong>${paciente.nombre}</strong><br>
    Edad: ${paciente.edad} anos<br>
    Peso: ${paciente.peso} kg | Altura: ${paciente.altura} cm<br>
    IMC: ${paciente.imc} | <span class="diagnosis">${paciente.diagnostico}</span>
  `;
}
