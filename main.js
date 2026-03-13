function pressTotal(){
//variable declaration
    const ADFEE = 50.00;
    const tix = 250.00;
    let realtot = subtot + ADFEE;
    let qty = document.getElementById('qty').value;
    let subtot = qty * tix;
//display answer
