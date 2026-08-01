// Floating Hearts
const hearts = document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.innerHTML="💜";

heart.style.position="absolute";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-20px";
heart.style.fontSize=(20+Math.random()*25)+"px";
heart.style.opacity=Math.random();

heart.style.animation=`fall ${5+Math.random()*5}s linear`;

hearts.appendChild(heart);

setTimeout(()=>{
heart.remove();
},10000);

}

setInterval(createHeart,300);

// Heart Animation
const style=document.createElement("style");

style.innerHTML=`
@keyframes fall{
0%{
transform:translateY(-10vh) rotate(0deg);
}
100%{
transform:translateY(110vh) rotate(360deg);
}
}
`;

document.head.appendChild(style);


// Back To Top
const topBtn=document.getElementById("topBtn");

window.addEventListener("scroll",()=>{

if(window.scrollY>400){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

// Background Music
const music=document.getElementById("music");

window.addEventListener("click",()=>{

music.play().catch(()=>{});

},{once:true});

// Fade-in Sections
const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{
opacity:0,
transform:"translateY(60px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],{

duration:900,

fill:"forwards"

});

}

});

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});

function showSecret(){

document.getElementById("secretMessage").style.display="block";

confetti({
particleCount:150,
spread:120
});

}

const quotes=[

"True friendship never fades ❤️",

"Best friends make every moment special 💜",

"Distance means nothing when hearts stay connected 🌍",

"Real friends become family ❤️",

"Friends like you are priceless ✨"

];

function newQuote(){

document.getElementById("quote").innerHTML=

quotes[Math.floor(Math.random()*quotes.length)];

}

let num=0;

const counter=setInterval(()=>{

num++;

document.getElementById("count").innerHTML=num+"%";

if(num>=100){

clearInterval(counter);

}

},30);

function quizAnswer(answer){

let result="";

if(answer==="me"){
result="😂 Nice try! But we both are equally crazy!";
}

if(answer==="you"){
result="🤣 Maybe... but you're still the best!";
}

if(answer==="both"){
result="🎉 Correct! That's why our friendship is unforgettable! ❤️";
}

document.getElementById("quizResult").innerHTML=result;

confetti({
particleCount:120,
spread:100
});

}

document.getElementById("promiseBtn").onclick=function(){

this.innerHTML="💜 Promise Accepted Forever 💜";

confetti({
particleCount:200,
spread:180
});

}

const compliments=[

"❤️ You're Amazing",

"💜 Lucky To Have You",

"😊 Stay Happy Always",

"✨ You're One Of A Kind",

"🌸 Thank You For Everything"

];

setInterval(()=>{

const note=document.createElement("div");

note.innerHTML=
compliments[Math.floor(Math.random()*compliments.length)];

note.style.position="fixed";
note.style.left=Math.random()*80+"vw";
note.style.top="15%";
note.style.padding="12px 20px";
note.style.background="#ffffff22";
note.style.backdropFilter="blur(10px)";
note.style.borderRadius="20px";
note.style.zIndex="9999";
note.style.animation="fadeOut 4s forwards";

document.body.appendChild(note);

setTimeout(()=>{
note.remove();
},4000);

},5000);

document.getElementById("giftBox").onclick=function(){

this.innerHTML="🎊";

document.getElementById("giftMessage").style.display="block";

confetti({
particleCount:500,
spread:360
});

music.play().catch(()=>{});

}