// Función que inicia la experiencia Le Nuit
function iniciarExperiencia() {
  // creo el objeto usuario
  const usuario = {
    nombre: prompt("Ingrese su nombre"),
    apellido: prompt("Ingrese su apellido"),
    edadUsuario: parseInt(prompt("Ingrese su edad")), // paso edad escrita en prompt a numero para realizar mejor las operaciones
  };

  // Ahora que el objeto está creado, puedo calcular si es mayor de edad
  usuario.mayorDeEdad = usuario.edadUsuario >= 18;

  if (usuario.mayorDeEdad) {
    // Creo array para guardar todos los amigos
    const amigos = [];

    // Pregunto si tiene amigos
    let respuesta = prompt(
      "Bienvenido a Le Nuit Experience, ¿Tienes algún amigo? Si/No"
    );

    // Mientras diga que sí, sigo agregando amigos
    while (respuesta === "Si") {
      const amigo = {
        nombre: prompt("Ingrese el nombre del amigo"),
        apellido: prompt("Ingrese el apellido del amigo"),
        // Solo nombre y apellido como pediste
      };

      // Agrego el amigo al array
      amigos.push(amigo);

      // Pregunto si tiene más amigos
      respuesta = prompt("¿Tienes más amigos? Si/No");
    }

    // Muestro cuántos amigos agregó
    alert(`Has agregado ${amigos.length} amigo(s) a Le Nuit Experience`);
    console.log("Usuario:", usuario);
    console.log("Amigos:", amigos);
  } else {
    alert("Menores de edad no pueden registrar ingresos");
  }
}

// Espero a que la página se cargue completamente
document.addEventListener("DOMContentLoaded", function () {
  // Busco el botón "Entrar" y le agrego el evento click
  const botonEntrar = document.getElementById("entrar");
  botonEntrar.addEventListener("click", iniciarExperiencia);
});
