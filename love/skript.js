document.getElementById("enter").onclick = function(){

document.querySelector(".timeline").classList.remove("hidden")
document.querySelector(".cards").classList.remove("hidden")
document.querySelector(".final").classList.remove("hidden")

window.scrollTo({
top:window.innerHeight,
behavior:"smooth"
})

}

// carte che si girano
document.querySelectorAll(".card").forEach(card=>{
card.onclick=()=>{
card.classList.toggle("flip")
}
})

// sorpresa finale
document.getElementById("surprise").onclick=function(){
document.getElementById("secret").classList.remove("hidden")
}

// canvas
const canvas = document.getElementById("particles")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles=[]

// creo i cuori
for(let i=0;i<80;i++){
particles.push({
x:Math.random()*canvas.width,
y:Math.random()*canvas.height,
size:10 + Math.random()*10,
dy:0.5 + Math.random()*1
})
}

// funzione per disegnare un cuore
function drawHeart(x,y,size){

ctx.beginPath()

ctx.moveTo(x, y)

ctx.bezierCurveTo(
x, y - size/2,
x - size, y - size/2,
x - size, y
)

ctx.bezierCurveTo(
x - size, y + size/2,
x, y + size,
x, y + size*1.3
)

ctx.bezierCurveTo(
x, y + size,
x + size, y + size/2,
x + size, y
)

ctx.bezierCurveTo(
x + size, y - size/2,
x, y - size/2,
x, y
)

ctx.fillStyle="#ffea009e"
ctx.fill()

}

// animazione
function animate(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{

drawHeart(p.x,p.y,p.size)

p.y += p.dy

if(p.y > canvas.height){
p.y = -20
p.x = Math.random()*canvas.width
}

})

requestAnimationFrame(animate)

}

animate()