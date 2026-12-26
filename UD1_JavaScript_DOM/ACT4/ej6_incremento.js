let num = prompt("Dame un numero");
num = parseInt(num);

if (isNaN(num)) {
  alert("Error");
} else {
  let incre = num;
  let decre = num;
  incre++;;
  decre--;

  let resultado =
    "Numero: " + num + " Incremento: " + incre + " Decremento: " + decre;

  alert(resultado);
}
