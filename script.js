let compliments = [

"Ты самая добрая и заботливая!",
"Ты делаешь этот мир красивее!",
"Твоя улыбка делает день ярче!",
"Ты невероятная и вдохновляющая!",
"Ты самая прекрасная!",
"Ты наполняешь жизнь теплом!",
"Ты настоящее чудо!",
"Ты даришь радость всем вокруг!",
"С тобой мир становится светлее!",
"Ты заслуживаешь море цветов!"

];

function generate(){

let name = document.getElementById("name").value;
let role = document.getElementById("role").value;

let randomText = compliments[Math.floor(Math.random()*compliments.length)];

let message = `💐 С 8 Марта, ${role} ${name}! 
${randomText} 💖`;

let output = document.getElementById("output");

output.innerHTML="";
typeText(message,output);

createConfetti();
createHearts();
createFlowers();

}

function typeText(text,element){

let i=0;

let interval=setInterval(()=>{

element.innerHTML+=text[i];
i++;

if(i>=text.length){
clearInterval(interval);
}

},35);

}

function createConfetti(){

let interval = setInterval(()=>{

for(let i=0;i<15;i++){

let conf = document.createElement("div");

conf.className="confetti";

conf.style.left=Math.random()*window.innerWidth+"px";

conf.style.background=`hsl(${Math.random()*360},80%,60%)`;

conf.style.width=(Math.random()*10+5)+"px";
conf.style.height=conf.style.width;

conf.style.animationDuration=(Math.random()*3+2)+"s";

document.body.appendChild(conf);

setTimeout(()=>conf.remove(),5000);

}

},120);

setTimeout(()=>clearInterval(interval),6000);

}

function createHearts(){

for(let i=0;i<20;i++){

let heart=document.createElement("div");

heart.className="heart";
heart.innerHTML="💖";

heart.style.left=Math.random()*window.innerWidth+"px";
heart.style.fontSize=(Math.random()*20+20)+"px";
heart.style.animationDuration=(Math.random()*3+3)+"s";

document.body.appendChild(heart);

setTimeout(()=>heart.remove(),5000);

}

}

function createFlowers(){

for(let i=0;i<20;i++){

let flower=document.createElement("div");

flower.className="flower";
flower.innerHTML="🌸";

flower.style.left=Math.random()*window.innerWidth+"px";
flower.style.fontSize=(Math.random()*20+20)+"px";
flower.style.animationDuration=(Math.random()*4+4)+"s";

document.body.appendChild(flower);

setTimeout(()=>flower.remove(),6000);

}

}

