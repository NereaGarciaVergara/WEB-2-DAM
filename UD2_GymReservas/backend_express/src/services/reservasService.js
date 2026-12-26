
// Se encarga SOLO de leer y guardar reservas.json.

import fs from 'fs';                       // leer y escribir archivos
import path from 'path';                   // trabajar con rutas
import { fileURLToPath } from 'url';       // convierte la URL en ruta normal

const __filename = fileURLToPath(import.meta.url); // este archivo
const __dirname = path.dirname(__filename);         // su carpeta: src/services

// RUTA AL JSON
const rutaReservas = path.join(__dirname, '../data/reservas.json');

// LEEMOS
export function leerReservas() {
  const contenidoReservas = fs.readFileSync(rutaReservas, 'utf-8'); // lee como texto
  const reservas = JSON.parse(contenidoReservas);                  // texto -> array
  return reservas;                                                 // devuelve el array
}

// GUARDAMOS
export function guardarReservas(reservas, callback) {
  const reservasTexto = JSON.stringify(reservas, null, 2); // array -> texto
  fs.writeFile(rutaReservas, reservasTexto, callback);     // escribe y avisa
}