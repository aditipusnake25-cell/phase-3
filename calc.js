function calculateTip(){

let bill = parseInt(document.getElementById("billAmount").value);
let tipPercent = parseInt(document.getElementById("tipPercent").value);
let people = parseInt(document.getElementById("people").value);

let tip = (bill * tipPercent) / 100;
let totalBill = bill + tip;
let perPerson = totalBill / people;

document.getElementById("totalTip").innerHTML = tip.toFixed(2);
document.getElementById("totalBill").innerHTML = totalBill.toFixed(2);
document.getElementById("perPerson").innerHTML = perPerson.toFixed(2);

document.getElementById("result").style.display="block";

}

function resetCalculator(){

document.getElementById("billAmount").value="";
document.getElementById("tipPercent").value="";
document.getElementById("people").value="";

document.getElementById("result").style.display="none";

}