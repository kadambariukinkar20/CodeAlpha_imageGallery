const images = [

"images/img1.jpg",
"images/img2.jpg",
"images/img3.jpg",
"images/img4.jpg",
"images/img5.jpg",
"images/img6.jpg"

];

let currentIndex = 0;

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

function openLightbox(index){

currentIndex = index;

lightbox.style.display = "flex";

lightboxImg.src = images[currentIndex];

}

function closeLightbox(){

lightbox.style.display = "none";

}

function nextImage(){

currentIndex++;

if(currentIndex >= images.length){
currentIndex = 0;
}

lightboxImg.src = images[currentIndex];

}

function prevImage(){

currentIndex--;

if(currentIndex < 0){
currentIndex = images.length - 1;
}

lightboxImg.src = images[currentIndex];

}

function filterImages(category){

const items =
document.querySelectorAll(".gallery-item");

items.forEach(item=>{

if(category === "all"){
item.style.display="block";
}
else if(item.classList.contains(category)){
item.style.display="block";
}
else{
item.style.display="none";
}

});

}
const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click",()=>{

document.body.classList.toggle(
"light-theme"
);

if(
document.body.classList.contains(
"light-theme"
)
){
themeBtn.textContent="☀️";
}
else{
themeBtn.textContent="🌙";
}

});