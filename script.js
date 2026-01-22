function calc(){
let t=document.getElementById('time').value;
if(!t){alert('Enter time');return;}
let [h,m]=t.split(':').map(Number);
let adds=[9,15,18,22,25,30];
let out=adds.map(a=>{
let nm=m+a, nh=h+Math.floor(nm/60);
nm%=60; nh%=24;
return `${nh.toString().padStart(2,'0')}:${nm.toString().padStart(2,'0')}`;
}).join('<br>');
document.getElementById('out').innerHTML=out;
}
