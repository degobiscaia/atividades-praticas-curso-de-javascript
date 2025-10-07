class Carro{
    canal="CFB Cursos"
    constructor(parametro_nome,ptipo){
        this.nome=parametro_nome
        this.canal="You tube"
        if(ptipo==1){
            this.tipo="Esportivo"
            this.velocidademax=300
        }else if(ptipo==2){
            this.tipo="Utilitário"
            this.velocidademax=100
        }else if(ptipo==3){
            this.tipo="Passeio"
            this.velocidademax=160
        }else{
            this.tipo="Militar"
            this.velocidademax=180
        }
    }
    setNome(nome){
        return this.nome=nome
    }
    setTipo(tipo){
        return this.tipo=tipo
    }
    setVelMax(velocidademax){
        return this.velocidademax=velocidademax
    }
    getInfo(){
        return [this.nome,this.tipo,this.velocidademax]
    }
    info(){
        console.log(`nome:${this.nome}`)
        console.log(`Tipo:${this.tipo}`)
        console.log(`Velocidade Máxima:${this.velocidademax}`)
        console.log(`Canal: ${this.canal}`)
        console.log("----------------------")
    }
}

let c1=new Carro("Rapidão",1)
let c2=new Carro("Super Luxo",2)
let c3=new Carro("Bombadão",4)
let c4=new Carro("Carrego tudo",3)


c1.setNome("Super Veloz")
c1.setVelMax(500)
c1.info()

//console.log(c1.getInfo()[0])
//console.log(c1.getInfo()[0]) retorna a propriedade da posição 0

//c1.info()
//c2.info()

//Para retornar esses metodos de uma vez so 

//No construtor, toda vez que eu utilizo o operador, eu estou instanciando a classe "pessoa", ele cria uma caixa do tipo "pessoa" com o nome da variável "p1", no cosntruror criei uma classe "nome" que atribui o valor pessoa recebendo "Diego"