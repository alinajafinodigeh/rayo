AOS.init();
const swiper = new Swiper(".mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  loop: true,
  autoplay: { delay: 2000 },
  breakpoints: {
    320: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
  },
});
const observer = new MutationObserver(() => {
  if (document.body.classList.contains("dark-mode")) {
    document.querySelector("main").classList.add("bg-black", "text-white");
  } else {
    document.querySelector("main").classList.remove("bg-black", "text-white");
  }
});
observer.observe(document.body, {
  attributes: true,
  attributeFilter: ["class"],
});
