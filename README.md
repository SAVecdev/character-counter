# Contador de caracteres en vivo

Escribe o pega un mensaje de hasta 120 caracteres. La barra muestra cuánto espacio has usado y el contador indica cuánto te queda. Al llegar al límite aparece un aviso. **Borrar texto** vacía el campo y devuelve el cursor al inicio.

## Ejecutar en tu equipo

Descarga o clona el repositorio y abre `index.html` en un navegador. Mantén los archivos en la misma carpeta. La página funciona sin servidor ni dependencias.

Para modificar el diseño, edita `style.css`. La interacción con la página está en `app.js` y el cálculo en `contador.js`. Guarda los cambios y recarga la página.

## Ejecutar las pruebas

Con Node.js 20 o posterior, abre una terminal en la carpeta del proyecto y ejecuta

```sh
node --test
```

Las pruebas cubren el texto vacío, los espacios, los saltos de línea y los límites de longitud. También verifican el conteo de tildes, símbolos, caracteres invisibles y emojis simples y compuestos.

## Reutilizar el contador

Copia `contador.js` a tu proyecto. En Node.js puedes cargarlo desde un archivo CommonJS.

```js
const actualizarContador = require("./contador.js");
const resultado = actualizarContador("Hola mundo", 50);
console.log(resultado);
// { actual: 10, queda: 40, llegoAlLimite: false }
```

En el navegador, carga `<script src="contador.js"></script>` antes de tu propio script y llama a `actualizarContador(texto, limite)` directamente.

La función recibe una cadena y un límite opcional de 120. Devuelve la longitud completa en `actual`, los caracteres disponibles en `queda` y un booleano en `llegoAlLimite` que indica si se alcanzó o superó el máximo. El texto original se conserva y `queda` nunca baja de cero.

El cálculo usa `texto.length`, que cuenta unidades UTF-16 como el atributo HTML `maxlength`. Algunos emojis ocupan más de una unidad.
