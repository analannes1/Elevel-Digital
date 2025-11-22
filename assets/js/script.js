// EFEITOS MENU MOBILE
document.addEventListener("DOMContentLoaded", () => {
    const menuMobile = document.getElementById("menu-mobile");
    const menuWeb = document.getElementById("menu-web");
    const menuLinks = document.querySelectorAll("#menu-web a");
    const sections = document.querySelectorAll("section[id]");
  
    menuMobile.addEventListener("click", (e) => {
      e.stopPropagation();
      menuMobile.classList.toggle("active");
      menuWeb.classList.toggle("show");
    });
  
    menuLinks.forEach(link => {
      link.addEventListener("click", () => {
        closeMenu();
        menuLinks.forEach(l => l.classList.remove("active"));
        link.classList.add("active");
      });
    });
  
    document.addEventListener("click", (e) => {
      const isClickInsideMenu = menuWeb.contains(e.target) || menuMobile.contains(e.target);
      if (!isClickInsideMenu && menuWeb.classList.contains("show")) {
        closeMenu();
      }
    });
  
    window.addEventListener("scroll", () => {
      if (menuWeb.classList.contains("show")) {
        closeMenu();
      }
      setActiveMenu();
    });
  
    function setActiveMenu() {
      const scrollPos = window.scrollY + window.innerHeight / 3;
  
      sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");
  
        if (scrollPos >= top && scrollPos < top + height) {
          menuLinks.forEach(link => link.classList.remove("active"));
          const menuLink = document.querySelector(`#menu-web a[href="#${id}"]`);
          if (menuLink) menuLink.classList.add("active");
        }
      });
    }
  
    function closeMenu() {
      menuWeb.classList.remove("show");
      menuMobile.classList.remove("active");
    }
  
    window.addEventListener("load", setActiveMenu);
  });

//SLIDES
const track = document.querySelector(".carousel-track");
const slides = document.querySelectorAll(".client-slide");

let index = 0;
const total = slides.length;

function update() {
    track.style.transform = `translateX(-${index * 100}%)`;
}

let autoSlide = setInterval(() => {
    index = (index + 1) % total;
    update();
}, 3000);