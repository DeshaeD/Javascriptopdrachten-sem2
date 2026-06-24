// let vid = document.getElementById("pushIt");

// function playVid() {
//     vid.play();
// }

// function pauseVid() {
//     vid.pause();
// }

// // Functions zijn makkelijk, alleen wel herinneren dat de video links gedownload moeten zijn, en niet vanaf web gespeeld kunnen worden. T is ook een leuke video

// let cookieElement = document.getElementById("Cookie");
// cookieElement.addEventListener("click", addScore);

// let score = 0;

// function addScore()
// {

//  score= score + 1;

//  alert(score);
 
// let scoreElement = document.getElementById("score");
// scoreElement.innerHTML = "Score: " + score;

// }

// window.addEventListener("keydown", addCheat);

// function addCheat(event){
//     if(event.key == "Enter"){
//         score = score + 100;
//     }
// }
//best voordehandliggende syntax. EventListeners ben ik nog niet bekand mee, dus zal ik na de inleverdatum nog verder uitzoeken.


document.getElementById("JasTheLongWay").addEventListener("click", ImageRick);
document.getElementById("JasTheLongWay").addEventListener("mouseover", ImageRick);
window.addEventListener("scroll", ImageRick);
document.getElementById("JasTheShortWay").addEventListener("dblclick", ImageRick);


Rikkert = document.getElementById("RickRoll");


function ImageRick(){

    console.log("RickRoll");
    document.getElementById("RickRoll").style.display = "block";
    Rikkert.play();


}

//Ik begrijp de structuur van een eventlistener. Dit was handig geweest voor het daadwerkelijke project.