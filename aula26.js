//Funções Geradoras
function* contador(){
    let i=0
    while(true){
        yield i++
        if(i>5)
            break
    }
}


const itc=contador()
for(let c of itc){
    console.log(c)
}




/*
function* perguntas(){
    const nome=yield 'Qual é o seu nome?'
    const esporte=yield 'Qual o seu esporte favorito?'
    return "Seu nome é " + nome + `, Seu esporte favorito é ` + esporte
}

const itp=perguntas()
console.log(itp.next().value)
console.log(itp.next('Diego').value)
console.log(itp.next('Fisiculturismo').value)
*/
