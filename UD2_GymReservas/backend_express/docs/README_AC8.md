# AC8 - Persistencia con JSON

## Autora

Nerea García Vergara

## Qué hace el servidor cuando recibe una reserva

1. El formulario de reserva.html envía los datos por POST a /reserva.
2. El servidor los recibe en req.body y los valida (lo de la AC7).
3. Si son correctos, lee reservas.json con fs.readFileSync() y lo convierte en un array con JSON.parse().
4. Crea un objeto nuevaReserva con la fecha, el tipo y las unidades, y lo añade al array con push().
5. Convierte el array en texto con JSON.stringify() y lo guarda en el archivo con fs.writeFile().
6. Cuando termina de escribir, el callback responde al navegador: "Reserva guardada correctamente." o un error 500.

## Qué he aprendido

- Persistencia: los datos se guardan en un archivo y no se pierden aunque se apague el servidor.
- JSON.parse() convierte texto en datos de JavaScript.JSON.stringify() hace lo contrario.
- readFileSync es síncrona: espera a terminar. writeFile es asíncrona: no espera y avisa con un callback.
- Un callback es una función que se ejecuta cuando termina otra operación.
- El código fuera de las rutas se ejecuta una vez al arrancar. El de dentro, cada vez que llega una petición.
- Un archivo JSON no se puede comentar.

## Errores y cómo los he resuelto

- Al arrancar el servidor dos veces se guardaba la reserva de prueba repetida, porque estaba fuera de las rutas. Lo arreglé moviendo
el código dentro de la ruta POST /reserva.
- El mensaje "Reservas guardadas correctamente" salía después de "Servidor escuchando", aunque estaba antes en el código. Es porque
  writeFile es asíncrona.
- Tenía un res.send() al final de la ruta y otro en el callback. Lo quité para que solo responda cuando ya se ha guardado.
