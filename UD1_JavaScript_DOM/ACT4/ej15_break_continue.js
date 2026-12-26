let num=[-3,56,123,45,9];

let contador="";

for(let i=0; i<num.length; i++){
    if(num[i]<0){
        continue;
    }else if(num[i]>100){
        break;
    }else{
        contador+=num[i];
    }
}
alert (contador);