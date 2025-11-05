const BtnMobile = document.querySelector(".btn-mobile");
const NavLinks = document.getElementById('nav-links');
const Icon = document.querySelector(".btn-mobile i");

BtnMobile.addEventListener('click', () =>{
     NavLinks.classList.toggle('show');
     Icon.classList.toggle('fa-times');
     Icon.classList.toggle('fa-bars');
});

