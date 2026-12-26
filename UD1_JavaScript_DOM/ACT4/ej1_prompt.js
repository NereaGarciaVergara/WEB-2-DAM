let num = prompt("dime tu edad");
let edad = parseInt(num);

if (!isNaN(edad)) {
    if (edad >= 18) {
        alert("Eres mayor de edad");
    } else if (edad >= 13 && edad < 18) {
        alert("Eres adolelscente");

    } else {
        alert("Eres un niño");
    }
}else{
    alert ("Debes de introducir un numero");
}
