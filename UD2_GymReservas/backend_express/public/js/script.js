"use strict";

const CLAVE_USUARIO = "gymreservas_usuario";
const CLAVE_CORREO_RECORDADO = "gymreservas_correo_recordado";
const CLAVE_RESERVA = "gymreservas_reserva";

const SERVICIOS = {
  yoga: { nombre: "Yoga", precio: 10 },
  pilates: { nombre: "Pilates", precio: 8 },
  spinning: { nombre: "Spinning", precio: 9 },
  funcional: { nombre: "Entrenamiento funcional", precio: 12 }
};

const EXTRAS = {
  esterilla: { nombre: "Alquiler de esterilla", precio: 2, porPersona: false },
  agua: { nombre: "Botella de agua", precio: 1.5, porPersona: true }
};

function obtenerUsuario() {
  return localStorage.getItem(CLAVE_USUARIO);
}

function cerrarSesion() {
  // Solo se borran los datos de la aplicación, no todo el localStorage.
  localStorage.removeItem(CLAVE_USUARIO);
  localStorage.removeItem(CLAVE_RESERVA);
  window.location.href = "login.html";
}

function activarBotonesSalir() {
  document.querySelectorAll(".boton-salir").forEach((boton) => {
    boton.addEventListener("click", cerrarSesion);
  });
}

function mostrarError(id, texto) {
  const mensaje = document.getElementById(id);
  mensaje.textContent = texto;
  mensaje.hidden = false;
}

function borrarError(id) {
  const mensaje = document.getElementById(id);
  mensaje.textContent = "";
  mensaje.hidden = true;
}

function formatoEuros(numero) {
  return numero.toLocaleString("es-ES", { style: "currency", currency: "EUR" });
}

// --------------------- index.html ---------------------
if (document.body.id === "pagina-inicio") {
  const usuario = obtenerUsuario();
  if (usuario) {
    document.getElementById("saludo-inicio").textContent = `¡Hola, ${usuario}! Ya puedes reservar una clase.`;
    document.getElementById("enlace-acceso").hidden = true;
    document.getElementById("enlace-reservar").hidden = false;
    document.getElementById("boton-salir-inicio").hidden = false;
    document.getElementById("boton-principal").textContent = "Hacer una reserva →";
    document.getElementById("boton-principal").href = "reserva.html";
    document.getElementById("boton-salir-inicio").addEventListener("click", cerrarSesion);
  }
}

// --------------------- login.html ---------------------
if (document.body.id === "pagina-login") {
  const formulario = document.getElementById("form-login");
  const correo = document.getElementById("email");
  const recordar = document.getElementById("recordar");
  const correoRecordado = localStorage.getItem(CLAVE_CORREO_RECORDADO);

  if (correoRecordado) {
    correo.value = correoRecordado;
    recordar.checked = true;
  }
  /**Vemo que hemos desactivado estas lineas porque es el que impide que se envie el formulario */
  // formulario.addEventListener("submit", (evento) => {
  //   evento.preventDefault();
  //   borrarError("mensaje-login");

  //   const email = correo.value.trim();
  //   const password = document.getElementById("password").value;

  //   // En esta etapa solo se comprueba que hay un @ y contraseña no vacía.
  //   // No existe autenticación real ni se almacena la contraseña.
  //   if (!email || !email.includes("@")) {
  //     mostrarError("mensaje-login", "Introduce un correo que contenga @.");
  //     correo.focus();
  //     return;
  //   }
  //   if (!password.trim()) {
  //     mostrarError("mensaje-login", "La contraseña no puede estar vacía.");
  //     document.getElementById("password").focus();
  //     return;
  //   }

  //   localStorage.setItem(CLAVE_USUARIO, email);
  //   if (recordar.checked) {
  //     localStorage.setItem(CLAVE_CORREO_RECORDADO, email);
  //   } else {
  //     localStorage.removeItem(CLAVE_CORREO_RECORDADO);
  //   }
  //   window.location.href = "index.html";
  // });
}

// --------------------- reserva.html ---------------------
if (document.body.id === "pagina-reserva") {
  const usuario = obtenerUsuario();
  if (!usuario) {
    window.location.replace("login.html");
  } else {
    activarBotonesSalir();
    document.getElementById("bienvenida-reserva").textContent =
      `Bienvenido/a, ${usuario}. Ya puedes reservar una clase en el gimnasio.`;
    document.getElementById("correo-reserva").value = usuario;

    const formulario = document.getElementById("form-reserva");
    const fecha = document.getElementById("fecha");
    const hora = document.getElementById("hora");
    const tipo = document.getElementById("tipo");
    const unidades = document.getElementById("unidades");
    const comentarios = document.getElementById("comentarios");

    // Evita seleccionar una fecha anterior al día de hoy en el calendario.
    function establecerFechaMinima() {
      const hoy = new Date();
      const anio = hoy.getFullYear();
      const mes = String(hoy.getMonth() + 1).padStart(2, "0");
      const dia = String(hoy.getDate()).padStart(2, "0");
      fecha.min = `${anio}-${mes}-${dia}`;
    }

    function extrasMarcados() {
      return Array.from(document.querySelectorAll('input[name="extras"]:checked'))
        .map((casilla) => casilla.value);
    }

    function calcularPrecio() {
      const servicio = SERVICIOS[tipo.value];
      const cantidad = Number(unidades.value);
      if (!servicio || !Number.isInteger(cantidad) || cantidad < 1 || cantidad > 5) {
        return 0;
      }
      let total = servicio.precio * cantidad;
      for (const codigo of extrasMarcados()) {
        const extra = EXTRAS[codigo];
        total += extra.precio * (extra.porPersona ? cantidad : 1);
      }
      return total;
    }

    function actualizarPrecio() {
      const precio = calcularPrecio();
      document.getElementById("precio-total").textContent = formatoEuros(precio);
      document.getElementById("detalle-precio").textContent = precio > 0
        ? "Precio estimado con los complementos seleccionados."
        : "Selecciona una actividad y entre 1 y 5 plazas.";
    }

    function actualizarContador() {
      document.getElementById("contador-comentarios").textContent =
        `${comentarios.value.length} / 200`;
    }

    establecerFechaMinima();
    tipo.addEventListener("change", actualizarPrecio);
    unidades.addEventListener("input", actualizarPrecio);
    document.querySelectorAll('input[name="extras"]').forEach((casilla) => {
      casilla.addEventListener("change", actualizarPrecio);
    });
    comentarios.addEventListener("input", actualizarContador);
    formulario.addEventListener("reset", () => {
      borrarError("mensaje-reserva");
      // El evento reset se dispara antes de que se restauren los valores.
      setTimeout(() => { actualizarPrecio(); actualizarContador(); }, 0);
    });

    //AC7

    //HACEMOS COMO EL EJERCICIO ANTYERIOR, LO PONEMOS EN COMENTARIO PARA Q EL SCRIPT NO LO BLOQUEE
    // formulario.addEventListener("submit", (evento) => {
    //   evento.preventDefault();
    //   borrarError("mensaje-reserva");
    //   const nombre = document.getElementById("nombre").value.trim();
    //   const cantidad = Number(unidades.value);
    //   const fechaHora = new Date(`${fecha.value}T${hora.value}`);

    //   if (!nombre) {
    //     mostrarError("mensaje-reserva", "Escribe el nombre de la persona que reserva.");
    //     return;
    //   }
    //   if (!fecha.value || !hora.value || Number.isNaN(fechaHora.getTime()) || fechaHora <= new Date()) {
    //     mostrarError("mensaje-reserva", "Selecciona una fecha y hora futuras.");
    //     return;
    //   }
    //   if (!SERVICIOS[tipo.value]) {
    //     mostrarError("mensaje-reserva", "Selecciona una actividad.");
    //     return;
    //   }
    //   if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > 5) {
    //     mostrarError("mensaje-reserva", "El número de asistentes debe estar entre 1 y 5.");
    //     return;
    //   }
    //   if (comentarios.value.length > 200) {
    //     mostrarError("mensaje-reserva", "Los comentarios no pueden superar los 200 caracteres.");
    //     return;
    //   }

    //   const extras = extrasMarcados();
    //   const reserva = {
    //     nombre,
    //     email: usuario,
    //     fecha: fecha.value,
    //     hora: hora.value,
    //     tipo: tipo.value,
    //     unidades: cantidad,
    //     extras,
    //     comentarios: comentarios.value.trim(),
    //     precio: calcularPrecio()
    //   };
    //   localStorage.setItem(CLAVE_RESERVA, JSON.stringify(reserva));
    //   window.location.href = "resumen.html";
    // });
    actualizarPrecio();
    actualizarContador();
  }
}

// --------------------- resumen.html ---------------------
if (document.body.id === "pagina-resumen") {
  const usuario = obtenerUsuario();
  const reservaGuardada = localStorage.getItem(CLAVE_RESERVA);
  if (!usuario || !reservaGuardada) {
    window.location.replace(usuario ? "reserva.html" : "login.html");
  } else {
    let reserva;
    try {
      reserva = JSON.parse(reservaGuardada);
    } catch {
      localStorage.removeItem(CLAVE_RESERVA);
      window.location.replace("reserva.html");
    }
    if (reserva) {
      activarBotonesSalir();
      // textContent evita interpretar como HTML lo que escribió el usuario.
      const poner = (id, valor) => { document.getElementById(id).textContent = valor; };
      poner("res-nombre", reserva.nombre);
      poner("res-email", reserva.email);
      poner("res-fecha", reserva.fecha);
      poner("res-hora", reserva.hora);
      poner("res-tipo", SERVICIOS[reserva.tipo]?.nombre || reserva.tipo);
      poner("res-unidades", String(reserva.unidades));
      poner("res-extras", reserva.extras.length
        ? reserva.extras.map((codigo) => EXTRAS[codigo]?.nombre || codigo).join(", ")
        : "Ninguno");
      poner("res-comentarios", reserva.comentarios || "Sin comentarios");
      poner("res-precio", formatoEuros(reserva.precio));
    }
  }
}
