const textarea = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const restantes = document.getElementById("restantes");
const advertencia = document.getElementById("advertencia");
const reiniciar = document.getElementById("reiniciar");
const progreso = document.getElementById("progreso");
const avance = document.getElementById("avance");

function actualizarInterfaz() {
  const limite = textarea.maxLength;
  const { actual, queda, llegoAlLimite } = actualizarContador(textarea.value, limite);

  const usados = Math.min(actual, limite);
  progreso.setAttribute("aria-valuemax", limite);
  progreso.setAttribute("aria-valuenow", usados);
  progreso.setAttribute("aria-valuetext", `${actual} de ${limite} caracteres`);
  avance.style.width = (usados / limite) * 100 + "%";
  contador.textContent = `${actual} / ${limite} caracteres`;
  restantes.textContent = `${queda} ${queda === 1 ? "restante" : "restantes"}`;

  contador.classList.toggle("limite", llegoAlLimite);
  textarea.classList.toggle("limite-alcanzado", llegoAlLimite);
  advertencia.classList.toggle("visible", llegoAlLimite);
}

textarea.addEventListener("input", actualizarInterfaz);
reiniciar.addEventListener("click", () => {
  textarea.value = "";
  actualizarInterfaz();
  textarea.focus();
});
actualizarInterfaz();
