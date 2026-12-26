let num = prompt("Dame un numero del 1 al 3");
num=parseInt(num);

switch(num){
    case 1:
        alert("Has elegido uno");
        break;
    case 2: 
        alert("Has elegido el dos");
        break;
    case 3:
        alert("Has elegido el 3");
        break;
    default:
        alert ("Introduzca un numero valido")
        break;
}