const caixa=document.getElementById("caixa")

let cores=["Azul","Verde","Vermelho",["claro","escuro","médio"]]
let cursos=["HTML","CSS","Javascript",cores]

//cursos[1]=2023
//cursos[0]="C++"//Alterando elemento da posição 0

//cursos.push("C++")
//cursos.push("Python")
// a cada push ele adciona um elemento no final do array

//cursos.unshift("Typescript")//Adciona elementos no inicio da lista
//cursos.shift()//Retira o 1º elemento do inicio


//cursos.pop()
//o Pop Retira o último elemento do array

//console.log(cursos[1])//dessa maneira consigo operar elemmento por elemento dentro do array nesse caso da posição 1

//Uma das maneiras de percorrer e iterar elementos dentro de um Array

console.log(cursos[3][3][2])
//Array dentro d eum arrray "Matriz"
cursos.map((el)=>{
    let p=document.createElement("p")
    p.innerHTML=el
    caixa.appendChild(p)

})


