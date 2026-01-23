// ;const mainTitle = document.getElementById("main-title")
// console.log(mainTitle)

// const textes = document.getElementsByClassName("texte")
// console.log(textes) 

// const allLi = document.querySelectorAll("Li")
// console.log(allLi) 


// const btnClick = document.querySelector("#btnClick")
// const inputTxt = document.querySelector("#inputTxt")
// const resultat = document.querySelector("#resultat")

// btnClick.addEventListener('click' , () => {
//     console.log("Bouton cliqué !")
// })

// inputTxt.addEventListener('input' , (e) => {
//     resultat.textContent = e.target.value
// })

// btnClick.addEventListener('mouseenter' , (e) => {
//     btnClick.style.backgroundColor = "#a9b915"
// })

// btnClick.addEventListener('mouseleave' , (e) => {
//     btnClick.style.backgroundColor = "#00f0f8"
// })

const titre = document.querySelector("#title")
const zone = document.querySelector("#zone")
const btnAjouter = document.querySelector("rgb(0, 31, 31)")
const btnSupprimer = document.querySelector("#remove")

titre.textContent = "Nouveau titre !"
zone.innerHTML =
`

<ul>
    <li>Premier element</li>
    <li>Deuxième element</li>
    <li>Troisième element</li>
</ul>
`

btnAjouter.addEventListener('click', () => {
    const p = document.createElement('p')
    p.textContent = "Nouveau paragraphe"
    zone.appendChild(p)
})

btnSupprimer.addEventListener('click', () => {
    const paragraphes = zone.querySelectorAll('p')
    if (paragraphes.length > 0) {
    paragraphes[paragraphes.length -1].remove()
    }
})