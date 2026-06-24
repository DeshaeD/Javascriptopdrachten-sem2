let hotitems = document.getElementById("hotitems");
hotitems.style.background="green";

let items = document.getElementsByClassName("item1");
items.style.background="coral";
//Was handig geweest als ik eerder was begonnen aan deze opdracht. Ik heb wel even gezeten met deze getElement dingen tijdens mijn daadwerkelijke project.


let kinderen = document.getElementById("kees-marie").children;
document.getElementById("kinderen-kees-marie").innerHTML = kinderen;

let JorianParent = document.getElementById("Jorian").parentElement.nodeName;
document.getElementById("ouders-Jorian").innerHTML = JorianParent;

//Hoewel ik bekend was met getElementById en Classname, wist ik niet van de syntax van children en parentElement. Dit kan handig zijn om te weten voor komende projecten en ga ik dus iets meer research over doen. InnerHTML is puur een refresher van wat ik al eerder wist.


