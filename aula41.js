const p_array=document.getElementById("array")
const btnReduzir=document.getElementById("btnReduzir")
const resultado=document.getElementById("resultado")

const elementos_array=[1,2,3,4,5]
let ant=[]
let atu=[]
let dobro=[]

p_array.innerHTML="["+elementos_array+"]"

btnReduzir.addEventListener("click",(evt)=>{
    dobro.push(elementos_array[0]*2) //Mostra o dobro do 1 elemento
    resultado.innerHTML=elementos_array.reduce((anterior,atual,pos)=>{
        ant.push(anterior)
        atu.push(atual)
        dobro.push(atual*2)
        return atual+anterior
    })
    resultado.innerHTML+="<br/>Valor anterior "+ant+"<br/>Valor atual "+atu+"<br/>Dobro:"+dobro
})

//Da para fazer operações utlizando o método reduce




//Utilizando o método some
//Somente quando encontrar algum ele retorna o "OK"
/*
const elementos_array=[21,25,19,20,18,18,22]
p_array.innerHTML="["+elementos_array+"]"

btnVerificar.addEventListener("click",(evt)=>{
    const ret=elementos_array.some((e,i)=>{
        if(e<=18){
            resultado.innerHTML="Array não conforme na posição " +i
        }
        return e>=18
    })
    if(ret){
        resultado.innerHTML="OK."
    }
})
*/


//Utilizando o método every
//Somente se todos forem <= 18 ele irá retornar "OK"
/*
const elementos_array=[21,25,19,20,18,18,22]
p_array.innerHTML="["+elementos_array+"]"

btnVerificar.addEventListener("click",(evt)=>{
    const ret=elementos_array.every((e,i)=>{
        if(e<=18){
            resultado.innerHTML="Array não conforme na posição " +i
        }
        return e>=18
    })
    if(ret){
        resultado.innerHTML="OK."
    }
})
*/