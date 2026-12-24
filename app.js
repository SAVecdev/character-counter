const textarea = document.getElementById("mensaje");
const contador = document.getElementById("contador");
const restantes = document.getElementById("restantes");
const advertencia = document.getElementById("advertencia");
const reiniciar = document.getElementById("reiniciar");
const progreso = document.getElementById("progreso");
const avance = document.getElementById("avance");

function actualizarInterfaz() {
  const limite = textarea.maxLength;
  if (textarea.value.length > limite) {
    // Si el corte cae dentro de un grafema, exclúyelo completo.
    const segmentos = new Intl.Segmenter("es", { granularity: "grapheme" });
    const corte = segmentos.segment(textarea.value).containing(limite).index;
    textarea.value = textarea.value.slice(0, corte);
  }

  const { actual, queda, llegoAlLimite } = actualizarContador(textarea.value, limite);

  progreso.setAttribute("aria-valuemax", limite);
  progreso.setAttribute("aria-valuenow", actual);
  progreso.setAttribute("aria-valuetext", `${actual} de ${limite} caracteres`);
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
