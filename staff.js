// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initBackground();
  initMobileMenu();
  initCopyButtons();
  initSocialIcons();
  initNavigation();
  initToastSystem();
  initSmoothAnimations();
  initFavicon();
  initIntersectionObserver();
  initStaffHoverEffects();
  initServerStatus();
});

// Background Initialization
function initBackground() {
  // Generate stars
  function generateStars() {
    const starsContainer = document.getElementById("stars");
    if (!starsContainer) return;

    // Clear existing stars
    starsContainer.innerHTML = "";

    // Create optimized number of stars
    const starCount = Math.min(150, Math.floor(window.innerWidth / 10));

    for (let i = 0; i < starCount; i++) {
      const star = document.createElement("div");
      star.className = "star";

      // Random position and size
      const size = Math.random() * 3 + 1;
      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.opacity = Math.random() * 0.7 + 0.3;
      star.style.animationDelay = `${Math.random() * 3}s`;
      star.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
      star.style.animation = `starTwinkle ${
        Math.random() * 2 + 1.5
      }s infinite alternate`;

      starsContainer.appendChild(star);
    }
  }

  // Generate landscape blocks
  function generateLandscape() {
    const landscape = document.getElementById("landscape");
    if (!landscape) return;

    // Clear existing landscape
    landscape.innerHTML = "";

    // Calculate number of blocks needed
    const screenWidth = window.innerWidth;
    const blockSize = 64;
    const blocksPerRow = Math.ceil(screenWidth / blockSize) + 2;

    // Create grass layer
    const grassLayer = document.createElement("div");
    grassLayer.className = "grass-layer";

    for (let i = 0; i < blocksPerRow; i++) {
      const grassBlock = document.createElement("div");
      grassBlock.className = "grass-block";
      grassBlock.style.animationDelay = `${i * 0.1}s`;
      grassLayer.appendChild(grassBlock);
    }
    landscape.appendChild(grassLayer);

    // Create dirt layer
    const dirtLayer = document.createElement("div");
    dirtLayer.className = "dirt-layer";

    for (let i = 0; i < blocksPerRow * 2; i++) {
      const dirtBlock = document.createElement("div");
      dirtBlock.className = "dirt-block";
      dirtBlock.style.animationDelay = `${i * 0.05}s`;
      dirtLayer.appendChild(dirtBlock);
    }
    landscape.appendChild(dirtLayer);
  }

  // Initialize background
  generateStars();
  generateLandscape();

  // Regenerate on window resize with debounce
  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      generateLandscape();
      generateStars(); // Regenerate stars for responsive adjustments
    }, 250);
  });

  // Add occasional shooting stars
  setInterval(createShootingStar, 15000);
}

// Create shooting star effect
function createShootingStar() {
  // Only create on larger screens
  if (window.innerWidth < 768) return;

  const shootingStar = document.createElement("div");
  shootingStar.className = "shooting-star";
  shootingStar.style.cssText = `
        position: fixed;
        width: 2px;
        height: 2px;
        background: linear-gradient(90deg, transparent, white, transparent);
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        top: ${Math.random() * 50}%;
        left: ${Math.random() * 100}%;
        opacity: 0;
    `;

  document.body.appendChild(shootingStar);

  // Animate shooting star
  const animation = shootingStar.animate(
    [
      {
        transform: "translateX(0) translateY(0)",
        opacity: 0,
      },
      {
        transform: `translateX(${Math.random() * 300 - 150}px) translateY(${
          Math.random() * 100 + 50
        }px)`,
        opacity: 0.8,
      },
      {
        transform: `translateX(${Math.random() * 600 - 300}px) translateY(${
          Math.random() * 200 + 100
        }px)`,
        opacity: 0,
      },
    ],
    {
      duration: 2000,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    }
  );

  animation.onfinish = () => shootingStar.remove();
}

// Initialize mobile menu
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.getElementById("mobileNavMenu");

  if (!mobileMenuBtn || !mobileMenu) return;

  // Toggle mobile menu
  const toggleMobileMenu = function () {
    mobileMenu.classList.toggle("active");
    mobileMenuBtn.innerHTML = mobileMenu.classList.contains("active")
      ? '<span class="menu-icon">✕</span>'
      : '<span class="menu-icon">☰</span>';
    mobileMenuBtn.setAttribute(
      "aria-expanded",
      mobileMenu.classList.contains("active")
    );
    mobileMenu.setAttribute(
      "aria-hidden",
      !mobileMenu.classList.contains("active")
    );
  };

  // Add click listener
  mobileMenuBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    toggleMobileMenu();
  });

  // Close menu when clicking outside
  document.addEventListener("click", function (event) {
    if (
      mobileMenu.classList.contains("active") &&
      !mobileMenu.contains(event.target) &&
      !mobileMenuBtn.contains(event.target)
    ) {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.innerHTML = '<span class="menu-icon">☰</span>';
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.innerHTML = '<span class="menu-icon">☰</span>';
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    }
  });

  // Close menu when clicking a link
  const mobileLinks = mobileMenu.querySelectorAll(".mobile-nav-link");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", function () {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.innerHTML = '<span class="menu-icon">☰</span>';
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });

  // Make function globally accessible
  window.toggleMobileMenu = toggleMobileMenu;
}

// Initialize copy buttons
function initCopyButtons() {
  // Discord copy buttons
  const discordButtons = document.querySelectorAll(
    ".contact-btn[data-discord]"
  );
  discordButtons.forEach((button) => {
    button.addEventListener("click", function (e) {
      e.preventDefault();
      const discordUsername = this.getAttribute("data-discord");
      if (discordUsername) {
        copyToClipboard(discordUsername, "Discord username");
      }
    });

    // Add tooltip
    button.title = "Click to copy Discord username";
  });

  // Email copy button
  const emailBtn = document.getElementById("emailCopyBtn");
  if (emailBtn) {
    emailBtn.addEventListener("click", function (e) {
      e.preventDefault();
      const email = "support@trungvansmp.com";
      copyToClipboard(email, "Email address");
    });

    emailBtn.title = "Click to copy support email";
  }
}

// Copy to clipboard function
function copyToClipboard(text, label = "text") {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast(`✅ Copied ${label}: ${text}`, "success");

      // Visual feedback for the button
      const activeButton = document.activeElement;
      if (activeButton.classList.contains("contact-btn")) {
        const originalText = activeButton.textContent;
        const originalBg = activeButton.style.background;
        const originalBorder = activeButton.style.borderColor;

        activeButton.textContent = "✅ Copied!";
        activeButton.style.background =
          "linear-gradient(135deg, #4CAF50, #388E3C)";
        activeButton.style.borderColor = "#2E7D32";

        setTimeout(() => {
          activeButton.textContent = originalText;
          activeButton.style.background = originalBg;
          activeButton.style.borderColor = originalBorder;
        }, 2000);
      }
    })
    .catch((err) => {
      console.error("Failed to copy:", err);
      showToast("❌ Failed to copy. Please try again.", "error");

      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();

      try {
        document.execCommand("copy");
        showToast(`✅ Copied ${label}: ${text}`, "success");
      } catch (fallbackErr) {
        console.error("Fallback copy failed:", fallbackErr);
        showToast("❌ Copy not supported. Please copy manually.", "error");
      }

      document.body.removeChild(textArea);
    });
}

// Initialize social icons
function initSocialIcons() {
  const socialIcons = document.querySelectorAll(".social-icon");
  const platforms = [
    {
      letter: "D",
      name: "Discord",
      color: "#5865F2",
      url: "https://discord.gg/2X5KHGr8Ny",
    },
    {
      letter: "Y",
      name: "YouTube",
      color: "#FF0000",
      url: "https://youtube.com",
    },
    {
      letter: "T",
      name: "Twitter",
      color: "#1DA1F2",
      url: "https://twitter.com",
    },
    {
      letter: "R",
      name: "Reddit",
      color: "#FF4500",
      url: "https://reddit.com",
    },
  ];

  socialIcons.forEach((icon, index) => {
    const platform = platforms[index % platforms.length];
    icon.textContent = platform.letter;
    icon.style.background = platform.color;
    icon.href = platform.url;

    // Add tooltip
    icon.title = `Join our ${platform.name}`;

    // Add click tracking
    icon.addEventListener("click", function (e) {
      console.log(`Clicked ${platform.name} link`);
      showToast(`Opening ${platform.name}...`, "info");
    });
  });
}

// Initialize navigation
function initNavigation() {
  // Highlight current page in navigation
  function highlightCurrentPage() {
    const currentPage =
      window.location.pathname.split("/").pop() || "staff.html";
    const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href === currentPage) {
        link.classList.add("active");
      }
    });
  }

  // Add click effects to navigation buttons
  function setupNavButtons() {
    const navButtons = document.querySelectorAll(".nav-link");
    navButtons.forEach((button) => {
      button.addEventListener("click", function (e) {
        // Don't animate if it's the current page
        if (this.classList.contains("active")) {
          e.preventDefault();
          return;
        }

        this.style.transform = "scale(0.95)";
        setTimeout(() => {
          this.style.transform = "";
        }, 200);
      });
    });
  }

  highlightCurrentPage();
  setupNavButtons();
}

// Toast notification system
function initToastSystem() {
  // Create toast container if it doesn't exist
  let toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1001;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 90vw;
        `;
    document.body.appendChild(toastContainer);
  }

  // Show toast function
  const showToast = function (message, type = "success", duration = 4000) {
    // Remove existing toast
    const existingToast = document.querySelector(".toast-notification");
    if (existingToast) {
      existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement("div");
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
            <span class="toast-icon">${getToastIcon(type)}</span>
            <span class="toast-message">${message}</span>
            <button class="toast-close" aria-label="Close">×</button>
        `;

    // Add close button functionality
    const closeBtn = toast.querySelector(".toast-close");
    closeBtn.addEventListener("click", () => {
      toast.style.animation = "slideDown 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    });

    // Add to container
    toastContainer.appendChild(toast);

    // Auto remove after duration
    const autoRemoveTimeout = setTimeout(() => {
      toast.style.animation = "slideDown 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, duration);

    // Cancel auto-remove on hover
    toast.addEventListener("mouseenter", () => {
      clearTimeout(autoRemoveTimeout);
    });

    toast.addEventListener("mouseleave", () => {
      setTimeout(() => {
        toast.style.animation = "slideDown 0.3s ease";
        setTimeout(() => toast.remove(), 300);
      }, 1000);
    });

    return toast;
  };

  function getToastIcon(type) {
    const icons = {
      success: "✅",
      error: "❌",
      warning: "⚠️",
      info: "ℹ️",
    };
    return icons[type] || "💬";
  }

  // Make function globally accessible
  window.showToast = showToast;
  window.copyToClipboard = copyToClipboard;
}

// Initialize smooth animations
function initSmoothAnimations() {
  // Add CSS for additional animations
  const style = document.createElement("style");
  style.textContent = `
        @keyframes staffCardIn {
            from {
                opacity: 0;
                transform: translateY(30px) scale(0.95);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }
        
        .animate-in {
            animation: staffCardIn 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
    `;
  document.head.appendChild(style);

  // Add intersection observer for scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-in");
      }
    });
  }, observerOptions);

  // Observe all cards and sections
  document
    .querySelectorAll(".staff-card, .status-card, .helper-card")
    .forEach((el) => {
      observer.observe(el);
    });
}

// Initialize favicon
function initFavicon() {
  const emoji = "👥";
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;

  const ctx = canvas.getContext("2d");
  ctx.font = "48px Arial";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#FFD600";
  ctx.fillText(emoji, 32, 32);

  const link = document.createElement("link");
  link.rel = "icon";
  link.href = canvas.toDataURL("image/png");

  document.head.appendChild(link);
}

// Initialize intersection observer for lazy loading
function initIntersectionObserver() {
  // Simple lazy loading for future elements
  const lazyObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Load content when visible
        const element = entry.target;
        if (element.dataset.src) {
          element.src = element.dataset.src;
          element.removeAttribute("data-src");
        }
      }
    });
  });

  // Observe any future lazy-loaded elements
  document
    .querySelectorAll("[data-src]")
    .forEach((el) => lazyObserver.observe(el));
}

// Initialize staff card hover effects
function initStaffHoverEffects() {
  const staffCards = document.querySelectorAll(".staff-card");

  staffCards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      // Add subtle glow effect
      card.style.boxShadow = `0 25px 50px rgba(0, 0, 0, 0.5), 0 0 60px ${getCardGlowColor(
        card
      )}`;
    });

    card.addEventListener("mouseleave", () => {
      // Remove glow effect
      card.style.boxShadow = "";
    });
  });

  function getCardGlowColor(card) {
    if (card.classList.contains("owner")) return "rgba(255, 215, 0, 0.2)";
    if (card.classList.contains("co-owner")) return "rgba(192, 192, 192, 0.2)";
    if (card.classList.contains("head-admin"))
      return "rgba(255, 107, 107, 0.2)";
    if (card.classList.contains("admin")) return "rgba(76, 175, 80, 0.2)";
    if (card.classList.contains("moderator")) return "rgba(33, 150, 243, 0.2)";
    return "rgba(255, 214, 0, 0.2)";
  }
}

// Initialize server status
function initServerStatus() {
  const onlineStatus = document.querySelector(".status-text.online");
  if (!onlineStatus) return;

  // Simulate player count updates
  function updatePlayerCount() {
    const basePlayers = 36;
    const variation = Math.floor(Math.random() * 11) - 5; // -5 to +5
    const newCount = Math.max(30, basePlayers + variation);

    // Update all status text elements
    const statusElements = document.querySelectorAll(".status-text");
    if (statusElements[0]) {
      statusElements[0].textContent = `${newCount} Players`;
    }

    // Update status detail
    const statusDetail = document.querySelector(".status-detail");
    if (statusDetail) {
      statusDetail.textContent = `24/7 Uptime • ${newCount} Players Online`;
    }

    // Color indicator
    if (newCount > 40) {
      onlineStatus.style.color = "#4CAF50";
    } else if (newCount > 30) {
      onlineStatus.style.color = "#FFD600";
    } else {
      onlineStatus.style.color = "#FF5252";
    }
  }

  // Initial update
  updatePlayerCount();

  // Update every 30 seconds
  setInterval(updatePlayerCount, 30000);
}

// Add global error handler
window.addEventListener("error", function (e) {
  console.error("Global error:", e.error);
  showToast("Something went wrong. Please refresh the page.", "error");
});

// Add page visibility handling
document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    console.log("Staff page hidden");
  } else {
    console.log("Staff page visible");
    // Refresh any dynamic content when page becomes visible
  }
});

// Log initialization
console.log("TRUNG VAN SMP Staff Page - Meet our amazing team! 🛡️");
console.log("Total staff members: 12");
console.log("Server status: Online 24/7");
