document.addEventListener("DOMContentLoaded", function () {
  // تغییر تم (تاریک/روشن)
  const themeToggle = document.getElementById("theme-toggle");
  const icon = themeToggle.querySelector("i");

  themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-theme");
    if (document.body.classList.contains("dark-theme")) {
      icon.classList.remove("fa-moon");
      icon.classList.add("fa-sun");
    } else {
      icon.classList.remove("fa-sun");
      icon.classList.add("fa-moon");
    }
  });

  // اسلایدر 1: حروف هیرو
  const swiper1 = new Swiper(".lettersSwiper", {
    direction: "vertical",
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
    },
    speed: 800,
    effect: "fade",
    fadeEffect: {
      crossFade: true,
    },
  });

  // اسلایدر 2: حروف افقی
  const swiper2 = new Swiper(".lettersSwiper2", {
    direction: "horizontal",
    loop: true,
    autoplay: {
      delay: 1500,
      disableOnInteraction: false,
    },
    speed: 1000,
    slidesPerView: 2,
    spaceBetween: 20,
    breakpoints: {
      576: {
        slidesPerView: 3,
      },
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 5,
      },
      1200: {
        slidesPerView: 6,
      },
    },
  });

  // اسلایدر 3: حروف عمودی (بخش 7)
  const swiper3 = new Swiper(".lettersSwiper3", {
    direction: "vertical",
    loop: true,
    autoplay: {
      delay: 2000,
      disableOnInteraction: false,
      reverseDirection: false,
    },
    speed: 800,
    slidesPerView: 3,
    spaceBetween: 20,
    centeredSlides: true,
    breakpoints: {
      768: {
        slidesPerView: 4,
      },
      992: {
        slidesPerView: 5,
      },
    },
  });

  // اسلایدر 4: کارت‌های بلور
  const swiper4 = new Swiper(".cardBlurSwiper", {
    direction: "horizontal",
    loop: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    speed: 600,
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      992: {
        slidesPerView: 3,
      },
    },
  });

  // اسلایدر 5: اسلایدر عمودی بالا (بخش 9)
  const swiper5 = new Swiper(".verticalSwiperTop", {
    direction: "horizontal",
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
    speed: 800,
    slidesPerView: 1,
    spaceBetween: 30,
    effect: "slide",
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 40,
      },
    },
  });

  // اسلایدر 6: اسلایدر عمودی پایین (بخش 9)
  const swiper6 = new Swiper(".verticalSwiperBottom", {
    direction: "horizontal",
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    speed: 800,
    slidesPerView: 1,
    spaceBetween: 30,
    effect: "slide",
    breakpoints: {
      768: {
        slidesPerView: 2,
        spaceBetween: 40,
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 40,
      },
    },
  });

  // انیمیشن متن با GSAP
  gsap.registerPlugin(ScrollTrigger);

  // انیمیشن اسکرول متن برای بخش‌های 2 و 6
  const textScrollElements = document.querySelectorAll(
    ".text-scroll-animation"
  );

  textScrollElements.forEach((element) => {
    const innerText = element.querySelector(".text-scroll-inner");
    const text = innerText.textContent;

    // حذف متن اصلی
    innerText.style.opacity = "0";

    // ایجاد اسپن‌های جداگانه برای هر حرف
    const letters = text.split("");
    innerText.innerHTML = "";

    letters.forEach((letter, index) => {
      const span = document.createElement("span");
      span.className = "text-letter";
      span.textContent = letter === " " ? "\u00A0" : letter;
      innerText.appendChild(span);
    });

    // انیمیشن حروف
    const textLetters = innerText.querySelectorAll(".text-letter");

    // انیمیشن اولیه
    gsap.fromTo(
      textLetters,
      {
        y: 50,
        opacity: 0,
        rotationX: 90,
      },
      {
        y: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.05,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );

    // انیمیشن hover
    element.addEventListener("mouseenter", () => {
      gsap.to(textLetters, {
        y: -10,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.out",
      });
    });

    element.addEventListener("mouseleave", () => {
      gsap.to(textLetters, {
        y: 0,
        duration: 0.3,
        stagger: 0.02,
        ease: "power2.out",
      });
    });
  });

  // انیمیشن کارت‌ها
  gsap.from(".card", {
    scrollTrigger: {
      trigger: ".grid-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    y: 50,
    opacity: 0,
    duration: 1,
    stagger: 0.2,
  });

  // انیمیشن اسلایدر حروف
  gsap.from(".single-letter", {
    scrollTrigger: {
      trigger: ".letters-slider-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    scale: 0,
    opacity: 0,
    duration: 0.5,
    stagger: 0.1,
  });

  // انیمیشن کارت‌های واریانت
  gsap.from(".card-variant", {
    scrollTrigger: {
      trigger: ".two-cards-section",
      start: "top 80%",
      toggleActions: "play none none reverse",
    },
    x: -100,
    opacity: 0,
    duration: 1,
    stagger: 0.3,
  });

  // انیمیشن بخش اسلایدرهای عمودی
  gsap.from(".vertical-slider-title", {
    scrollTrigger: {
      trigger: ".vertical-sliders-section",
      start: "top 70%",
      toggleActions: "play none none reverse",
    },
    scale: 0.5,
    opacity: 0,
    duration: 1,
    ease: "elastic.out(1, 0.5)",
  });
});
const themeToggle = document.querySelector(".theme-toggle");
const body = document.body;
const hamburgerBtn = document.getElementById("hamburgerBtn");
const overlayMenu = document.getElementById("overlayMenu");

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
});

hamburgerBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  overlayMenu.classList.toggle("active");
});

overlayMenu.addEventListener("click", () => {
  overlayMenu.classList.remove("active");
});

document.addEventListener("DOMContentLoaded", function () {
  // 1. Initialize all Swipers with proper heights
  const swipers = {
    heroSwiper: new Swiper(".heroSwiper", {
      direction: "vertical",
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      loop: true,
      speed: 800,
      effect: "fade",
      fadeEffect: {
        crossFade: true,
      },
      height: 100, // Fixed height
      slidesPerView: 1,
      spaceBetween: 0,
    }),

    lettersSwiper1: new Swiper(".lettersSwiper1", {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      breakpoints: {
        576: {
          slidesPerView: 4,
        },
        768: {
          slidesPerView: 5,
        },
        1024: {
          slidesPerView: 7,
        },
      },
    }),

    lettersSwiper2: new Swiper(".lettersSwiper2", {
      slidesPerView: 3,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 1500,
        disableOnInteraction: false,
      },
      breakpoints: {
        576: {
          slidesPerView: 4,
        },
        768: {
          slidesPerView: 5,
        },
        1024: {
          slidesPerView: 6,
        },
      },
    }),

    cardBlurSwiper: new Swiper(".cardBlurSwiper", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        1024: {
          slidesPerView: 3,
        },
      },
    }),

    autoSwiper1: new Swiper(".autoSwiper1", {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
      },
    }),

    autoSwiper2: new Swiper(".autoSwiper2", {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
      },
    }),
  };

  // 2. GSAP Animation for Text Scroll (Fixed for Farsi/Arabic)
  function initTextScrollAnimations() {
    const textElements = document.querySelectorAll(".animate-text-scroll");

    textElements.forEach((element) => {
      const text = element.getAttribute("data-text");
      element.innerHTML = "";

      // For Farsi/Arabic, we need to handle text differently
      // Instead of splitting characters, we'll create words or meaningful units

      // Method 1: Split by words (recommended for Farsi)
      const words = text.split(" ").filter((word) => word.trim() !== "");

      // Create a container for words
      const wordsContainer = document.createElement("div");
      wordsContainer.className = "words-container";
      wordsContainer.style.display = "flex";
      wordsContainer.style.flexWrap = "wrap";
      wordsContainer.style.justifyContent = "center";
      wordsContainer.style.gap = "10px";
      wordsContainer.style.direction = "rtl";

      // Add each word
      words.forEach((word) => {
        const wordSpan = document.createElement("span");
        wordSpan.className = "farsi-word";
        wordSpan.textContent = word;
        wordSpan.style.display = "inline-block";
        wordSpan.style.opacity = "0";
        wordSpan.style.transform = "translateY(20px)";
        wordsContainer.appendChild(wordSpan);
      });

      element.appendChild(wordsContainer);

      // Get all word elements
      const wordElements = wordsContainer.querySelectorAll(".farsi-word");

      // Animate words with GSAP (staggered animation)
      gsap.fromTo(
        wordElements,
        {
          opacity: 0,
          y: 30,
          rotationX: -30,
        },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.7)",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    });
  }

  // Alternative: Character animation that preserves Farsi text integrity
  function initFarsiCharacterAnimation() {
    const textElements = document.querySelectorAll(
      ".farsi-character-animation"
    );

    textElements.forEach((element) => {
      const text = element.getAttribute("data-text");
      element.innerHTML = "";

      // Create a wrapper to maintain RTL context
      const wrapper = document.createElement("div");
      wrapper.className = "farsi-wrapper";
      wrapper.style.display = "inline-block";
      wrapper.style.direction = "rtl";
      wrapper.style.unicodeBidi = "bidi-override";

      // Process text while preserving Farsi/Arabic character connections
      const processedText = processFarsiText(text);
      wrapper.innerHTML = processedText;

      element.appendChild(wrapper);

      // Animate the entire text first
      gsap.fromTo(
        wrapper,
        {
          opacity: 0,
          scale: 0.8,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    });
  }

  // Process Farsi text to maintain proper connections
  function processFarsiText(text) {
    // Create spans for each word while preserving the Arabic/Farsi script
    const words = text.split(" ");
    let result = "";

    words.forEach((word, index) => {
      // Wrap each word in a span with proper RTL styling
      result += `<span class="farsi-word-wrapper" style="display: inline-block; margin-left: 5px; opacity: 0; transform: translateX(20px);">${word}</span>`;
      if (index < words.length - 1) {
        result += '<span style="display: inline-block; width: 5px;"></span>';
      }
    });

    return result;
  }

  // Continuous text scroll for headlines
  function initContinuousTextScroll() {
    const containers = document.querySelectorAll(".continuous-text-scroll");

    containers.forEach((container) => {
      const text = container.getAttribute("data-text");
      const words = text.split(" ");

      // Create a marquee-like effect
      const marquee = document.createElement("div");
      marquee.className = "text-marquee";
      marquee.style.display = "flex";
      marquee.style.direction = "rtl";
      marquee.style.whiteSpace = "nowrap";
      marquee.style.gap = "40px";

      // Create multiple copies for seamless loop
      for (let i = 0; i < 3; i++) {
        words.forEach((word) => {
          const span = document.createElement("span");
          span.className = "marquee-word";
          span.textContent = word;
          span.style.display = "inline-block";
          span.style.opacity = "0.3";
          marquee.appendChild(span);
        });
      }

      container.innerHTML = "";
      container.appendChild(marquee);

      // Get total width
      const totalWidth = marquee.scrollWidth / 3;

      // Create scroll animation
      gsap.to(marquee, {
        x: totalWidth,
        duration: 20,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.wrap(-totalWidth, totalWidth),
        },
      });

      // Add fade in/out effect to words
      const wordsElements = marquee.querySelectorAll(".marquee-word");
      wordsElements.forEach((word, index) => {
        gsap.to(word, {
          opacity: 1,
          scale: 1.1,
          duration: 1,
          repeat: -1,
          yoyo: true,
          delay: index * 0.3,
        });
      });
    });
  }

  // Word reveal animation with masking effect
  function initWordRevealAnimation() {
    const elements = document.querySelectorAll(".word-reveal-animation");

    elements.forEach((element) => {
      const text = element.getAttribute("data-text");
      const words = text.split(" ");

      // Create container
      const container = document.createElement("div");
      container.className = "word-reveal-container";
      container.style.display = "flex";
      container.style.flexWrap = "wrap";
      container.style.direction = "rtl";
      container.style.justifyContent = "center";
      container.style.gap = "15px";

      // Add words with masking effect
      words.forEach((word) => {
        const wordWrapper = document.createElement("div");
        wordWrapper.className = "word-reveal-wrapper";
        wordWrapper.style.position = "relative";
        wordWrapper.style.overflow = "hidden";
        wordWrapper.style.display = "inline-block";

        const wordSpan = document.createElement("span");
        wordSpan.className = "reveal-word";
        wordSpan.textContent = word;
        wordSpan.style.display = "inline-block";

        const mask = document.createElement("div");
        mask.className = "word-mask";
        mask.style.position = "absolute";
        mask.style.top = "0";
        mask.style.left = "0";
        mask.style.width = "100%";
        mask.style.height = "100%";
        mask.style.background = "var(--primary-white)";
        mask.style.transform = "translateX(-100%)";

        wordWrapper.appendChild(wordSpan);
        wordWrapper.appendChild(mask);
        container.appendChild(wordWrapper);
      });

      element.innerHTML = "";
      element.appendChild(container);

      // Animate masks
      const masks = container.querySelectorAll(".word-mask");
      const wordsSpans = container.querySelectorAll(".reveal-word");

      gsap.fromTo(
        masks,
        {
          x: "-100%",
        },
        {
          x: "100%",
          duration: 1.2,
          stagger: 0.2,
          ease: "power2.inOut",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );

      // Animate words
      gsap.fromTo(
        wordsSpans,
        {
          opacity: 0.3,
          y: 10,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none none",
            once: true,
          },
        }
      );
    });
  }

  // Initialize animations when DOM is loaded
  document.addEventListener("DOMContentLoaded", function () {
    // Initialize the animations
    initTextScrollAnimations();

    // Optional: Initialize other animations if needed
    initFarsiCharacterAnimation();
    initContinuousTextScroll();
    initWordRevealAnimation();
  });

  // 4. Initialize animations
  initTextScrollAnimations();

  // 5. Initialize GSAP ScrollTrigger
  gsap.registerPlugin(ScrollTrigger);

  // 6. Fix hero swiper height on resize
  window.addEventListener("resize", function () {
    const heroSwiper = document.querySelector(".heroSwiper");
    const heroSwiperContainer = document.querySelector(
      ".hero-swiper-container"
    );

    if (window.innerWidth < 768) {
      heroSwiper.style.height = "80px";
      heroSwiperContainer.style.height = "100px";
    } else {
      heroSwiper.style.height = "100px";
      heroSwiperContainer.style.height = "120px";
    }
  });
});
