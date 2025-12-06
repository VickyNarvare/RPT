// Mobile Menu Toggle
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
    navMenu.classList.remove("active");
    hamburger.classList.remove("active");
  }
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

function activateNavLink() {
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${sectionId}`) {
          link.classList.add("active");
        }
      });
    }
  });
}

window.addEventListener("scroll", activateNavLink);

// Scroll to Top Button
const scrollTopBtn = document.getElementById("scrollTop");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 300) {
    scrollTopBtn.classList.add("visible");
  } else {
    scrollTopBtn.classList.remove("visible");
  }
});

scrollTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

// Circular Progress Bar Animation for New Skills Section
const skillCardsNew = document.querySelectorAll(".skill-card-new");

const circularSkillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate");
        const circle = entry.target.querySelector(".skill-circle");
        const percentage = circle.getAttribute("data-percentage");

        // Set CSS variable for the animation
        circle.style.setProperty("--percentage", percentage);

        // Animate percentage number
        const percentageElement = entry.target.querySelector(
          ".skill-percentage-new",
        );
        let currentPercentage = 0;
        const targetPercentage = parseInt(percentage);
        const duration = 2000; // 2 seconds
        const increment = targetPercentage / (duration / 16); // 60fps

        const animatePercentage = () => {
          currentPercentage += increment;
          if (currentPercentage < targetPercentage) {
            percentageElement.textContent = Math.floor(currentPercentage) + "%";
            requestAnimationFrame(animatePercentage);
          } else {
            percentageElement.textContent = targetPercentage + "%";
          }
        };

        animatePercentage();
      }
    });
  },
  { threshold: 0.3 },
);

skillCardsNew.forEach((card) => {
  circularSkillObserver.observe(card);
});

// Contact Form Handling
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      subject: document.getElementById("subject").value,
      message: document.getElementById("message").value,
    };

    // Validate form
    if (!validateForm(formData)) {
      showMessage("Please fill in all fields correctly.", "error");
      return;
    }

    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const btnText = submitBtn.querySelector(".btn-text");
    const btnLoading = submitBtn.querySelector(".btn-loading");

    btnText.style.display = "none";
    btnLoading.style.display = "block";
    submitBtn.disabled = true;

    // Simulate form submission (replace with actual API call)
    try {
      await simulateFormSubmission(formData);
      showMessage(
        "Thank you! Your message has been sent successfully.",
        "success",
      );
      contactForm.reset();
    } catch (error) {
      showMessage("Oops! Something went wrong. Please try again.", "error");
    } finally {
      btnText.style.display = "block";
      btnLoading.style.display = "none";
      submitBtn.disabled = false;
    }
  });
}

function validateForm(data) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!data.name || data.name.trim().length < 2) {
    return false;
  }

  if (!emailRegex.test(data.email)) {
    return false;
  }

  if (!data.subject || data.subject.trim().length < 3) {
    return false;
  }

  if (!data.message || data.message.trim().length < 10) {
    return false;
  }

  return true;
}

function showMessage(message, type) {
  formMessage.textContent = message;
  formMessage.className = `form-message ${type}`;
  formMessage.style.display = "block";

  setTimeout(() => {
    formMessage.style.display = "none";
  }, 5000);
}

function simulateFormSubmission(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate successful submission (90% success rate)
      if (Math.random() > 0.1) {
        console.log("Form submitted:", data);
        resolve();
      } else {
        reject(new Error("Submission failed"));
      }
    }, 2000);
  });
}
// Typing Animation Effect
const typingText = document.querySelector(".typing-text");

if (typingText) {
  const words = [
    "Frontend Developer",
    "HTML5 Developer",
    "Creative Designer",
    "JavaScript Developer "
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 150;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      typingText.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingText.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 150;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at end of word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing animation
  type();
}

// Copy to Clipboard Function
function copyToClipboard(text) {
  navigator.clipboard.writeText(text).then(
    function () {
      // Success - show feedback
      const copyBtn = event.target.closest(".copy-btn");
      const originalText = copyBtn.innerHTML;
      copyBtn.innerHTML = '<i class="bx bx-check"></i> Copied!';
      copyBtn.style.background = "var(--success-color)";
      copyBtn.style.color = "white";
      copyBtn.style.borderColor = "var(--success-color)";

      setTimeout(() => {
        copyBtn.innerHTML = originalText;
        copyBtn.style.background = "transparent";
        copyBtn.style.color = "var(--primary-color)";
        copyBtn.style.borderColor = "var(--primary-color)";
      }, 2000);
    },
    function (err) {
      console.error("Could not copy text: ", err);
      alert("Failed to copy to clipboard");
    },
  );
}

// Handle window resize
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Close mobile menu on resize
    if (window.innerWidth > 968) {
      navMenu.classList.remove("active");
      hamburger.classList.remove("active");
    }
  }, 250);
});

// Prevent default behavior for download link if file doesn't exist
document.querySelectorAll("a[download]").forEach((link) => {
  link.addEventListener("click", (e) => {
    const href = link.getAttribute("href");
    if (!href || href === "#" || href.includes("resume.pdf")) {
      e.preventDefault();
      alert(
        "Resume download will be available soon! Please contact me directly.",
      );
    }
  });
});

const revealElements = document.querySelectorAll(".skill-card, .project-card");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 50);
      }
    });
  },
  { threshold: 0.1 },
);

revealElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(20px)";
  element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  revealObserver.observe(element);
});

// Staggered animation for project cards
const projectCardsAnim = document.querySelectorAll(".project-card");
projectCardsAnim.forEach((card, index) => {
  card.style.animationDelay = `${index * 0.1}s`;
});



