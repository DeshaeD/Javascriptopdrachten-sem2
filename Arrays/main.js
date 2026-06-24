let pokemon = ["Lugia", "Trevenant", "Sableye", "Spheal", "Deoxys", "Gulpin"];

function AlertPokemon(){
    alert(pokemon[0]);
}
//AlertPokemon();

pokemon.push("Bulbasaur");

function PokemonListing(){
    for (let i = 0; i < pokemon.length; i++){
        document.getElementById("Pokemon").innerHTML += pokemon[i] + "<br>";
    }
}
//PokemonListing();

//Makkelijke opdracht nu ik weet hoe het editen van innerHTML werkt.

let images = ["Aura.jpg", "DefaultBackground.jpg", "Sketty.webp"];
let willekeur = Math.floor(Math.random() * images.length);
function ImageListing(){
    document.getElementById("Images").innerHTML = "<img src='Images/" + images[willekeur] + "' alt='Random Image'>";

}
//Prima te doen. De syntax is een klein beetje anders doordat je de image uit de folder moet pakken. De rest is exact hetzelfde.