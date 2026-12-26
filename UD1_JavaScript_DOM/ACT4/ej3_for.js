let num =prompt("Dame un numero");
num=parseInt(num);
let resultado=0;

if(!isNaN(num)&&!(num<=0)){

    for(let i=1; i<=num; i++){
        resultado+=i;
    }
    alert (resultado);

}else{
    alert("Dame un numero");
    
}
