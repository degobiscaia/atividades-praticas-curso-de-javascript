const caixa=document.getElementById("caixa")

let musicas=new Set(["musica1","musica boa","musica10"])

musicas.add("musica muito legal")
musicas.add("musica1")
musicas.add("musica1")
musicas.add("musica10")

console.log(musicas)


//para deletar uma música


musicas.delete("musica1")//Limpa as/a que eu especificar

musicas.clear() //Limpa toda a coleção


//musicas.forEach((el)=>{
//    caixa.innerHTML+=el+"<br/>"
//})

// O método for each é implementado na coleção músicas, enquanto o for of implementando num método externo

for(let m of musicas){
    caixa.innerHTML+=m+"<br/>"
}



//O método set não permite entradas dúplicadas, essa é a vantagem do uso dele