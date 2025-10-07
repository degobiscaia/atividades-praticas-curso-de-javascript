const soma=document.getElementById("btn_soma")
const subtracao=document.getElementById("btn_subtracao")
const multiplicacao=document.getElementById("btn_multiplicacao")
const divisao=document.getElementById("btn_divisao")
const res=document.getElementById("campo_resultado")


const op=[
    ()=>{
        const val=[document.getElementById("valor1").value,document.getElementById("valor2").value]
        res.value=Number(val[0])+Number(val[1])
    },
    ()=>{
        const val=[document.getElementById("valor1").value,document.getElementById("valor2").value]
        res.value=Number(val[0])-Number(val[1])
    },
    ()=>{
        const val=[document.getElementById("valor1").value,document.getElementById("valor2").value]
        res.value=Number(val[0])*Number(val[1])
    },
    ()=>{
        const val=[document.getElementById("valor1").value,document.getElementById("valor2").value]
        res.value=Number(val[0])/Number(val[1])
    }
]

soma.addEventListener("click",op[0])
subtracao.addEventListener("click",op[1])
multiplicacao.addEventListener("click",op[2])
divisao.addEventListener("click",op[3])









