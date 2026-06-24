
// function AlertHW(){
// for (let i = 0; i < 5; i++){
//     alert("Hello World" + " " + (i + 1));
// }}


// function AlertHW(){
//     let x = 0;
//     while(x < 5){
//         alert("Hello world 2" + " " + (x + 1));
//         x++;
//     }
// }
//Was al bekend met for en while-loops, maar het gebruik van while-loops zie ik nu alleen maar als onnodig extra werk. Misschien zie ik de meerwaarde er nog niet van in.

function TableOf2(){
    for (let standaard = 0; standaard <= 20; standaard += 2){
        console.log(standaard);
    }
}
TableOf2();

function TableOf2V2(){
    let standaard2 = 0;
    while(standaard2 <= 20){
        console.log(standaard2);
        standaard2 += 2;
    }
}
TableOf2V2();

//Dezelfde mening als de 1e opdracht. Nu is het alleen in een, voor mij, iets logischere structuur.

function ButtonMania(){
    index = 1;
    let mania = document.getElementById("buttonmania");

    while(index <= 10){
        document.createElement("button");
        mania.innerHTML += "<button>Button " + (index) + "</button>";
        index++;        
    }
    mania.addEventListener("click", function(){
    alert("MANIA!");
        
    }); 
}
ButtonMania();
//Leuke opdracht, syntax was een stuk moeilijker dan de andere opdrachten, dus het duurde even voordat ik wist wat ik moest doen.
