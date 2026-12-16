
/* PORTFOLIO INTERACTIVE FEATURES*/

document.addEventListener("DOMContentLoaded", () => {

  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const menuToggle = document.querySelector(
    ".mobile-menu-toggle"
  );

  const navigation = document.getElementById("primaryNav");
  const progress = document.getElementById("readingProgress");
  const backToTop = document.getElementById("backToTop");

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* MOBILE MENU */

  function closeMenu() {
    if (!navigation || !menuToggle) return;

    navigation.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navigation) {
    menuToggle.addEventListener("click", () => {

      const isOpen = navigation.classList.toggle("menu-open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    navLinks.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        !navigation.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  /* SCROLL PROGRESS + ACTIVE SECTION */

  function updateScroll() {

    const scrollableHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    if (progress) {
      const percentage = scrollableHeight > 0
        ? (window.scrollY / scrollableHeight) * 100
        : 0;

      progress.style.width = percentage + "%";
    }

    if (backToTop) {
      backToTop.classList.toggle(
        "is-visible",
        window.scrollY > 600
      );
    }

    let currentSection = "home";

    sections.forEach(section => {
      const position = section.getBoundingClientRect();

      if (position.top <= 180) {
        currentSection = section.id;
      }
    });

    navLinks.forEach(link => {
      const active =
        link.getAttribute("href") === "#" + currentSection;

      link.classList.toggle("is-active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let scrollQueued = false;

  window.addEventListener("scroll", () => {
    if (scrollQueued) return;

    scrollQueued = true;

    requestAnimationFrame(() => {
      updateScroll();
      scrollQueued = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateScroll);

  updateScroll();

  /* BACK TO TOP */

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  /* REVEAL ANIMATIONS */

  if (
    !reduceMotion &&
    "IntersectionObserver" in window
  ) {

    const targets = document.querySelectorAll(
      ".section-heading, .education-card, .skill-card, " +
      ".showcase-card, .exp-entry, .contact-card"
    );

    const observer = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 30px 0px"
      }
    );

    targets.forEach(target => {
      target.classList.add("reveal-on-scroll");
      observer.observe(target);
    });

    document.body.classList.add("js-ready");
  }

});


document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(
    '.nav-links a[href^="#"]'
  );

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  const progress = document.getElementById(
    "readingProgress"
  );

  const backToTop = document.getElementById(
    "backToTop"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Update progress, active navigation and top button
  function updateScroll() {
    const maximumScroll =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const percent = maximumScroll > 0
      ? Math.min(100, Math.max(
          0,
          (window.scrollY / maximumScroll) * 100
        ))
      : 0;

    if (progress) {
      progress.style.width = percent + "%";
    }

    if (backToTop) {
      backToTop.classList.toggle(
        "is-visible",
        window.scrollY > 500
      );
    }

    let activeId = "home";

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= 180) {
        activeId = section.id;
      }
    });

    navLinks.forEach(link => {
      const active =
        link.getAttribute("href") === "#" + activeId;

      link.classList.toggle("is-active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  let ticking = false;

  window.addEventListener("scroll", () => {
    if (ticking) return;

    ticking = true;

    window.requestAnimationFrame(() => {
      updateScroll();
      ticking = false;
    });
  }, { passive: true });

  window.addEventListener("resize", updateScroll);

  updateScroll();

  // Back to top
  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "auto" : "smooth"
      });
    });
  }

  // Reveal animations
  if (
    !reduceMotion &&
    "IntersectionObserver" in window
  ) {
    const targets = document.querySelectorAll(
      ".section-heading, .education-card, " +
      ".skill-card, .showcase-card, " +
      ".exp-entry, .contact-card"
    );

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px 30px 0px"
      }
    );

    targets.forEach(target => {
      target.classList.add("reveal-on-scroll");
      observer.observe(target);
    });

    document.body.classList.add("js-ready");
  }
});


/*MOUSE FOLLOWING GLOW EFFECT */

(() => {
  const glow = document.getElementById("cursorGlow");

  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!glow || !canHover || reducedMotion) return;

  const size = 430;

  let mouseX = -1000;
  let mouseY = -1000;

  let currentX = -1000;
  let currentY = -1000;

  let animationId = null;

  function animateGlow() {
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    glow.style.transform = `translate3d(
      ${currentX - size / 2}px,
      ${currentY - size / 2}px,
      0
    )`;

    animationId = requestAnimationFrame(animateGlow);
  }

  window.addEventListener("pointermove", event => {
    mouseX = event.clientX;
    mouseY = event.clientY;

    glow.style.opacity = "1";

    if (animationId === null) {
      animateGlow();
    }
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    glow.style.opacity = "0";
  });

  window.addEventListener("blur", () => {
    glow.style.opacity = "0";
  });
})();


/*INTERACTIVE CARD SPOTLIGHT*/

(() => {
  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (!canHover || reduceMotion) return;

  const cards = document.querySelectorAll(
    ".education-card, " +
    ".skill-card, " +
    ".showcase-card, " +
    ".exp-content, " +
    ".contact-card, " +
    ".premium-intro-card"
  );

  cards.forEach(card => {
    card.classList.add("spotlight-card");

    // Prevent adding the glow twice
    if (card.querySelector(":scope > .spotlight-light")) {
      return;
    }

    const light = document.createElement("span");
    light.className = "spotlight-light";
    light.setAttribute("aria-hidden", "true");

    card.appendChild(light);

    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      light.style.setProperty("--mouse-x", x + "px");
      light.style.setProperty("--mouse-y", y + "px");
    }, { passive: true });
  });
})();


/* ACTIVE SIDE NAVIGATION */

document.addEventListener("DOMContentLoaded", () => {
  const links = document.querySelectorAll(
    ".side-nav-link:not(.side-nav-top)"
  );

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  function updateActiveSection() {
    let current = "home";

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <=
          window.innerHeight * 0.45) {
        current = section.id;
      }
    });

    links.forEach(link => {
      const active = link.getAttribute("href") === "#" + current;

      link.classList.toggle("active", active);

      if (active) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener(
    "scroll",
    updateActiveSection,
    { passive: true }
  );

  updateActiveSection();
});
/* Show side navigation after Home section */

document.addEventListener("DOMContentLoaded", () => {
  const sideNav = document.querySelector(".side-navigation");
  const aboutSection = document.querySelector("#about");

  if (!sideNav || !aboutSection) return;

  function toggleSideNav() {
    const aboutTop = aboutSection.getBoundingClientRect().top;

    sideNav.classList.toggle(
      "show-side-nav",
      aboutTop <= window.innerHeight * 0.55
    );
  }

  window.addEventListener("scroll", toggleSideNav, {
    passive: true
  });

  window.addEventListener("resize", toggleSideNav);

  toggleSideNav();
});

/* FixTrack mouse spotlight */

document.querySelectorAll(".fixtrack-card").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    const rect = card.getBoundingClientRect();

    card.style.setProperty(
      "--mx",
      `${event.clientX - rect.left}px`
    );

    card.style.setProperty(
      "--my",
      `${event.clientY - rect.top}px`
    );
  });

  card.addEventListener("pointerleave", () => {
    card.style.setProperty("--mx", "50%");
    card.style.setProperty("--my", "50%");
  });
});

/* FULL PAGE SCROLL REVEAL */

document.addEventListener("DOMContentLoaded", () => {
  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    return;
  }

  const selectors = [
    ".section-heading",
    ".about-image-wrap",
    ".about-content",
    ".education-card",
    ".skills-intro",
    ".skill-card",
    ".projects-heading",
    ".showcase-card",
    ".exp-entry",
    ".contact-card",
    ".footer"
  ];

  const elements = document.querySelectorAll(
    selectors.join(", ")
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle(
          "is-visible",
          entry.isIntersecting
        );
      });
    },
    {
      threshold: 0.08,
      rootMargin: "0px 0px -25px 0px"
    }
  );

  elements.forEach((element) => {
    element.classList.add("reveal-on-scroll");
    observer.observe(element);
  });

  document.body.classList.add("js-ready");
});

