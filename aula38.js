const caixa1=document.querySelector("#caixa1")
const btn_c=[...document.querySelectorAll(".curso")]
const c1_2=document.querySelectorAll("#c1_2")
const cursos=["HTML","CSS","Javascript","PHP","React","MySQL","React Native"]


cursos.map((elemento,chave)=>{
    const novoElemento=document.createElement("div")
    novoElemento.innerHTML=elemento
    novoElemento.setAttribute("id","c" +chave)
    novoElemento.setAttribute("class","curso c1")
    const btn_Lixeira=document.createElement("img")
    btn_Lixeira.setAttribute("src","lixeira.png")
    btn_Lixeira.setAttribute("class","btn_lixeira")
    novoElemento.addEventListener("click",(evento)=>{
        caixa1.removeChild(evento.target.parentNode)
    })

    novoElemento.appendChild(btn_Lixeira)
    caixa1.appendChild(novoElemento)
})

