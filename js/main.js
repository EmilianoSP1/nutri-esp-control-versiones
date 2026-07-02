// Modulo principal: conecta la interfaz del panel con autenticacion, pacientes y consultas.
import { cerrarSesion, protegerPanel } from "./auth.js";
import {
  agregarPaciente,
  buscarPacientePorId,
  calcularImc,
  obtenerDiagnostico,
  renderizarPacientes,
  renderizarResumenPaciente
} from "./pacientes.js";
import {
  buscarConsultaPorId,
  guardarConsulta,
  renderizarHistorial
} from "./consultas.js";

const nutriologo = protegerPanel();

const nombreNutriologoActivo = document.querySelector("#nombreNutriologoActivo");
const btnCerrarSesion = document.querySelector("#btnCerrarSesion");
const formPaciente = document.querySelector("#formPaciente");
const nombrePaciente = document.querySelector("#nombrePaciente");
const edadPaciente = document.querySelector("#edadPaciente");
const pesoPaciente = document.querySelector("#pesoPaciente");
const alturaPaciente = document.querySelector("#alturaPaciente");
const vistaImc = document.querySelector("#vistaImc");
const vistaDiagnostico = document.querySelector("#vistaDiagnostico");
const mensajePaciente = document.querySelector("#mensajePaciente");
const selectPaciente = document.querySelector("#selectPaciente");
const datosPaciente = document.querySelector("#datosPaciente");
const formConsulta = document.querySelector("#formConsulta");
const consultaId = document.querySelector("#consultaId");
const fechaConsulta = document.querySelector("#fechaConsulta");
const horaConsulta = document.querySelector("#horaConsulta");
const evolucionConsulta = document.querySelector("#evolucionConsulta");
const planConsulta = document.querySelector("#planConsulta");
const btnGuardarConsulta = document.querySelector("#btnGuardarConsulta");
const btnCancelarEdicion = document.querySelector("#btnCancelarEdicion");
const historialConsultas = document.querySelector("#historialConsultas");
const mensajeConsulta = document.querySelector("#mensajeConsulta");

// Prepara datos iniciales del panel cuando existe una sesion valida.
function iniciarPanel() {
  if (!nutriologo) {
    return;
  }

  nombreNutriologoActivo.textContent = `Nutriologo: ${nutriologo}`;
  renderizarPacientes(selectPaciente);
  establecerFechaHoraActual();
  actualizarImcPreview();
  actualizarPacienteSeleccionado();
}

// Usa la fecha y hora actuales como valores iniciales de la consulta.
function establecerFechaHoraActual() {
  const ahora = new Date();
  const fecha = ahora.toISOString().slice(0, 10);
  const hora = ahora.toTimeString().slice(0, 5);

  fechaConsulta.value = fecha;
  horaConsulta.value = hora;
}

// Actualiza el IMC mostrado mientras se escribe peso o altura.
function actualizarImcPreview() {
  const imc = calcularImc(pesoPaciente.value, alturaPaciente.value);

  vistaImc.textContent = imc || "--";
  vistaDiagnostico.textContent = imc ? obtenerDiagnostico(imc) : "Completa peso y altura";
}

// Muestra mensajes de validacion dentro de cada formulario.
function mostrarMensaje(contenedor, texto) {
  contenedor.textContent = texto;
  contenedor.classList.remove("hidden");
}

function limpiarMensaje(contenedor) {
  contenedor.textContent = "";
  contenedor.classList.add("hidden");
}

// Revisa los datos del paciente antes de guardarlos.
function validarPaciente() {
  const nombre = nombrePaciente.value.trim();
  const edad = Number(edadPaciente.value);
  const peso = Number(pesoPaciente.value);
  const altura = Number(alturaPaciente.value);

  if (!nombre) {
    return "Escribe el nombre del paciente.";
  }

  if (!Number.isInteger(edad) || edad < 1 || edad > 120) {
    return "La edad debe ser un numero entero entre 1 y 120.";
  }

  if (!peso || peso <= 0) {
    return "El peso debe ser mayor a 0 kg.";
  }

  if (!altura || altura < 30 || altura > 250) {
    return "La altura debe estar entre 30 cm y 250 cm.";
  }

  return "";
}

// Revisa que la consulta tenga paciente, fecha, hora y notas.
function validarConsulta() {
  if (!selectPaciente.value) {
    return "Primero selecciona un paciente.";
  }

  if (!fechaConsulta.value) {
    return "Selecciona la fecha de la consulta.";
  }

  if (!horaConsulta.value) {
    return "Selecciona la hora de la consulta.";
  }

  if (!evolucionConsulta.value.trim()) {
    return "Escribe la evolucion del paciente.";
  }

  if (!planConsulta.value.trim()) {
    return "Escribe el plan de alimentacion.";
  }

  return "";
}

function limpiarFormularioPaciente() {
  formPaciente.reset();
  actualizarImcPreview();
  limpiarMensaje(mensajePaciente);
  nombrePaciente.focus();
}

// Limpia el formulario para capturar una nueva consulta.
function limpiarFormularioConsulta() {
  formConsulta.reset();
  consultaId.value = "";
  btnGuardarConsulta.textContent = "Guardar consulta";
  btnCancelarEdicion.classList.add("hidden");
  limpiarMensaje(mensajeConsulta);
  establecerFechaHoraActual();
}

// Actualiza resumen e historial al cambiar de paciente.
function actualizarPacienteSeleccionado() {
  const paciente = buscarPacientePorId(selectPaciente.value);

  renderizarResumenPaciente(datosPaciente, paciente);
  renderizarHistorial(historialConsultas, selectPaciente.value, cargarConsultaParaEditar);
  limpiarFormularioConsulta();
}

// Carga una consulta existente en el formulario para editarla.
function cargarConsultaParaEditar(idConsulta) {
  const consulta = buscarConsultaPorId(idConsulta);

  if (!consulta) {
    return;
  }

  consultaId.value = consulta.id;
  fechaConsulta.value = consulta.fecha;
  horaConsulta.value = consulta.hora;
  evolucionConsulta.value = consulta.evolucion;
  planConsulta.value = consulta.plan;
  btnGuardarConsulta.textContent = "Actualizar consulta";
  btnCancelarEdicion.classList.remove("hidden");
  evolucionConsulta.focus();
}

btnCerrarSesion.addEventListener("click", cerrarSesion);

[pesoPaciente, alturaPaciente].forEach((input) => {
  input.addEventListener("input", actualizarImcPreview);
});

[nombrePaciente, edadPaciente, pesoPaciente, alturaPaciente].forEach((input) => {
  input.addEventListener("input", () => limpiarMensaje(mensajePaciente));
});

[selectPaciente, fechaConsulta, horaConsulta, evolucionConsulta, planConsulta].forEach((input) => {
  input.addEventListener("input", () => limpiarMensaje(mensajeConsulta));
  input.addEventListener("change", () => limpiarMensaje(mensajeConsulta));
});

formPaciente.addEventListener("submit", (event) => {
  event.preventDefault();

  const errorPaciente = validarPaciente();

  if (errorPaciente) {
    mostrarMensaje(mensajePaciente, errorPaciente);
    return;
  }

  const paciente = agregarPaciente({
    nombre: nombrePaciente.value,
    edad: edadPaciente.value,
    peso: pesoPaciente.value,
    altura: alturaPaciente.value
  });

  renderizarPacientes(selectPaciente, paciente.id);
  limpiarFormularioPaciente();
  actualizarPacienteSeleccionado();
});

selectPaciente.addEventListener("change", actualizarPacienteSeleccionado);

formConsulta.addEventListener("submit", (event) => {
  event.preventDefault();

  const errorConsulta = validarConsulta();

  if (errorConsulta) {
    mostrarMensaje(mensajeConsulta, errorConsulta);
    return;
  }

  guardarConsulta({
    id: consultaId.value,
    idPaciente: selectPaciente.value,
    fecha: fechaConsulta.value,
    hora: horaConsulta.value,
    evolucion: evolucionConsulta.value.trim(),
    plan: planConsulta.value.trim()
  });

  limpiarFormularioConsulta();
  renderizarHistorial(historialConsultas, selectPaciente.value, cargarConsultaParaEditar);
});

btnCancelarEdicion.addEventListener("click", limpiarFormularioConsulta);

iniciarPanel();
