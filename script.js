const pages=document.querySelectorAll('.page');
let current=0;

document.getElementById('nextBtn').onclick=()=>{
 if(current<pages.length){
  pages[current].classList.add('flipped');
  current++;
 }
};

document.getElementById('prevBtn').onclick=()=>{
 if(current>0){
  current--;
  pages[current].classList.remove('flipped');
 }
};
