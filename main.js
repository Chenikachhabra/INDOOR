// -----------toggle button---------------------
// -----------toggle button---------------------
const navMenu = document.getElementById("nav-menu");
const hamBurger = document.getElementById("hamburger");
const navLinks = document.querySelectorAll(".nav-link");

// hamburger click
hamBurger.addEventListener("click", () => {
  navMenu.classList.toggle("translate-x-0");
  navMenu.classList.toggle("-translate-x-full");

  hamBurger.classList.toggle("ri-menu-4-line");
  hamBurger.classList.toggle("ri-close-large-line");
});

// nav link click → close menu
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("translate-x-0");
    navMenu.classList.add("-translate-x-full");

    hamBurger.classList.remove("ri-close-large-line");
    hamBurger.classList.add("ri-menu-4-line");
  });
});

// -----------show scroll up--------------------
const scrollUp = () => {
  const scrollupBtn = document.getElementById("scroll-up");

  if (window.scrollY >= 100) {
    scrollupBtn.classList.remove("bottom-[-100px]");
    scrollupBtn.classList.add("bottom-4");
  } else {
    scrollupBtn.classList.add("bottom-[-100px]");
    scrollupBtn.classList.remove("bottom-4");
  }
};

const scrollHeader = () => {
  const header = document.getElementById("navbar");

  if (window.scrollY >= 100) {
    header.classList.add("border-b-4", "border-yellow-500");
  } else {
    header.classList.remove("border-b-4", "border-yellow-500");
  }
};

window.addEventListener("scroll", scrollUp);
window.addEventListener("scroll", scrollHeader);

// -----------swiper----------------------------
const swiper = new Swiper(".swiper", {
  // Optional parameters
  speed: 400,
  spaceBetween: 30,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  grabCursor: true,
  breakpoints: {
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});
// -----------scroll sections active link-------
const activeLink = () => {
  const sections = document.querySelectorAll("section");
  const navLink = document.querySelectorAll(".nav-link");

  let current = "home";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (this.scrollY > sectionTop - 60) {
      current = section.getAttribute("id");
    }
  });
  navLinks.forEach((item) => {
    item.classList.remove("active");
    if (item.href.includes(current)) {
      item.classList.add("active");
    }
  });
};
window.addEventListener("scroll", activeLink);
// -----------scroll reveal animation-----------
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
  reset: true,
});
sr.reveal(
  `.home_data , .about_top  , .popular_top ,.review_top , .review_swiper , .footer_icon , .footer_content , .copy_right`,
);
sr.reveal(`.home_image `, { delay: 500, scale: 0.5 });

sr.reveal(`.service_card , .popular_card `, { interval: 100 });

sr.reveal(`.about_leaf  `, { dealy: 1000, origin: "right" });
sr.reveal(`.review_leaf , .footer_floral  `, { dealy: 1000, origin: "left" });
sr.reveal(`.about_item_1_image , about_item_2_content `, {
  dealy: 1000,
  origin: "right",
});
sr.reveal(`.about_item_2_image , about_item_1_content `, {
  dealy: 1000,
  origin: "left",
});
