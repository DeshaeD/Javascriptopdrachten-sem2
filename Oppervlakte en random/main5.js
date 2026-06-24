const BerekenOppRechthoek = function(x, y) {
	return x * y;
}
const BerekenOppCirkel = function(Pi, r) {
	return Pi * (r*r);
}


let oppervlakte1 = BerekenOppRechthoek(3, 4); //hier komt 12 uit
console.log(oppervlakte1);

let oppervlakte2 = BerekenOppCirkel(Math.PI , 4); //hier komt 12 uit
console.log(oppervlakte2);

function RandomNumber(min,max){
	return Math.random() * (max - min) + min ;
}	

let random1 = RandomNumber(1, 100);
console.log(random1);
