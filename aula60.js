const btn_add=document.querySelector("#btn_add")
const res=document.querySelector(".res")


const Pessoa={
    nome:"",
    idade:"",
    getNome:function(){
        return this.nome
    },
    getIdade:function(){
        return this.idade
    },
    setNome:function(nome){
        this.nome=nome
    },
    setIdade:function(idade){
        this.idade=idade
    }
}

//não usa o new

//Para criar os metodos
//const p2=Pessoa
//const p3=Pessoa
//Pessoa.setNome("Patrikscredison")


//Os 2 fazem a mesma coisa, ou eu uso a sintaxe do ponto e a propriedade ou eu uso a sintaxe do conchetes com a chave da propriedade
//p3.nome="Cladisvardson"
//p2["nome"]="Bridgertrudesmelda"
//Pessoa.setNome("Patrikscredison")
//Pessoa.setNome("Diego")
//Pessoa.setIdade(25)


//Eu posso chmar 3 maneiras de eu fazer atualização do nome para todos os objetos literais, todos vão atualizar paa apenas um objeto mesmo tendo vários


//console.log(p2.getNome())
//console.log(p3.nome)
console.log(Pessoa.nome)
console.log(Pessoa.idade)

//Seu estiver /instanciando variaveis diferentes que usem esse nome pessoa, todos vão estar apontando para o mesmo nome

//Proposta realizar a inseção quando clicar em adcionar, ele criar a pessoa no res, mas não pode ir instancionado novas pessoas, passa o atributos do dom para esse camarada e vai criar o elemento no res


//Falta pegar o DOM colocar no objeto literal, do objeto literal criar o elemento div que vai entrar no res
const f_nome=document.querySelector("#f_nome")
const f_idade=document.querySelector("#f_idade")

btn_add.addEventListener("click",()=>{
    res.innerHTML=""
    Pessoa.setNome(f_nome.value)
    Pessoa.setIdade(f_idade.value)
    const div=document.createElement("div")
    div.setAttribute("class","pessoa")
    div.innerHTML=`Nome:${Pessoa.getNome()}<br/>Idade:${Pessoa.getIdade()}`
    res.appendChild(div)
})








