const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const actualizarContador = require("./contador.js");

function simularInterfaz(valorInicial = "") {
  const elementos = {};
  const document = {
    getElementById(id) {
      return elementos[id] ??= {
        value: valorInicial,
        maxLength: 120,
        style: {},
        classList: { toggle(clase, activa) { this[clase] = activa; } },
        setAttribute(nombre, valor) { this[nombre] = String(valor); },
        addEventListener(evento, manejar) { this[evento] = manejar; }
      };
    }
  };
  const codigo = fs.readFileSync(require.resolve("./app.js"), "utf8");
  vm.runInNewContext(codigo, { document, actualizarContador });
  return elementos;
}

test("recorta el valor inicial antes de actualizar la barra y el aviso", () => {
  const ui = simularInterfaz("a".repeat(120) + "extra");
  assert.equal(ui.mensaje.value, "a".repeat(120));
  assert.equal(ui.contador.textContent, "120 / 120 caracteres");
  assert.equal(ui.avance.style.width, "100%");
  assert.equal(ui.progreso["aria-valuenow"], "120");
  assert.equal(ui.advertencia.classList.visible, true);
});

for (const simbolo of ["😀", "👩‍💻", "e\u0301"]) {
  test("evita cortar " + simbolo + " al recibir una entrada excesiva", () => {
    const ui = simularInterfaz();
    ui.mensaje.value = "a".repeat(119) + simbolo;
    ui.mensaje.input();
    assert.equal(ui.mensaje.value, "a".repeat(119));
    assert.equal(ui.restantes.textContent, "1 restante");
    assert.equal(ui.progreso["aria-valuenow"], "119");
    assert.equal(ui.advertencia.classList.visible, false);
  });
}
