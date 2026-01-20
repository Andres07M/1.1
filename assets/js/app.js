
const dates=[
"28 Ene","29 Ene","30 Ene","31 Ene","1 Feb","2 Feb","3 Feb","4 Feb","5 Feb",
"6 Feb","7 Feb","8 Feb","9 Feb","10 Feb","11 Feb","12 Feb","13 Feb","14 Feb","15 Feb"
];

const grid=document.getElementById("grid");
const player=document.getElementById("player");

dates.forEach((d,i)=>{
const b=document.createElement("button");
b.textContent=d;
b.onclick=()=>{
player.src=`assets/audio/day${i+1}.mp3`;
player.play();
alert("Aquí irá el mensaje del día");
};
grid.appendChild(b);
});

// estrellas parpadeando
const stars=document.getElementById("stars");
for(let i=0;i<120;i++){
let s=document.createElement("div");
s.className="star";
s.style.left=Math.random()*100+"%";
s.style.top=Math.random()*100+"%";
s.style.animationDelay=Math.random()*5+"s";
stars.appendChild(s);
}

// corazones flotando
setInterval(()=>{
let h=document.createElement("div");
h.innerHTML="❤";
h.className="heart";
h.style.left=Math.random()*100+"%";
document.body.appendChild(h);
setTimeout(()=>h.remove(),6000);
},500);
