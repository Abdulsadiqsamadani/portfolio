document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.querySelector(".hamburger");
  const closeBtn = document.querySelector(".close-btn");
  const nav = document.querySelector(".mobile_navbar_li");
  const navLinks = document.querySelectorAll(".mobile_navbar_li a");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      nav.classList.add("active");
    });
  }

  if (closeBtn && nav) {
    closeBtn.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });

  const observerOptions = {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px",
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".reveal").forEach((el, index) => {
    if (el.classList.contains("about-card")) {
      el.style.transitionDelay = `${index * 100}ms`;
    }
    revealObserver.observe(el);
  });

  const roleElement = document.getElementById("dynamic-role");
  const roles = [
    "Software Engineer",
    "Web Application Architect",
    "JavaScript & React Specialist",
    "Scalable Systems Builder",
  ];
  let roleIndex = 0;

  function showRoleWords(text) {
    if (!roleElement) return;
    roleElement.innerHTML = text
      .split(" ")
      .map(
        (word, idx) =>
          `<span class="word-pop" style="animation-delay: ${idx * 140}ms;">${word}</span>`
      )
      .join(" ");
  }

  if (roleElement) {
    showRoleWords(roles[0]);
    setInterval(() => {
      roleIndex = (roleIndex + 1) % roles.length;
      showRoleWords(roles[roleIndex]);
    }, 3200);
  }


  const projectsData = [
    {
      id: 1,
      name: "UDUS TECH-SUMMIT",
      description:
        "A clean, responsive event landing page built for the UDUS Tech Summit 2026 to showcase, organize, and streamline the summit's core tech activities. Designed to reduce information overload and eliminate scheduling clutter for attendees, the platform structures dense event information into a high-efficiency user interface. It features a minimalist main program timeline highlighting key tracks—including hands-on workshops, engineering lectures, and tech forums—ensuring a seamless, friction-free navigation experience for virtual and in-person participants at the UDUS Innovation Hub.",
      featuredImage: "assets/capstone-project1.png",
      technologies: ["Version Control", "CSS", "JavaScript", "HTML"],
      liveLink: "https://github.io",
      sourceLink:
        "https://github.com",
    },
    {
      id: 2,
      name: "Personal Library Management Platform",
      description:
        "A clean, responsive Single Page Application engineered with ES6+ JavaScript classes to streamline personal book collection management. Features dynamic add/remove functionality, zero-reload view toggling, and client-side data persistence via localStorage.",
      featuredImage: "assets/awesome_books.png",
      technologies: ["CSS", "JavaScript", "HTML", "Version Control"],
      liveLink: "https://github.io",
      sourceLink: "https://github.com",
    },
    {
      id: 3,
      name: "Multi-Post Stories Gain + Glory",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      featuredImage: "#",
      technologies: ["Ruby on Rails", "CSS", "JavaScript", "HTML"],
      liveLink: "#",
      sourceLink: "#",
    },
    {
      id: 4,
      name: "Multi-Post Stories Gain + Glory",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      featuredImage: "#",
      technologies: ["CSS", "JavaScript", "HTML"],
      liveLink: "#",
      sourceLink: "#",
    },
    {
      id: 5,
      name: "Multi-Post Stories Gain + Glory",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      featuredImage: "#",
      technologies: ["CSS", "JavaScript", "HTML"],
      liveLink: "#",
      sourceLink: "#",
    },
    {
      id: 6,
      name: "Multi-Post Stories Gain + Glory",
      description:
        "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      featuredImage: "#",
      technologies: ["CSS", "JavaScript", "HTML"],
      liveLink: "#",
      sourceLink: "#",
    },
  ];
  const projectsGrid = document.getElementById("projects-grid");

  function renderProjects() {
    if (!projectsGrid) return;

    projectsGrid.innerHTML = "";

    projectsData.forEach((project, index) => {
      const techList = project.technologies
        .map((tech) => `<li>${tech}</li>`)
        .join("");

      const html = `
        <div class="project reveal" style="transition-delay: ${(index % 3) * 100}ms;">
          <div class="placeholder" style="background-image: url('${project.featuredImage}'); background-size: cover; background-position: center;"></div>
          <div class="project-container">
            <h3>${project.name}</h3>
            <ul class="tags">${techList}</ul>
            <button class="btn see-project-trigger" data-id="${project.id}">
              See project
            </button>
          </div>
        </div>
      `;
      projectsGrid.insertAdjacentHTML("beforeend", html);
    });

    projectsGrid.querySelectorAll(".reveal").forEach((card) => {
      revealObserver.observe(card);
    });
  }

  renderProjects();

  const modal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalImage = document.getElementById("modal-image");
  const modalDesc = document.getElementById("modal-description");
  const modalTags = document.getElementById("modal-tags");
  const modalLive = document.getElementById("modal-live");
  const modalSource = document.getElementById("modal-source");

  function openModal(id) {
    const project = projectsData.find((p) => p.id === Number(id));
    if (!project || !modal) return;

    modalTitle.textContent = project.name;
    modalImage.src = project.featuredImage || "";
    modalDesc.textContent = project.description;
    modalLive.href = project.liveLink;
    modalSource.href = project.sourceLink;

    modalTags.innerHTML = project.technologies
      .map((t) => `<li>${t}</li>`)
      .join("");

    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModalFunc() {
    if (modal) {
      modal.classList.add("hidden");
      document.body.style.overflow = "auto";
    }
  }

  if (projectsGrid) {
    projectsGrid.addEventListener("click", (e) => {
      if (e.target.classList.contains("see-project-trigger")) {
        openModal(e.target.dataset.id);
      }
    });
  }

  if (modalClose) {
    modalClose.addEventListener("click", closeModalFunc);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModalFunc();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.classList.contains("hidden")) {
      closeModalFunc();
    }
  });

  const contactForm = document.querySelector(".contact-form");
  const emailInput = document.getElementById("contact-email");
  const emailError = document.getElementById("email-error");

  if (contactForm && emailInput && emailError) {
    contactForm.addEventListener("submit", (e) => {
      const emailValue = emailInput.value;

      if (emailValue !== emailValue.toLowerCase()) {
        e.preventDefault();
        emailError.textContent =
          "Error: Please submit your email in all lowercase letters.";
      } else {
        emailError.textContent = "";
      }
    });
  }

  const nameInput = document.getElementById("name");
  const msgInput = document.getElementById("msg");

  if (contactForm && nameInput && emailInput && msgInput) {
    const STORAGE_KEY = "portfolio_contact_form_data";

    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
      const parsedData = JSON.parse(savedData);
      nameInput.value = parsedData.name || "";
      emailInput.value = parsedData.email || "";
      msgInput.value = parsedData.message || "";
    }

    contactForm.addEventListener("input", () => {
      const formData = {
        name: nameInput.value,
        email: emailInput.value,
        message: msgInput.value,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
    });

    contactForm.addEventListener("submit", () => {
      if (emailInput.value === emailInput.value.toLowerCase()) {
        localStorage.removeItem(STORAGE_KEY);
      }
    });
  }

  document.querySelectorAll(".ai-stream-text").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map((w) => `<span class="stream-word">${w}</span>`)
      .join(" ");

    const streamObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const spans = entry.target.querySelectorAll(".stream-word");
            spans.forEach((span, i) => {
              setTimeout(() => span.classList.add("visible"), i * 32);
            });
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    streamObserver.observe(el);
  });

  const promptChips = document.querySelectorAll(".prompt-chip");
  const messageBox = document.getElementById("msg");
  let typingTimer = null;

  promptChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      if (!messageBox) return;

      promptChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");

      const textToType = chip.dataset.prompt || "";
      clearInterval(typingTimer);
      messageBox.value = "";
      messageBox.focus();

      let charIndex = 0;
      typingTimer = setInterval(() => {
        if (charIndex < textToType.length) {
          messageBox.value += textToType.charAt(charIndex);
          charIndex += 1;
        } else {
          clearInterval(typingTimer);
          messageBox.dispatchEvent(new Event("input", { bubbles: true }));
        }
      }, 16);
    });
  });

});
