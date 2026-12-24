function actualizarContador(texto, limite = 120) {
  const actual = texto.length;
  const queda = Math.max(0, limite - actual);
  const llegoAlLimite = actual >= limite;

  return { actual, queda, llegoAlLimite };
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = actualizarContador;
}
