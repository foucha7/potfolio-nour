let menu=document.querySelector("#menu-icon");
let navbar=document.querySelector(".navbar");

menu.oneclick = () => {
    menu.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

window.onscroll = () => {
    menu.classList.remove('bx-x');
    navbar.classList.remove('active');
}

const typed = new Typed('.multiple-text', {
      strings: ['ICT Engineering Student', 'Backend Developer'],
      typeSpeed: 80,
      backspeed:80,
      backDelay:1200,
      loop:true,
    });