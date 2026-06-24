let leeftijd=21;

if(leeftijd < 18){
    console.log("Je bent nog niet volwasen");
}
else if(leeftijd >= 18 && leeftijd < 50){
    console.log("Je bent redelijk oud");
}
else if(leeftijd >= 50 && leeftijd < 68){
    console.log("Jij moet nog werken");

}
else if(leeftijd >= 68 && leeftijd < 93){
    console.log("Je bent een beetje oud");

}

else if(leeftijd >= 93){
    console.log("Jij bent oud");

}

switch(leeftijd){

    case 13:
        console.log("Hallo jij bent 13");
        break;

    case 17:
        console.log("17 is ook een leeftijd");
        break;

    case 45:
        console.log("40 + 5 is 45"); 
        break;
    case 101:
        console.log("101 is erg oud");
        break;
    
    default:
        console.log("Jij bent geen 13, 17, 45 of 101");
}