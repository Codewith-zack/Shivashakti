/* ===============================
   SMOOTH SCROLL FOR ANCHOR LINKS
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

/* ===============================
   ACTIVE NAV LINK ON SCROLL
================================ */
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

/* ===============================
   SIMPLE FADE-IN ON SCROLL (HOME PAGE ONLY)
================================ */
if (document.body.classList.contains('home')) {
  const fadeElements = document.querySelectorAll(
    ".service-card, .service-box, .why-choose li"
  );

  const fadeInOnScroll = () => {
    fadeElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }
    });
  };

  // Initial state
  fadeElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.6s ease";
  });

  window.addEventListener("scroll", fadeInOnScroll);
  window.addEventListener("load", fadeInOnScroll);
}

/* ===============================
   CONTACT FORM (NO BACKEND)
================================ */
const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", e => {
    e.preventDefault();
    alert(
      "Thank you for reaching out 🌸\nPlease contact via WhatsApp for faster consultation."
    );
    form.reset();
  });
}

/* ===============================
   CONSULTATION FORM WHATSAPP INTEGRATION
================================ */
const consultationForm = document.getElementById("consultationForm");

if (consultationForm) {
  consultationForm.addEventListener("submit", e => {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const service = document.getElementById("service").value;
    const concern = document.getElementById("concern").value;
    const mode = document.getElementById("mode").value;
    const timeSlot = document.getElementById("timeSlot").value;
    const message = document.getElementById("message").value.trim();

    // Validate required fields
    if (!name || !email || !service || !concern || !mode || !timeSlot) {
      alert("Please fill in all required fields.");
      return;
    }

    // Generate WhatsApp message
    const whatsappMessage = encodeURIComponent(
      `🌸 *New Consultation Booking* 🌸\n\n` +
      `*Name:* ${name}\n` +
      `*Email:* ${email}\n` +
      `*Service:* ${service}\n` +
      `*Concern:* ${concern}\n` +
      `*Mode:* ${mode}\n` +
      `*Preferred Time:* ${timeSlot}\n` +
      `${message ? `*Additional Details:* ${message}\n` : ""}\n` +
      `Thank you for booking with Shivashakati! ✨`
    );

    // WhatsApp URL (replace with actual number)
    const whatsappURL = `https://wa.me/917354646045?text=${whatsappMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");

    // Reset form
    consultationForm.reset();

    // Optional: Show success message
    alert("Redirecting to WhatsApp... 🌸");
  });
}

/* ===============================
   WHATSAPP CTA TRACK (OPTIONAL)
================================ */
const whatsappBtn = document.querySelector(".whatsapp-float");

if (whatsappBtn) {
  whatsappBtn.addEventListener("click", () => {
    console.log("WhatsApp consultation button clicked");
  });
}
/* ===============================
   SCROLL REVEAL ANIMATION
================================ */
const revealElements = document.querySelectorAll(
  "section, .service-card, .service-box"
);

const revealOnScroll = () => {
  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) {
      el.classList.add("reveal");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
