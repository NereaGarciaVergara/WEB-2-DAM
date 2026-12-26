let nombre=prompt("Dime tu nombre");
let contador=0;

for(let i=0; i<nombre.length; i++){
    contador++;
}

alert("Tu nombre tiene: " +contador+ " Caracteres");
let may=nombre.toLocaleUpperCase();
let min=nombre.toLocaleLowerCase();
alert("Mayuscula: " +may);
alert("Minuscula: " +min);