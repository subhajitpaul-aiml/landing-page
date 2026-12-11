document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky navbar scroll effect
  const navbar = document.querySelector(".frame-33");
  const updateNavbarShadow = () => {
    if (!navbar) return;
    navbar.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", updateNavbarShadow, { passive: true });
  updateNavbarShadow();

  // 2. Mobile navigation drawer
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-nav-drawer");

  const closeMobileMenu = () => {
    if (!mobileDrawer || !mobileToggle) return;
    mobileDrawer.classList.remove("open");
    mobileToggle.setAttribute("aria-expanded", "false");
  };

  mobileToggle?.addEventListener("click", () => {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.toggle("open");
    mobileToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileDrawer?.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("click", closeMobileMenu);
  });

  // 3. Active navigation highlight via IntersectionObserver & click
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  const sections = document.querySelectorAll("section[id], div[id='home']");

  const setActiveNav = (id) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active", target === `#${id}`);
    });
  };

  if ("IntersectionObserver" in window && sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  // 4. Consultation / Contact Modal
  const modal = document.getElementById("consultation-modal");
  const openModalTriggers = document.querySelectorAll("[data-open-modal='consultation']");
  const closeModalBtn = document.getElementById("modal-close-btn");

  const openModal = (e) => {
    if (e) e.preventDefault();
    if (!modal) return;
    closeMobileMenu();
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  openModalTriggers.forEach((el) => el.addEventListener("click", openModal));
  closeModalBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal?.classList.contains("open")) {
      closeModal();
    }
  });

  // 5. Modal form submission
  const modalForm = document.getElementById("modal-form");
  const modalFeedback = document.getElementById("modal-feedback");
  modalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!modalForm.checkValidity()) {
      modalForm.reportValidity();
      return;
    }
    modalFeedback?.classList.add("visible");
    modalForm.reset();
  });
});
