/* 
   ========================
   Global Logic 
   ========================
*/
(function () {
  const themeBtn = document.getElementById("theme-toggle");
  const body = document.body;
  const themeIcon = themeBtn ? themeBtn.querySelector("i") : null;

  // Theme Toggle
  if (themeBtn) {
    const currentTheme = localStorage.getItem("theme");
    if (currentTheme === "dark") {
      body.classList.add("dark-mode");
      themeIcon.classList.replace("fa-moon", "fa-sun");
    }

    themeBtn.addEventListener("click", () => {
      body.classList.toggle("dark-mode");
      if (body.classList.contains("dark-mode")) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("theme", "dark");
      } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "light");
      }
    });
  }

  // Mobile Menu
  const hamburger = document.querySelector(".hamburger");
  const mobileMenu = document.querySelector(".mobile-menu");
  const closeMenu = document.querySelector(".close-menu");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      mobileMenu.classList.add("active");
    });
  }
  if (closeMenu) {
    closeMenu.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  }
})();

/* 
   ========================
   Home Page Logic 
   ========================
*/
(function () {
  const typingText = document.querySelector(".typing-text");

  if (typingText) {
    const words = [
      "Data Analyst",
      "Data Specialist",
      "Web Developer",
      "UI/UX Designer",
    ];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      if (!typingText) return;

      const currentWord = words[wordIndex];

      if (isDeleting) {
        typingText.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingText.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
      }

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(type, 2000); // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(type, 500); // Pause before new word
      } else {
        setTimeout(type, isDeleting ? 100 : 200);
      }
    }
    document.addEventListener("DOMContentLoaded", type);
  }

  // Number Counter for Stats
  const stats = document.querySelectorAll(".stat-num");
  stats.forEach((stat) => {
    const target = +stat.getAttribute("data-target");
    const updateCount = () => {
      const count = +stat.innerText;
      const inc = target / 100; // Speed
      if (count < target) {
        stat.innerText = Math.ceil(count + inc);
        setTimeout(updateCount, 40);
      } else {
        stat.innerText = target;
      }
    };
    updateCount();
  });
})();

/* 
   ========================
   Projects Logic 
   ========================
*/
(function () {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const searchInput = document.getElementById("project-search");

  // Filtering
  if (filterBtns.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        // Remove active class
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.getAttribute("data-filter");
        filterProjects(filter, searchInput ? searchInput.value : "");
      });
    });
  }

  // Searching
  if (searchInput) {
    searchInput.addEventListener("keyup", (e) => {
      const activeFilter = document
        .querySelector(".filter-btn.active")
        .getAttribute("data-filter");
      filterProjects(activeFilter, e.target.value);
    });
  }

  function filterProjects(category, searchText) {
    const term = searchText.toLowerCase();

    projectCards.forEach((card) => {
      const cardCategory = card.getAttribute("data-category");
      const title = card.querySelector("h3").innerText.toLowerCase();
      const desc = card.querySelector("p").innerText.toLowerCase();

      const matchesCategory = category === "all" || cardCategory === category;
      const matchesSearch = title.includes(term) || desc.includes(term);

      if (matchesCategory && matchesSearch) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }
})();

/* 
   ========================
   Scroll Animation Logic 
   ========================
*/
(function() {
    const scrollElements = document.querySelectorAll(".scroll-fade-in");
    
    const elementInView = (el, dividend = 1) => {
      const elementTop = el.getBoundingClientRect().top;
      return (
        elementTop <=
        (window.innerHeight || document.documentElement.clientHeight) / dividend
      );
    };
    
    const displayScrollElement = (element) => {
      element.classList.add("visible");
    };
    
    const handleScrollAnimation = () => {
      scrollElements.forEach((el) => {
        if (elementInView(el, 1.25)) {
          displayScrollElement(el);
        }
      });
    };
    
    window.addEventListener("scroll", () => { 
      handleScrollAnimation();
    });
    
    // Trigger on load
    handleScrollAnimation();
})();
