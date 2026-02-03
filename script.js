{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx566\tx1133\tx1700\tx2267\tx2834\tx3401\tx3968\tx4535\tx5102\tx5669\tx6236\tx6803\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const canvas = document.getElementById("confettiCanvas");\
const ctx = canvas.getContext("2d");\
canvas.width = window.innerWidth;\
canvas.height = window.innerHeight;\
\
function random(min, max) \{\
  return Math.random() * (max - min) + min;\
\}\
\
class Confetti \{\
  constructor() \{\
    this.x = random(0, canvas.width);\
    this.y = random(-canvas.height, 0);\
    this.size = random(4, 8);\
    this.speed = random(2, 5);\
    this.color = `hsl($\{Math.random() * 360\}, 100%, 50%)`;\
  \}\
  update() \{\
    this.y += this.speed;\
    if (this.y > canvas.height) this.y = -10;\
  \}\
  draw() \{\
    ctx.fillStyle = this.color;\
    ctx.fillRect(this.x, this.y, this.size, this.size);\
  \}\
\}\
\
let confetti = Array.from(\{ length: 250 \}, () => new Confetti());\
\
function animateConfetti() \{\
  ctx.clearRect(0, 0, canvas.width, canvas.height);\
  confetti.forEach(c => \{\
    c.update();\
    c.draw();\
  \});\
  requestAnimationFrame(animateConfetti);\
\}\
\
const yesBtn = document.getElementById("yesBtn");\
const noBtn = document.getElementById("noBtn");\
const yesSound = document.getElementById("yesSound");\
\
// No button runs away\
noBtn.addEventListener("mouseover", () => \{\
  noBtn.style.position = "absolute";\
  noBtn.style.left = random(0, window.innerWidth - noBtn.offsetWidth) + "px";\
  noBtn.style.top = random(0, window.innerHeight - noBtn.offsetHeight) + "px";\
\});\
\
// Yes click\
yesBtn.addEventListener("click", () => \{\
  yesSound.play();\
  animateConfetti();\
  document.querySelector(".container").innerHTML =\
    "<h1>\uc0\u55357 \u56470  YAYYY!! See you on Valentine\'92s \u55357 \u56470 </h1>";\
\});\
}