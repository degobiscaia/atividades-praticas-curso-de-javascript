const caixa=document.getElementById("caixa")

//Usando Template String   ${}


const carros=["Polo","Golf","T-cross","HRV"]



let ol=`<ul>`
carros.map((el)=>{
    ol+=`<li>${el}`
})
ol+=`</ul>`

const curso="Javascript"
const canal="CFB Cursos"
//const frase="Este é o curso de " + curso + " do canal " + canal // ao invés dezesse use o debaixo
const frase=`Este é o curso de ${curso} <br/> do ${canal}`

//Use /n para quebrar linha no console, no Dom use o <br/>


caixa.innerHTML=ol