const dierenlijst = document.querySelector("#AnimalList");
const dierendata = document.querySelector("#Details");

let harrie = {
   soort: "luiaard",
   naam: "Harrie",
   leeftijd: 12,
   kleur: "paars"
};

let marie = {
   soort: "luiaard",
   naam: "Marie",
   leeftijd: 8,
   kleur: "wit"
};

let frederik = {
   soort: "kangoeroe",
   naam: "Frederik",
   leeftijd: 13,
   kleur: "bruin"
};

let dier = document.createElement("li");
dier.innerHTML = harrie.naam;
dierenlijst.appendChild(dier);

dier.addEventListener("click", function(){
    dierendata.innerHTML = "Soort: " + harrie.soort + "<br>" + "Naam: " + harrie.naam + "<br>" + "Leeftijd: " + harrie.leeftijd + "<br>" + "Kleur: " + harrie.kleur;
});


let dier2 = document.createElement("li");
dier2.innerHTML = marie.naam;
dierenlijst.appendChild(dier2);

dier2.addEventListener("click", function(){
    dierendata.innerHTML = "Soort: " + marie.soort + "<br>" + "Naam: " + marie.naam + "<br>" + "Leeftijd: " + marie.leeftijd + "<br>" + "Kleur: " + marie.kleur;
});

let dier3 = document.createElement("li");
dier3.innerHTML = frederik.naam;
dierenlijst.appendChild(dier3);

dier3.addEventListener("click", function(){
    dierendata.innerHTML = "Soort: " + frederik.soort + "<br>" + "Naam: " + frederik.naam + "<br>" + "Leeftijd: " + frederik.leeftijd + "<br>" + "Kleur: " + frederik.kleur;
});


//Prima opdracht, alleen was het ophalen van individuele data binnen bijv let harrie best vervelend. Ik moet nog ff kijken hoe ik ervoor kan zorgen dat dit niet allemaal manual moet toegevoegd worden aan de code.

