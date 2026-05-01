const menus = document.querySelector("nav ul");
const header = document.querySelector("header");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");

if (menuBtn && menus) {
  menuBtn.addEventListener("click", () => {
    menus.classList.add("display");
  });
}

if (closeBtn && menus) {
  closeBtn.addEventListener("click", () => {
    menus.classList.remove("display");
  });
}

// scroll sticky navbar
window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 20) {
    header.classList.add('sticky');
  } else {
    header.classList.remove('sticky');
  }
});

// static numbers
const countersEl = document.querySelectorAll(".numbers");
countersEl.forEach((counters) =>{
  counters.textContent = 0;

  incereamentCounters();

  function increamentCounters(){
    let currentNum = +counters.textContent;
    const dataCeil = counters.getAttribute("data-ceil");

    const incereament = dataCeil / 25;

    currentNum = Math.ceil(currentNum + incereament);

    if(currentNum<dataCeil){
      counters.textContent = currentNum;
      setTimeout(increamentCounters, 70)
    }else{
      counters.textContent = dataCeil;
    }
  }
  }

)
