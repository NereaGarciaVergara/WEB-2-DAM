import express from "express";
import path from "path"; //importa el modulo path para trabajar con rutas y archivos
import { fileURLToPath } from "url"; //convierte una URL en una ruta normal de Windows

//ACT 9
import Reserva from "./models/Reserva.js"; //importamos la clase Reserva (sin llaves porque es export default)
import { leerReservas, guardarReservas } from "./services/reservasService.js"; //importamos las funciones del servicio (con llaves porque son exportaciones nombradas)

const app = express();
const __filename = fileURLToPath(import.meta.url); //guarda el archivo server.js
const __dirname = path.dirname(__filename); //guarda la carpeta src
const rutaPublic = path.join(__dirname, "../public"); //ruta completa de carpeta public

app.use(express.urlencoded({ extended: true })); //lee los datos de un formulario enviados por POST y los mete en req.body.

app.use(express.static(rutaPublic)); //sirve para que express entregue automaticamente cualquier archivo public que pida el navegador

app.get("/", (req, res) => {
  res.send("GymReservas esta funcionando");
});

app.get("/saludo", (req, res) => {
  res.send("Bienvenido a GymReservas");
});

app.post("/login", (req, res) => {
  //recibe los datos del formulario de login
  console.log(req.body);
  //ACT7.
  const email = req.body.email; //Guardamos las variables de los datos del furmolario
  const password = req.body.password;

  if (!email || !password) {
    //Hacemos comprobaciones
    res.send("Faltan datos en el formulario.");
    return;
  }
  const usuarioCorrecto = "profe@example.com"; //añadimos los datos correctos
  const passwordCorrecta = "1234";

  if (email === usuarioCorrecto && password === passwordCorrecta) {
    //hacemos las validaciones
    res.send("Bienvenido, has iniciado sesión correctamente.");
  } else if (email !== usuarioCorrecto) {
    res.send("Usuario incorrecto.");
  } else {
    res.send("Contraseña incorrecta.");
  }
});

// AC7
app.post("/reserva", (req, res) => {
  //hacemos lo mismo que en la ac6, creamos el post de reserva
  console.log("Datos de reserva recibidos:", req.body);

  //VALIDACIONES
  const fecha = req.body.fecha;
  const actividad = req.body.tipo;
  const plazas = Number(req.body.unidades);

  if (!fecha || !actividad || !req.body.unidades) {
    res.send("Faltan datos en la reserva.");
    return;
  }

  if (!Number.isInteger(plazas) || plazas < 1 || plazas > 5) {
    res.send("El número de plazas debe estar entre 1 y 5.");
    return;
  }

  //VALIDACION EXTRA
  const comentarios = req.body.comentarios;
  if (comentarios.length > 200) {
    res.send("Maximo de caracteres de comentario excedido");
    return;
  }

  //ACT 9
  const reservas = leerReservas(); //lee el archivo y devuelve las reservas como array
  const nuevaReserva = new Reserva(fecha, actividad, plazas); //creamos la reserva con la clase Reserva
  reservas.push(nuevaReserva);
  //guarda el array en el archivo. El callback se ejecuta cuando termina de escribir
  guardarReservas(reservas, (error) => {
    if (error) {
      console.log("Error al guardar las reservas");
      return res.status(500).send("Error al guardar la reserva."); //500 = error del servidor. return para no enviar dos respuestas
    }
    console.log("Reservas guardadas correctamente");
    res.send("Reserva guardada correctamente."); //respondemos al navegador cuando ya se ha guardado
  });
});

app.use((req, res) => {
  res.status(404).send("Esta pagina no existe");
});

app.listen(3000, () => {
  console.log("Servidor escuchando en http://localhost:3000");
});