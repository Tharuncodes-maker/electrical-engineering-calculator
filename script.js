function updateCalcUI(){
let m=mode.value;

if(m=="i"){
x.placeholder="Voltage (V)";
y.placeholder="Resistance (Ω)";
}
if(m=="v"){
x.placeholder="Current (I)";
y.placeholder="Resistance (R)";
}
if(m=="r"){
x.placeholder="Voltage (V)";
y.placeholder="Current (I)";
}
if(m=="p"){
x.placeholder="Voltage (V)";
y.placeholder="Current (I)";
}
if(m=="e"){
x.placeholder="Power (P)";
y.placeholder="Time (t)";
}
}

function calc(){
let m=mode.value;
let a=parseFloat(x.value)||0;
let b=parseFloat(y.value)||1;

let r;

if(m=="i") r=a/b;
if(m=="v") r=a*b;
if(m=="r") r=a/b;
if(m=="p") r=a*b;
if(m=="e") r=a*b;

ans.innerHTML="Result: "+r.toFixed(2);
}

updateCalcUI();