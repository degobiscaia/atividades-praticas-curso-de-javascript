const objs1=document.getElementsByTagName("div")
const objs2=[...document.getElementsByTagName("div")]


objs2.forEach(element => {
    element.innerHTML="Curso do Diegão! :D"
});

console.log(objs)
console.log(objs2)