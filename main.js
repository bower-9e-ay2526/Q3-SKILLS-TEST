function pressTotal(){

//variable declaration
const ADFEE = 50.00;
const tix = 250.00;

let qty = document.getElementById('qty').value;

let subtot = qty * tix;
let realtot = subtot + ADFEE;

//display answer
document.getElementById("subtot").value = subtot.toFixed(2);
document.getElementById("realtot").value = realtot.toFixed(2);

}