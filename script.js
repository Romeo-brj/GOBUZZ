// Ajout d'une légère animation du header au scroll
const header = document.querySelector(".main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Sur mobile, clic sur chaque panel pour faire défiler vers la section correspondante
const trapPanel = document.getElementById("trap");
const techPanel = document.getElementById("tech");

trapPanel?.addEventListener("click", () => {
  document.getElementById("prog")?.scrollIntoView({ behavior: "smooth" });
});

techPanel?.addEventListener("click", () => {
  document.getElementById("billetterie")?.scrollIntoView({ behavior: "smooth" });
});

document.addEventListener("DOMContentLoaded", () => {
  const stack = document.querySelector(".tickets-stack");

  // --- Scroll fluide pour tous les liens d'ancre internes (#section) ---
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      targetEl.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (!stack) return;

  /**
   * Toggle la classe .is-open pour activer l'animation sur mobile
   * (le CSS gère déjà le hover sur desktop)
   */
  const toggleOpen = () => {
    stack.classList.toggle("is-open");
  };

  // Détection du support du hover (desktop vs mobile)
  const hasHoverSupport = window.matchMedia("(hover: hover)").matches;

  // Sur mobile (pas de hover), on utilise le tap/click pour toggle
  if (!hasHoverSupport) {
    stack.addEventListener("click", toggleOpen);
    stack.addEventListener("touchend", (e) => {
      e.preventDefault(); // Empêche le double-tap sur mobile
      toggleOpen();
    });
  }

  // Animation d'apparition au chargement de la page (optionnel)
  const initAnimation = () => {
    stack.style.opacity = "0";
    stack.style.transform = "scale(0.95)";
    
    requestAnimationFrame(() => {
      stack.style.transition = "opacity 0.8s ease, transform 0.8s ease";
      stack.style.opacity = "1";
      stack.style.transform = "scale(1)";
    });
  };

  // Lance l'animation d'apparition
  initAnimation();
});

// Récupère tous les éléments de FAQ
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const questionBtn = item.querySelector('.faq-question');

  questionBtn.addEventListener('click', () => {
    // Si tu veux qu'une seule question soit ouverte à la fois :
    faqItems.forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove('active');
      }
    });

    // Ouvrir / fermer la question cliquée
    item.classList.toggle('active');
  });
});

