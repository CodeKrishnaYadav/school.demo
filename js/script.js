(() => {
  "use strict";

  // Replace this with the school's official WhatsApp number, including country code.
  // Example format for India: 919876543210 (digits only).
  const SCHOOL_WHATSAPP_NUMBER = "+917033976249";
  const DEFAULT_MESSAGE = "Hello ABC Public School, I would like to know more about admission for my child. Please share the details.";

  const header = document.querySelector(".site-header");
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  const backToTop = document.getElementById("backToTop");

  function whatsappUrl(message = DEFAULT_MESSAGE) {
    if (!SCHOOL_WHATSAPP_NUMBER) return null;
    return `https://wa.me/${SCHOOL_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }

  function updateWhatsAppLinks() {
    document.querySelectorAll("[data-whatsapp]").forEach(link => {
      const url = whatsappUrl();
      if (url) {
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.removeAttribute("aria-disabled");
      } else {
        link.href = "#contact";
        link.title = "The school's official WhatsApp number has not been configured yet.";
        link.addEventListener("click", event => {
          event.preventDefault();
          alert("Please add the school's official WhatsApp number in js/script.js before using this feature.");
        }, { once: true });
      }
    });
  }

  function updateDirectionsLink() {
    const address = "Jayantipur Dath Chauk, Darbhanga, Bihar, India";
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
    document.querySelectorAll("[data-directions]").forEach(link => link.href = url);
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  const sections = [...document.querySelectorAll("main section[id]")];
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("visible", y > 550);
    let current = "home";
    sections.forEach(section => {
      if (y >= section.offsetTop - 150) current = section.id;
    });
    nav.querySelectorAll('a[href^="#"]').forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.getElementById("currentYear").textContent = new Date().getFullYear();

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

  // Accessible gallery lightbox with keyboard navigation.
  const galleryItems = [...document.querySelectorAll(".gallery-item")];
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  let activeImageIndex = 0;
  let lastFocusedElement = null;

  function showImage(index) {
    activeImageIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[activeImageIndex];
    const img = item.querySelector("img");
    lightboxImage.src = item.dataset.full;
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = item.querySelector("span").textContent.replace(" ↗", "");
  }
  function openLightbox(index) {
    lastFocusedElement = document.activeElement;
    showImage(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightboxClose").focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedElement) lastFocusedElement.focus();
  }
  galleryItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(index)));
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => showImage(activeImageIndex - 1));
  document.getElementById("lightboxNext").addEventListener("click", () => showImage(activeImageIndex + 1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => {
    if (lightbox.hidden) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showImage(activeImageIndex - 1);
    if (event.key === "ArrowRight") showImage(activeImageIndex + 1);
  });

  // The form intentionally opens WhatsApp instead of pretending to store an enquiry.
  const form = document.getElementById("enquiryForm");
  const formError = document.getElementById("formError");
  form.addEventListener("submit", event => {
    event.preventDefault();
    formError.textContent = "";
    const data = new FormData(form);
    const parentName = String(data.get("parentName") || "").trim();
    const studentName = String(data.get("studentName") || "").trim();
    const mobile = String(data.get("mobile") || "").replace(/\D/g, "");
    const email = String(data.get("email") || "").trim();
    const classApplying = String(data.get("classApplying") || "").trim();
    const message = String(data.get("message") || "").trim();

    if (!parentName || !studentName || !mobile || !classApplying) {
      formError.textContent = "Please complete all required fields.";
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      formError.textContent = "Please enter a valid 10-digit Indian mobile number.";
      return;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      formError.textContent = "Please enter a valid email address.";
      return;
    }

    const enquiryMessage = [
      "Hello ABC Public School, I would like to enquire about admission.",
      `Parent/Guardian: ${parentName}`,
      `Student: ${studentName}`,
      `Mobile: ${mobile}`,
      `Email: ${email || "Not provided"}`,
      `Class applying for: ${classApplying}`,
      `Message: ${message || "Please share admission details."}`
    ].join("\n");

    const url = whatsappUrl(enquiryMessage);
    if (!url) {
      formError.textContent = "The school's WhatsApp number has not been configured yet. Please contact the school directly.";
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
  });

  updateWhatsAppLinks();
  updateDirectionsLink();
})();