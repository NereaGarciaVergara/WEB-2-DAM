# AC7 - Validación básica en backend y respuestas dinámicas

## Autora
Nerea García Vergara

## Validaciones implementadas
### POST /login
- Si falta el correo o la contraseña: "Faltan datos en el formulario."
- Compara con un usuario simulado (profe@example.com / 1234):
  - Si coinciden los dos: mensaje de bienvenida.
  - Si el correo no coincide: "Usuario incorrecto."
  - Si el correo coincide pero la contraseña no: "Contraseña incorrecta."

### POST /reserva
- Si falta la fecha, la actividad o las plazas: "Faltan datos en la reserva."
- Las plazas tienen que ser un número entero entre 1 y 5.
- Ampliación: los comentarios no pueden pasar de 200 caracteres.

## Qué he aprendido
- El servidor puede responder distinto según los datos que recibe
- Después de cada res.send() de error hay que poner return,
  para que el servidor no envíe dos respuestas.
- Todo lo que llega de un formulario es texto. Para comparar números
  hay que usar Number(), y Number.isInteger() para saber si es entero.
- res.send() responde al navegador y console.log() escribe en la terminal.

## Errores y cómo los he resuelto
- Al comentar el bloque submit de reserva en script.js me quedé corta
  y dejé el }); final sin comentar. Salía un error. Lo arreglé
  comentando el bloque entero.
- Había creado dos rutas app.post("/reserva"). La primera no
  respondía y la segunda nunca se ejecutaba. Lo junté todo en una.
- Usaba Number() con la fecha y daba NaN. La fecha se queda como texto.
- Usaba Number.isInteger() con el texto del formulario y siempre
  daba false. Hay que usarlo con la variable ya convertida a número.
- Mi primera ampliación comprobaba que la fecha no pasara de 8
  caracteres, pero la fecha siempre tiene 10 y no dejaba reservar.
  La cambié por los comentarios.