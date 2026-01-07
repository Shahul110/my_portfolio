const cards=document.querySelectorAll(".carousel-card");
const track=document.getElementById("track");
let index=0;

function update(){
  cards.forEach(c=>c.classList.remove("active"));
  cards[index].classList.add("active");
  track.style.transform=`translateX(${-index*100}%)`;
}

function move(dir){
  index+=dir;
  if(index<0) index=cards.length-1;
  if(index>=cards.length) index=0;
  update();
}

document.getElementById("year").textContent=new Date().getFullYear();