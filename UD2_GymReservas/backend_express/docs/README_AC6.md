# AC6 - Enviar datos del formulario al servidor mediante POST

## Autora
Nerea García Vergara

## Qué hace la ruta POST /login y cómo usa req.body
El formulario login envia los datos al servidor con method=post y action=login.
La ruta app.post recibe los datos. Express los convierte en un objeto con el req.body y la ruta lo muetsra en la terminal.

## Qué he aprendido
- Con GET los datos van en la URL y se ven. Con POST van ocultos en el body.
- El formulario necesita method, action y un name en cada campo.
- Hay que comentar el bloque de script.js con preventDefault(),
  porque impedía que el formulario se enviara al servidor.

## Errores y cómo los he resuelto
- En app.post('/login'(req, res)...) me faltaba la coma entre la ruta
  y la función. La añadí y funcionó.
- Al pulsar "Entrar" la página se quedaba cargando. Era porque la ruta
  no tenía res.send(). Al añadirlo, el navegador ya mostraba la respuesta.