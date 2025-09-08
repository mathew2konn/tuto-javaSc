// le selecteur en javascript
// querySelector nous permet de selectionner un element
// document.querySelector("h4").style.background = "yellow"

// const baliseHtml = document.querySelector("h4");
// console.log(baliseHtml);
// baliseHtml.style.background = "yellow"

// le click event
const questionContainer = document.querySelector(".click-event");
console.log(questionContainer);
// questionContainer.style.borderRadius = "150px"


// selectionner mes boutons
const btn1 = document.querySelector("#btn-1");
// autre manière de selectionner un Id
const btn2 = document.getElementById('btn-2')
// afficher la reponse
const reponse = document.querySelector('p')
console.log(btn1, btn2, reponse);


// ajouter un evenement
questionContainer.addEventListener("click", () => {
    // changer la couleur quand on click 
    // questionContainer.style.background = "red"
    // importer mon style css
    // pour supprimer le style on met remove à la place de add
    //  avec Toggle, s'il n'y a pas de style il l'ajoute et le supprime s'il y a 
    questionContainer.classList.add('question-clicked')
    // console.log("click !");
    
})


// ajouter des évènements sur mes boutons
// à chque fois qu'on clicke sur btn1 on affiche le mot click
btn1.addEventListener("click", () => {
    // afficher la réponse quand on clicke sur le bouton
    reponse.classList.add('show-reponse')
    reponse.style.background = "green"
    // console.log("bravo !");
})

btn2.addEventListener("click", () => {
    reponse.classList.add('show-reponse')
    reponse.style.background = "red"
    // console.log("merci !");
})


// ---------------------------------------------------------------
// les évènements sur la souris
const mousemouve = document.querySelector(".mousemouve")
console.log(mousemouve);
// generalement pour ajouter un evenement à une souris on utilise window
window.addEventListener("mousemove", (e) => {
    // console.log("MOUSEMOUVE !!!");
    // console.log(e);
    // faire en sorte que le cercle suit la souris
    mousemouve.style.left = e.pageX + "px";
    mousemouve.style.top = e.pageY + "px";
})

window.addEventListener("mousedown", (e) => {
    // faire en sorte que le cercle dévienne deux fois plus gros 
    // quand il descend
    mousemouve.style.transform = "scale(2) translate(-25%, -25%)";
    mousemouve.style.background = "green"
})

window.addEventListener("mouseup", (e) => {
    // le cercle reprend sa forme normale quand on lache la souris avec up
    mousemouve.style.transform = "scale(1) translate(-50%, -50%)";
    mousemouve.style.border = "2px solid teal"
    mousemouve.style.background = "purple"
})

// changer la couleur de la classe click quand on la survole avec enter
questionContainer.addEventListener("mouseenter", (e) => {
    questionContainer.style.background = "rgba(0, 0, 0, 0.6)";
})

// ajouter un mouvement quand la souris sort de la classe click
questionContainer.addEventListener("mouseout", () => {
    questionContainer.style.background = "pink"
    
})


// creer un évènement sur la quand on la survole
reponse.addEventListener("mouseover", () => {
    reponse.style.transform = "rotate(2deg)"
})


// --------------------------------------------------------------
// le keypress(la partie ou pressse les touches)
const keypress = document.querySelector(".keypress")
const key = document.getElementById('key')

// ajouter une chanson
const ring = (key) =>{
    const audio = new Audio()
    audio.src = key + ".mp3"
    audio.play()
}

// pour ajouter un évènement sur la touche on utilise = document
document.addEventListener('keypress', (e) => {
    // à chaque fois qu'on appuit sur touche du clavier tu affiche yes
    // console.log("yes !!");
    // afficher la touche qui été appuée
    // console.log(e.key);

    // ajouter du texte à mon span
    key.textContent = e.key;

    if (e.key === "j") {
        keypress.style.background = "rgba(12, 34, 56, 0.12)"
        keypress.style.borderRadius = "70px" 
        alert("ça c'est une bonne clé")
    }else if(e.key === "h"){
        keypress.style.borderRadius = "90px" 
        keypress.style.background = "green"
        alert("une deuxième bonne")
    }else{
        keypress.style.borderRadius = "120px" 
        keypress.style.background = "red"
        alert("ohhh!, mince!! c'est la mauvaise clé")
    }

    // faire jouer la musique
    ring(e.key);
    
})


// -------------------------------------------------------------------
// partie scroll
// const nav = document.querySelector('nav')

// ajouter un évènement sur le scroll en utilisant window
window.addEventListener('scroll', () =>{
    // afficher la valeur de l'axe y en px quand on scroll
    // console.log(window.scrollY);
    
    if (window.scrollY > 120) {
        nav.style.top = 0
    }else{
        // faire disparaitre le nav quand on est à moin 120
        nav.style.top = "-50px"
    }
})


// ---------------------------------------------------------
// evènement sur les formulaires
// ajouter un évènement sur le input.text
const inputName = document.querySelector('input[type="text"]')
const select = document.querySelector("select")
const form = document.querySelector('form')
// stocker la saisie de l'utilisateuir dans une variable
let pseudo = "";
// stocker le choix de l'utilisateuir dans une variable
let languange = "";

console.log(select);
console.log(form);



inputName.addEventListener("input", (e) =>{
    // pour se balader dans un objet on utilise le target
    // console.log(e.target.value);
    // stoper ce qui a été tapé dans le input dans une boite
    pseudo = e.target.value;
    // console.log(pseudo);
    
})

// ajouter un évènement sur le select
select.addEventListener("input", (e) => {
    // afficher le choix de l'utilisateur
    // console.log(e.target.value);
    languange = e.target.value
    console.log(languange);
    
})


// ajouter un évènement sur le formulaire
form.addEventListener("submit", (e) =>{
    // supprimer le changement de page par defaut
    e.preventDefault()
    
    // verifier si le checbox a été chécké
    // console.log(CGV.checked);
    

    if (CGV.checked) {
        // si le checbox a été chécké, alors on affiche les informationes
        // entrées par l'utilisateur dans une div
        document.querySelector("form > div").innerHTML = `
        <h3> Pseudo : ${pseudo} </h3>
        <h4> Languange préféré : ${languange} </h3>`
        
    }else{
        alert("veillez accepter les CGV")
    }
})

// ---------------------------------------------------------------------
// afficher un message à la fin du chargement du document en 
// utilisant load
window.addEventListener("load", () =>{
    console.log("Document chargé");
    
})

// ----------------------------------------------------------------------
// le forEach (pour chacun d'eux)
// selectionner plusieurs classes HTML en utilisant getElementsByClassName
// ou 
// const boxes = document.getElementsByClassName('box')
const boxes = document.querySelectorAll(".box")
console.log(boxes);

// ajouter un évènement sur les trois boites en utilisant forEach
boxes.forEach((box) => {
    // ajouter un évènemeny à chaque boites
    box.addEventListener("click", (e) =>{
        // afficher l'élément sur lequel on a clické
        console.log(e.target);
        // ajouter un style sur l'élément qui été clické
        e.target.style.transform = "scale(0.7)"
    })
});

