let num1=prompt("Dame un numero");
num1=parseFloat(num1);

let num2=prompt("Dame un numero");
num2=parseFloat(num2);

function sumar(num1, num2){
        let sum=num1+num2;
        return sum;
    }

if(isNaN(num1)&&isNaN(num2)){
    alert("ERROR");
}else{
    alert("La suma de los numeros es: "+sumar(num1, num2));
}