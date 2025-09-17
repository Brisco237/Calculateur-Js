// Récupérer tout les bouttons du DOM
let afficheur = document.querySelector("input")
let btn1 = document.getElementById("nb1")
let btn2 = document.getElementById("nb2")
let btn3 = document.getElementById("nb3")
let btn4 = document.getElementById("nb4")
let btn5 = document.getElementById("nb5")
let btn6 = document.getElementById("nb6")
let btn7 = document.getElementById("nb7")
let btn8 = document.getElementById("nb8")
let btn9 = document.getElementById("nb9")
let btn0 = document.getElementById("nb0")
let btnpoint = document.getElementById("btnpoint")
let btnadd = document.getElementById("btnadd")
let btnsous = document.getElementById("btnsous")
let btnmul = document.getElementById("btnmul")
let btndiv = document.getElementById("btndiv")
let btnegal = document.getElementById("btnegal")
let btndelete = document.getElementById("btndelete")

// Ecouter chaque bouton
btn1.addEventListener("click", ()=>{
    afficheur.value += "1"
})
btn2.addEventListener("click", ()=>{
    afficheur.value += "2"
})
btn3.addEventListener("click", ()=>{
    afficheur.value += "3"
})
btn4.addEventListener("click", ()=>{
    afficheur.value += "4"
})
btn5.addEventListener("click", ()=>{
    afficheur.value += "5"
})
btn6.addEventListener("click", ()=>{
    afficheur.value += "6"
})
btn7.addEventListener("click", ()=>{
    afficheur.value += "7"
})
btn8.addEventListener("click", ()=>{
    afficheur.value += "8"
})
btn9.addEventListener("click", ()=>{
    afficheur.value += "9"
})
btn0.addEventListener("click", ()=>{
    afficheur.value += "0"
})
btnpoint.addEventListener("click", ()=>{
    afficheur.value += "."
})
btnadd.addEventListener("click", ()=>{
    afficheur.value += "+"
})
btnsous.addEventListener("click", ()=>{
    afficheur.value += "-"
})
btnmul.addEventListener('click', ()=>{
    afficheur.value += "*"
})
btndiv.addEventListener('click', ()=>{
    afficheur.value += "/"
})
btndelete.addEventListener('click', ()=>{
    afficheur.value = ""
})
btnegal.addEventListener('click', ()=>{
    afficheur.value = eval(afficheur.value)
})
