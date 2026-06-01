function search(){
let input = document.getElementById('search').value.toLowerCase();
let cards = document.querySelectorAll('.card');
cards.forEach(card=>{
card.style.display = card.innerText.toLowerCase().includes(input) ? "block" : "none";
});
}

function addFav(name){
let favs = JSON.parse(localStorage.getItem('favs')) || [];
if(!favs.includes(name)){
favs.push(name);
localStorage.setItem('favs', JSON.stringify(favs));
alert("Ajouté : " + name);
}
}

function bestBuild(){
let builds = [
"Light + Katana + Electric = SPEED GOD",
"Démon + Sabre + Dark Step = DAMAGE GOD",
"Psychisme + Arme Changeante + Combat = CONTROL GOD"
];
let b = builds[Math.floor(Math.random()*builds.length)];
document.getElementById('ai').innerText = b;
}

function simulate(){
let dmg = Math.floor(Math.random()*500 + 200);
let speed = Math.floor(Math.random()*100);
document.getElementById('sim').innerText = "Dégâts: " + dmg + " | Vitesse: " + speed;
}