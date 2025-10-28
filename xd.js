let a1=document.querySelector('.a1')
let a2=document.querySelector('.a2')
let a3=document.querySelector('.a3')
let polosochki=document.querySelector('.polosochki')

polosochki.addEventListener('click',function(){
    a2.classList.toggle('hidn')
    a1.classList.toggle('rot1')
    a3.classList.toggle('rot2')
})