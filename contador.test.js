const test = require("node:test");
const assert = require("node:assert/strict");
const actualizarContador = require("./contador.js");

test("el texto vacío deja disponibles los 120 caracteres predeterminados", () => {
  assert.deepEqual(actualizarContador(""), {
    actual: 0, queda: 120, llegoAlLimite: false
  });
});

test("cuenta espacios y saltos de línea con un límite personalizado", () => {
  assert.deepEqual(actualizarContador("a b\nc", 10), {
    actual: 5, queda: 5, llegoAlLimite: false
  });
});

test("activa el aviso al llegar exactamente al límite", () => {
  assert.deepEqual(actualizarContador("Hola", 4), {
    actual: 4, queda: 0, llegoAlLimite: true
  });
});

test("al superar el límite conserva el total y evita restantes negativos", () => {
  assert.deepEqual(actualizarContador("Hola", 3), {
    actual: 4, queda: 0, llegoAlLimite: true
  });
});

// Los valores esperados son unidades UTF-16, igual que en maxlength.
const casosEspeciales = [
  ["tildes, eñe y diéresis", "áéíóúñü", 7],
  ["signos de apertura y cierre", "¿Qué tal? ¡Sí!", 14],
  ["símbolos y monedas", "@#%&€£¥©", 8],
  ["comillas y barra invertida", "\"'\\", 3],
  ["etiquetas como texto literal", "<b>ñ</b>", 8],
  ["alfabetos distintos", "你好ΩЖش", 5],
  ["espacios al inicio y al final", "  ñ  ", 5],
  ["tabulación y salto de línea de Windows", "\t\r\n", 3],
  ["espacio de ancho cero", "a\u200Bb", 3],
  ["vocal con acento combinado", "e\u0301", 2],
  ["emoji simple", "😀", 2],
  ["emoji con tono de piel", "👍🏽", 4],
  ["emoji unido por un carácter invisible", "👩‍💻", 5],
  ["bandera formada por dos indicadores regionales", "🇲🇽", 4]
];

for (const [nombre, texto, unidades] of casosEspeciales) {
  test("cuenta " + nombre, () => {
    assert.deepEqual(actualizarContador(texto, 20), {
      actual: unidades, queda: 20 - unidades, llegoAlLimite: false
    });
  });
}

test("60 emojis de dos unidades alcanzan el límite predeterminado", () => {
  assert.deepEqual(actualizarContador("😀".repeat(60)), {
    actual: 120, queda: 0, llegoAlLimite: true
  });
});

test("un emoji puede superar el límite cuando solo queda una unidad", () => {
  assert.deepEqual(actualizarContador("a".repeat(119) + "😀"), {
    actual: 121, queda: 0, llegoAlLimite: true
  });
});
