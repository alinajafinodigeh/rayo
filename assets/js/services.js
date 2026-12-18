// تنظیمات اولیه GSAP
gsap.registerPlugin(ScrollTrigger);

// حالت تاریک/روشن
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-theme");

  if (document.body.classList.contains("dark-theme")) {
    themeIcon.className = "fas fa-sun";
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.className = "fas fa-moon";
    localStorage.setItem("theme", "light");
  }
});

// بارگذاری حالت ذخیره شده
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeIcon.className = "fas fa-sun";
}

// منو همبرگری
const hamburgerMenu = document.getElementById("menuToggle");
const menuOverlay = document.getElementById("menuOverlay");
const menuClose = document.getElementById("menuClose");
const menuLinks = document.querySelectorAll(".menu-list a");

hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("active");
  menuOverlay.classList.toggle("active");

  if (menuOverlay.classList.contains("active")) {
    document.body.style.overflow = "hidden";
  } else {
    document.body.style.overflow = "auto";
  }
});

menuClose.addEventListener("click", () => {
  hamburgerMenu.classList.remove("active");
  menuOverlay.classList.remove("active");
  document.body.style.overflow = "auto";
});

menuOverlay.addEventListener("click", (e) => {
  if (e.target === menuOverlay) {
    hamburgerMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// بستن منو با کلیک روی لینک‌ها
menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    hamburgerMenu.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

// ایجاد متن دایره‌ای برای بخش ویدئو
const circleText = document.getElementById("circleText");
const circleTextContent =
  "our serices  • design • develop • branding • marketing • ";

for (let i = 0; i < circleTextContent.length; i++) {
  const span = document.createElement("span");
  span.textContent = circleTextContent[i];
  span.style.transform = `rotate(${i * (360 / circleTextContent.length)}deg)`;
  circleText.appendChild(span);
}

// انیمیشن چرخش متن دایره‌ای با GSAP
gsap.to(".circle-text", {
  rotation: 360,
  duration: 40,
  ease: "none",
  repeat: 1,
});

// انیمیشن اسکرول برای چرخش متن دایره‌ای
ScrollTrigger.create({
  trigger: ".video-section",
  start: "top bottom",
  end: "bottom top",
  onUpdate: (self) => {
    const progress = self.progress;
    gsap.to(".circle-text", {
      rotation: progress * 360,
      duration: 3,
    });
  },
});

// تصویر شناور برای service items
const floatingImage = document.getElementById("floatingImage");
let mouseX = 0;
let mouseY = 0;
let imageX = 0;
let imageY = 0;

document.querySelectorAll(".service-item").forEach((item) => {
  const imageUrl = item.getAttribute("data-image");

  item.addEventListener("mouseenter", () => {
    if (!imageUrl) return;
    floatingImage.src = imageUrl;
    gsap.to(floatingImage, {
      opacity: 1,
      visibility: "visible",
      duration: 0.3,
    });
  });

  item.addEventListener("mouseleave", () => {
    gsap.to(floatingImage, {
      opacity: 0,
      visibility: "hidden",
      duration: 2.3,
    });
  });
});

// انیمیشن تصویر شناور با GSAP
function updateFloatingImage() {
  const speed = 0.1;
  const dx = mouseX - imageX;
  const dy = mouseY - imageY;

  imageX += dx * speed;
  imageY += dy * speed;

  floatingImage.style.left = `${imageX}px`;
  floatingImage.style.top = `${imageY}px`;

  requestAnimationFrame(updateFloatingImage);
}

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

updateFloatingImage();

// انیمیشن متن پویا (اصلاح شده برای فارسی)
const dynamicText = document.getElementById("dynamicText");
const dynamicSubtext = document.getElementById("dynamicSubtext");

// انیمیشن اسکرول برای متن پویا
ScrollTrigger.create({
  trigger: ".dynamic-text-section",
  start: "top 70%",
  end: "bottom 30%",
  onEnter: () => {
    gsap.to(dynamicText, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power2.out",
    });

    gsap.to(dynamicSubtext, {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.3,
      ease: "power2.out",
    });
  },
  onLeaveBack: () => {
    gsap.to([dynamicText, dynamicSubtext], {
      opacity: 0,
      y: 30,
      duration: 0.5,
    });
  },
});

// انیمیشن پارالکس
const parallaxImage = document.querySelector(".parallax-image img");
const parallaxTitle = document.querySelector(".parallax-text h2");

gsap.to(parallaxImage, {
  y: -100,
  ease: "none",
  scrollTrigger: {
    trigger: ".parallax-section",
    start: "top bottom",
    end: "bottom top",
    scrub: true,
  },
});

// انیمیشن fade-in برای عناصر با اسکرول
gsap.utils
  .toArray(
    ".service-card, .service-item, .project-card, .hero-title, .hero-description"
  )
  .forEach((element) => {
    gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 30,
      },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  });

// اسموت اسکرول برای لینک‌های منو
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (targetId === "#") return;

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 100,
        behavior: "smooth",
      });
    }
  });
});

// جلوگیری از اسکرول هنگام باز بودن منو
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768 && document.body.style.overflow === "hidden") {
    document.body.style.overflow = "auto";
  }
});
