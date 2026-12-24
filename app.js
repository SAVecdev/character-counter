const textarea = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const restantes = document.getElementById("restantes");
const advertencia = document.getElementById("advertencia");
const reiniciar = document.getElementById("reiniciar");
const avance = document.getElementById("avance");

function actualizarInterfaz() {
  const limite = textarea.maxLength;
  const { actual, queda, llegoAlLimite } = actualizarContador(textarea.value, limite);

  avance.style.width = (actual / limite) * 100 + "%";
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
