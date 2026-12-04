"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const backToTop = document.querySelector(".back-to-top");

menuToggle?.addEventListener("click", () => {
  const open = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!open));
  menuToggle.setAttribute("aria-label", open ? "Open navigation menu" : "Close navigation menu");
  menuToggle.classList.toggle("active", !open);
  navMenu.classList.toggle("open", !open);
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle?.classList.remove("active");
    navMenu?.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const updateActiveNavigation = () => {
  const offset = window.scrollY + 140;
  let currentId = "home";
  sections.forEach((section) => {
    if (section.offsetTop <= offset) currentId = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
  });
};

window.addEventListener("scroll", () => {
  updateActiveNavigation();
  backToTop?.classList.toggle("visible", window.scrollY > 500);
}, { passive: true });

backToTop?.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const revealObserver = "IntersectionObserver" in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll(".reveal").forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add("visible");
});

const appointmentModal = document.getElementById("appointment-modal");
const contentModal = document.getElementById("content-modal");

function openModal(modal) {
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  const closeButton = modal.querySelector(".modal-close");
  closeButton?.focus();
}

function closeModal(modal) {
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  if (!document.querySelector(".modal.open") && !document.querySelector(".lightbox.open")) {
    document.body.classList.remove("modal-open");
  }
}

document.querySelectorAll("[data-open-appointment]").forEach((button) => {
  button.addEventListener("click", () => openModal(appointmentModal));
});

document.getElementById("go-to-appointment")?.addEventListener("click", () => {
  closeModal(appointmentModal);
  document.getElementById("appointment")?.scrollIntoView({ behavior: "smooth" });
});

document.querySelectorAll("[data-close-modal]").forEach((element) => {
  element.addEventListener("click", () => closeModal(element.closest(".modal")));
});

const serviceDetails = {
  consultation: {
    title: "General Consultation",
    text: "<p>A general consultation provides a basic veterinary assessment of a pet's health concerns, behavior, appetite, or general condition.</p><ul><li>Physical health assessment</li><li>Discussion of symptoms and history</li><li>Recommended next steps</li></ul><p>Availability and scope depend on the clinic's facilities and professional assessment.</p>"
  },
  vaccination: {
    title: "Vaccination",
    text: "<p>Vaccination services help support preventive care according to the applicable schedule and veterinary assessment.</p><ul><li>Pet health and vaccine history review</li><li>Species-appropriate vaccine discussion</li><li>Post-vaccination guidance</li></ul><p>Ask the clinic which vaccines are available and appropriate for your pet.</p>"
  },
  deworming: {
    title: "Deworming",
    text: "<p>Deworming guidance may address internal parasite prevention and treatment based on age, health status, and veterinary assessment.</p><p>Only use parasite-control products under professional advice and never give medication without confirming the correct product and dose.</p>"
  },
  grooming: {
    title: "Pet Grooming",
    text: "<p>Basic pet hygiene and grooming services may include coat brushing or cleaning, subject to availability and pet suitability.</p><p>Grooming appointments should not replace veterinary care when skin, ear, paw, or coat problems are present.</p>"
  },
  dental: {
    title: "Dental Care",
    text: "<p>Dental services may include an oral health assessment and care recommendations based on the clinic's capabilities.</p><p>Professional assessment is needed before procedures such as cleaning or tooth treatment.</p>"
  },
  laboratory: {
    title: "Laboratory Examination",
    text: "<p>Where available, laboratory examinations may help the veterinary team assess blood values, samples, or possible infections.</p><p>Test availability and interpretation vary by clinic capability. Laboratory findings should be discussed with a veterinary professional.</p>"
  },
  surgery: {
    title: "Surgical Services",
    text: "<p>Surgical consultations and procedures are available only according to the clinic's facilities, resources, and professional assessment.</p><p>Pre-surgical evaluation, risks, recovery instructions, and costs must be discussed directly with the clinic.</p>"
  },
  emergency: {
    title: "Emergency Veterinary Assistance",
    text: "<p>For possible emergencies, contact the clinic immediately and describe the pet's symptoms, injury, and location.</p><p>Emergency availability may be limited. If urgent care cannot be provided, follow the clinic's referral guidance or seek the nearest appropriate emergency veterinary facility.</p>"
  }
};

function showContentModal(title, html) {
  const titleElement = document.getElementById("content-modal-title");
  const textElement = document.getElementById("content-modal-text");
  if (titleElement) titleElement.textContent = title;
  if (textElement) textElement.innerHTML = html;
  openModal(contentModal);
}

document.querySelectorAll("[data-service-details]").forEach((button) => {
  button.addEventListener("click", () => {
    const service = serviceDetails[button.dataset.serviceDetails];
    if (service) showContentModal(service.title, service.text);
  });
});

document.querySelectorAll("[data-vet-profile]").forEach((button) => {
  button.addEventListener("click", () => {
    showContentModal(button.dataset.vetProfile, "<p><strong>Sample veterinary profile.</strong></p><p>This profile contains no verified identity, license, qualifications, or specialization credentials. Replace this placeholder with confirmed clinic information before publication.</p>");
  });
});

const articles = {
  dog: {
    title: "Building healthy routines for your dog",
    text: "<p>Support adult and growing dogs with balanced, species-appropriate food measured according to weight and veterinary advice. Keep clean water available.</p><ul><li>Provide suitable exercise and mental activity.</li><li>Maintain regular coat, paw, ear, and dental hygiene.</li><li>Follow an appropriate vaccination and parasite-prevention schedule.</li><li>Arrange preventive veterinary visits.</li></ul><p>Seek veterinary guidance for appetite changes, persistent coughing, injury, vomiting, unusual tiredness, or other concerns.</p>"
  },
  cat: {
    title: "Simple ways to keep cats comfortable",
    text: "<p>Provide complete, appropriate nutrition and fresh water in suitable locations. Many cats also benefit from multiple water sources.</p><ul><li>Keep litter boxes clean and easy to access.</li><li>Keep indoor cats safe from hazards and support appropriate play.</li><li>Follow vaccination and parasite-prevention advice.</li><li>Schedule regular checkups, especially as cats age.</li></ul><p>Changes in urination, breathing, appetite, or behavior should be discussed with a veterinary professional.</p>"
  },
  general: {
    title: "Recognizing when a pet needs help",
    text: "<p>General warning signs can include difficulty breathing, inability to eat or drink, repeated vomiting, collapse, prolonged bleeding, severe pain, sudden weakness, or major behavior changes.</p><ul><li>Contact a veterinary clinic promptly for concerns.</li><li>Use first aid only where safe and appropriate.</li><li>Prepare a pet medical history and current medication list.</li><li>Prevent overfeeding and keep harmful substances away from pets.</li></ul><p>This guide is educational and cannot diagnose or replace veterinary assessment.</p>"
  }
};

document.querySelectorAll("[data-article]").forEach((button) => {
  button.addEventListener("click", () => {
    const article = articles[button.dataset.article];
    if (article) showContentModal(article.title, article.text);
  });
});

document.querySelectorAll(".faq-question").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.closest(".faq-item");
    const open = item.classList.toggle("open");
    button.setAttribute("aria-expanded", String(open));
  });
});

const galleryItems = [...document.querySelectorAll(".gallery-item")];
const lightbox = document.getElementById("gallery-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
let galleryIndex = 0;

function showGalleryImage(index) {
  galleryIndex = (index + galleryItems.length) % galleryItems.length;
  const image = galleryItems[galleryIndex].querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.alt;
}

function openLightbox(index) {
  showGalleryImage(index);
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  lightbox.querySelector(".lightbox-close").focus();
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

galleryItems.forEach((item, index) => item.addEventListener("click", () => openLightbox(index)));
document.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
document.querySelector(".lightbox-prev")?.addEventListener("click", () => showGalleryImage(galleryIndex - 1));
document.querySelector(".lightbox-next")?.addEventListener("click", () => showGalleryImage(galleryIndex + 1));

function setFieldError(field, message) {
  const wrapper = field.closest(".field");
  wrapper?.classList.toggle("invalid", Boolean(message));
  let error = wrapper?.querySelector(".field-error");
  if (message && wrapper) {
    if (!error) {
      error = document.createElement("small");
      error.className = "field-error";
      wrapper.appendChild(error);
    }
    error.textContent = message;
  } else if (error) {
    error.remove();
  }
}

function validateField(field) {
  const value = field.value.trim();
  let message = "";
  if (field.required && !value) message = "This field is required.";
  else if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) message = "Enter a valid email address.";
  else if (field.name === "ownerPhone" && value) {
    const digits = value.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) message = "Enter a valid contact number.";
  }
  setFieldError(field, message);
  return !message;
}

const appointmentForm = document.getElementById("appointment-form");
const preferredDate = document.getElementById("preferred-date");
if (preferredDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
  preferredDate.min = localToday;
  preferredDate.addEventListener("change", () => {
    if (preferredDate.value && preferredDate.value < preferredDate.min) {
      setFieldError(preferredDate, "Choose today or a future date.");
    } else {
      setFieldError(preferredDate, "");
    }
  });
}

appointmentForm?.querySelectorAll("input, select, textarea").forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.closest(".field")?.classList.contains("invalid")) validateField(field);
  });
});

appointmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...appointmentForm.querySelectorAll("input, select, textarea")];
  const valid = fields.every((field) => validateField(field));
  let dateValid = true;
  if (preferredDate?.value && preferredDate.value < preferredDate.min) {
    setFieldError(preferredDate, "Choose today or a future date.");
    dateValid = false;
  }
  const status = document.getElementById("appointment-status");
  if (!valid || !dateValid) {
    status.className = "form-status";
    status.textContent = "Please correct the highlighted fields.";
    appointmentForm.querySelector(".invalid input, .invalid select, .invalid textarea")?.focus();
    return;
  }
  status.className = "form-status success";
  status.textContent = "Thank you. Your appointment request is ready. REBADULLA must confirm availability before this is an approved visit.";
  appointmentForm.reset();
  fields.forEach((field) => setFieldError(field, ""));
});

const contactForm = document.getElementById("contact-form");
contactForm?.querySelectorAll("input, textarea").forEach((field) => {
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.closest(".field")?.classList.contains("invalid")) validateField(field);
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const fields = [...contactForm.querySelectorAll("input, textarea")];
  const valid = fields.every((field) => validateField(field));
  const status = document.getElementById("contact-status");
  if (!valid) {
    status.className = "form-status";
    status.textContent = "Please complete all required fields correctly.";
    contactForm.querySelector(".invalid input, .invalid textarea")?.focus();
    return;
  }
  status.className = "form-status success";
  status.textContent = "Thank you for your message. This demonstration does not send email until a backend or email service is connected.";
  contactForm.reset();
  fields.forEach((field) => setFieldError(field, ""));
});

document.querySelectorAll("[data-policy]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const title = link.dataset.policy;
    showContentModal(title, "<p><strong>Editable placeholder.</strong></p><p>Add approved clinic policy text before publishing this section.</p>");
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    document.querySelectorAll(".modal.open").forEach(closeModal);
    if (lightbox.classList.contains("open")) closeLightbox();
  }
  if (lightbox.classList.contains("open") && event.key === "ArrowLeft") showGalleryImage(galleryIndex - 1);
  if (lightbox.classList.contains("open") && event.key === "ArrowRight") showGalleryImage(galleryIndex + 1);
});

document.getElementById("current-year").textContent = new Date().getFullYear();
