//This

function aluno(nome,nota){
    this.nome=nome
    this.nota=nota

    this.dados_anonimo=function(){
        setTimeout(function(){
            console.log(this.nome)
            console.log(this.nota)
        },2000)
    }

    this.dados_arrow=function(){
        setTimeout(()=>{
            console.log(this.nome)
            console.log(this.nota)
        },2000)
    }
}


const al1=new aluno("Diego",100)
al1.dados_anonimo()
al1.dados_arrow()


//ele não vai usar o que foi utilizado pelo setTime out e sim oque foi utilizado do pai que no caso é a função aluno(), que é o que e a função arrow function funcione e a tradicional não funcione