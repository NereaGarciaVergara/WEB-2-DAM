# AC9 - Organización backend y uso de clases

## Autora
Nerea García Vergara

## Cómo estaba el backend en la AC8 y qué he cambiado
En la AC8 todo estaba en server.js: recibía las peticiones, validaba, creaba las reservas con llaves { } y leía y escribía reservas.json.
En la AC9 he separado el código en tres archivos. Ahora server.js no usa fs: crea las reservas con la clase Reserva y lee y guarda con las funciones del servicio.

## Responsabilidad de cada archivo
- server.js: configura Express, define las rutas, valida los datos y responde al navegador.
- models/Reserva.js: clase que representa una reserva (fecha, tipo y unidades).
- services/reservasService.js: lee y guarda reservas.json con leerReservas() y guardarReservas().

## Qué pasa cuando llega una reserva
1. server.js recibe los datos en req.body y los valida.
2. Llama a leerReservas() para obtener el array de reservas.
3. Crea la reserva con new Reserva(fecha, actividad, plazas).
4. La añade al array con push().
5. Llama a guardarReservas() con el array y un callback.
6. Cuando termina de escribir, el callback responde al navegador.

## Ventajas respecto a la AC8
- El código está más ordenado y es más fácil encontrar cada cosa.
- Si cambia la forma de guardar los datos, solo hay que tocar el servicio.
- Las funciones del servicio se pueden reutilizar en otras rutas.

## Qué he aprendido
- Las clases en JavaScript son como en Java, pero sin tipos. El constructor se llama siempre constructor.
- export default exporta una sola cosa y se importa sin llaves. Las exportaciones nombradas se importan con llaves { }.
- En los import hay que poner ./ y la extensión .js.
- __dirname cambia según dónde está el archivo. En services hay que usar ../data para llegar al JSON.
- El servicio no usa req ni res. Recibe el callback desde server.js, que es quien decide qué responder.

## Errores y cómo los he resuelto
- En la ruta del servicio puse 'src/data/reservas.json', pero __dirname ya era src/services. Lo cambié por '../data/reservas.json'.
- Confundí __dirname y __filename con funciones. Son variables que guardan dónde está el archivo.
