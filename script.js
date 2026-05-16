// Set current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

const contactForm = document.getElementById("contactForm");
const themeToggle = document.getElementById("themeToggle");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const shareBtn = document.getElementById("shareBtn");

// Mobile Hamburger Menu Toggle
hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// Theme Toggle Logic
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light") {
  document.body.classList.add("light-theme");
}

function updateThemeButtonText() {
  const isLight = document.body.classList.contains("light-theme");
  themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
}

themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  localStorage.setItem("theme", isLight ? "light" : "dark");
  updateThemeButtonText();
});
updateThemeButtonText();

// Contact Form Backend Integration
contactForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  const originalText = submitBtn.textContent;
  submitBtn.textContent = "Sending...";
  submitBtn.disabled = true;

  const formData = {
    name: contactForm.querySelector('input[type="text"]').value,
    email: contactForm.querySelector('input[type="email"]').value,
    message: contactForm.querySelector('textarea').value
  };

  try {
    const response = await fetch('http://localhost:3000/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (response.ok) {
      alert("Thanks! Your message has been sent successfully.");
      contactForm.reset();
    } else {
      alert("Oops! Something went wrong. Please try again.");
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Unable to connect to the server. Please make sure the backend is running.");
  } finally {
    submitBtn.textContent = originalText;
    submitBtn.disabled = false;
  }
});

// Share Profile Feature
if (shareBtn) {
  shareBtn.addEventListener("click", async () => {
    const shareData = {
      title: 'Randhir Kumar - Portfolio',
      text: 'Check out the portfolio of Randhir Kumar, Software Engineer!',
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        console.log('Shared successfully');
      } else {
        // Fallback for desktop browsers without Web Share API support
        await navigator.clipboard.writeText(window.location.href);
        alert('Portfolio link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  });
}

// Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target); // Only animate once
    }
  });
}, observerOptions);

// Add animation classes to all sections and observe them
document.querySelectorAll('section').forEach((section) => {
  section.classList.add('hidden');
  observer.observe(section);
});
