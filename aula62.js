const f_tipoMilitar=document.querySelector('#f_tipoMilitar');
const f_tipoNormal=document.querySelector('#f_tipoNormal');

//const tipo=document.querySelector('input[type=radio]');
const carros=document.querySelector("#carros");
const nome=document.querySelector("#f_nome");
const portas=document.querySelector("#f_portas");
const btn_addCarro=document.querySelector("#btn_addCarro");
const f_blindagem=document.querySelector("#f_blindagem");
const f_municao=document.querySelector("#f_municao");


let veiculos=[]
const removerCarro=(quem)=>{
    veiculos=veiculos.filter((el)=>{
        return el.nome!=quem
    })
}

f_tipoMilitar.addEventListener("click",(evt)=>{
    nome.value=""
    portas.value=0
    f_blindagem.value=0
    f_municao.value=0
    f_blindagem.removeAttribute("disabled")
    f_municao.removeAttribute("disabled")
})

f_tipoNormal.addEventListener("click",(evt)=>{
    nome.value=""
    portas.value=0
    f_blindagem.value=0
    f_municao.value=0
    f_blindagem.setAttribute("disabled","disabled")
    f_municao.setAttribute("disabled","disabled")
})

const gerenciarExibicao=()=>{
    carros.innerHTML=""
    veiculos.forEach((c)=>{
        const div=document.createElement("div")
        const btn=document.createElement("button")
        btn.innerHTML="Remover"
        btn.addEventListener("click",(evt)=>{
            const quemRemover=evt.target.parentNode.dataset.nome
            removerCarro(quemRemover)
            gerenciarExibicao()
        })
        btn.setAttribute("class","btn_remover","id","btn_remover")
        div.setAttribute("class","carro")
        div.setAttribute("data-nome",c.nome)
        div.innerHTML=`Nome: ${c.nome}<br/>`
        div.innerHTML+=`Portas: ${c.portas}<br/>`
        div.innerHTML+=`Blindagem: ${c.blindagem}<br/>`
        div.innerHTML+=`Munição: ${c.municao}<br/>`
        div.appendChild(btn)
        carros.appendChild(div)
    })
}



btn_addCarro.addEventListener("click",()=>{
    if(f_tipoNormal.checked){
        const c=new Carro(nome.value,portas.value)
        veiculos.push(c)
    }else{
        const c=new Militar(nome.value,portas.value,f_blindagem.value,f_municao.value)
        veiculos.push(c)
    }
    gerenciarExibicao()  
})





class Carro{ //Classe pai
    constructor(nome,portas){
        this.nome=nome
        this.portas=portas
        this.ligado=false
        this.vel=0
        this.cor=undefined
    }
    ligar=function(){
        this.ligado=true
    }
    desligar=function(){
        this.ligado=false
    }
    setCor=function(cor){
        this.cor=cor
    }
}


//Herda todos os elementos da classe carro
class Militar extends Carro{//Class filho
    constructor(nome,portas,blindagem,municao){
        super(nome,portas)
        this.blindagem=blindagem
        this.municao=municao
        this.setCor("Verde")
    }
    atirar=function(){
        if(this.municao>0){
            this.municao--
        }
    }
}

class Utilitario extends Carro{
    constructor(nome,portas,lugares){
        super(nome,portas)
        this.lugares=lugares
    }
}

const c1=new Carro("Hamvee",4)
c1.ligar()
c1.setCor("Preto")

const c2=new Militar("Lutador",1,100,50)
//c2.setCor("Azul")
c2.atirar()
c2.atirar()
c2.atirar()
c2.atirar()
c2.atirar()



console.log(`Nome: ${c1.nome}`)
console.log(`Portas: ${c1.portas}`)
console.log(`Ligado: ${(c1.ligado?"Sim":"Não")}`)
console.log(`Velocidade: ${c1.vel}`)
console.log(`Cor: ${c1.cor}`)
console.log(`Lugares: ${c1.lugares}`)
console.log(`----------------`)

console.log(`Nome: ${c2.nome}`)
console.log(`Portas: ${c2.portas}`)
console.log(`Ligado: ${(c2.ligado?"Sim":"Não")}`)
console.log(`Velocidade: ${c2.vel}`)
console.log(`Blindagem: ${c2.blindagem}`)
console.log(`Munição: ${c2.municao}`)
console.log(`Cor: ${c2.cor}`)
console.log(`----------------`)

//É uma classe que herda outra classe

