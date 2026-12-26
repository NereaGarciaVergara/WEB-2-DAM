
// Este archivo SOLO describe cómo es una reserva.

class Reserva {

  // constructor = recibe los 3 datos de la reserva (en JS no se ponen los tipos: ni String ni int)
  constructor(fecha, tipo, unidades) {
    this.fecha = fecha;       
    this.tipo = tipo;       
    this.unidades = unidades; 
  }
}

// exportamos la clase para poder usarla desde server.js
export default Reserva;