// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initBackground();
  initCopyIP();
  initMobileMenu();
  initPlayerCount();
  initHoverEffects();
  initSocialIcons();
  initNavigation();
  initToastSystem();
  initSmoothAnimations();
  initFavicon();
  initIntersectionObserver();
  initParticles();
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
  setInterval(createShootingStar, 10000);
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

// Copy IP function
function initCopyIP() {
  const copyIP = function () {
    const ip = "thpttrungvan.ddns.net:25565";

    navigator.clipboard
      .writeText(ip)
      .then(() => {
        // Update all IP elements
        const ipElements = document.querySelectorAll(".server-ip, .join-ip");

        ipElements.forEach((element) => {
          const originalText = element.textContent;
          const originalBg = element.style.background;
          const originalBorder = element.style.borderColor;

          element.textContent = "✅ IP Copied!";
          element.style.background =
            "linear-gradient(135deg, #4CAF50, #388E3C)";
          element.style.borderColor = "#2E7D32";

          // Reset after 2 seconds
          setTimeout(() => {
            element.textContent = originalText;
            element.style.background = originalBg;
            element.style.borderColor = originalBorder;
          }, 2000);
        });

        showToast("✅ Server IP copied to clipboard!", "success");

        // Log event
        console.log("IP copied:", ip);
      })
      .catch((err) => {
        console.error("Failed to copy IP:", err);
        showToast("❌ Failed to copy IP. Please copy manually.", "error");

        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = ip;
        document.body.appendChild(textArea);
        textArea.select();

        try {
          document.execCommand("copy");
          showToast("✅ IP copied (fallback method)", "success");
        } catch (fallbackErr) {
          console.error("Fallback copy failed:", fallbackErr);
        }

        document.body.removeChild(textArea);
      });
  };

  // Add click listeners to IP elements
  const ipElements = document.querySelectorAll(".server-ip, .join-ip");
  ipElements.forEach((element) => {
    element.addEventListener("click", copyIP);
    element.style.cursor = "pointer";
    element.title = "Click to copy server IP";
  });

  // Add click listener to join button
  const joinButton = document.querySelector(".join-button");
  if (joinButton) {
    joinButton.addEventListener("click", function (e) {
      e.preventDefault();
      copyIP();

      // Animate button
      this.style.transform = "scale(0.95)";
      setTimeout(() => {
        this.style.transform = "scale(1)";
      }, 200);

      // Show instructional modal
      setTimeout(() => {
        showToast("📋 Now open Minecraft and paste the IP!", "info");
      }, 500);
    });
  }

  // Make function globally accessible
  window.copyIP = copyIP;
}

// Join server function
function joinServer() {
  window.copyIP();

  // Create instructional modal
  const modalHTML = `
        <div class="instruction-modal" style="
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(33, 33, 33, 0.98);
            border: 4px solid #FFD600;
            border-radius: 15px;
            padding: 30px;
            z-index: 1002;
            max-width: 500px;
            width: 90%;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5);
            backdrop-filter: blur(20px);
            animation: modalSlideIn 0.3s ease;
        ">
            <h3 style="color: #FFD600; margin-bottom: 20px; text-align: center;">🎮 How to Join</h3>
            <ol style="color: #E0E0E0; line-height: 1.8; margin-bottom: 25px;">
                <li>Open <strong>Minecraft Java Edition</strong></li>
                <li>Click <strong>"Multiplayer"</strong></li>
                <li>Click <strong>"Add Server"</strong></li>
                <li>Paste the IP: <code style="background: #1A237E; padding: 2px 8px; border-radius: 4px;">thpttrungvan.ddns.net:25565</code></li>
                <li>Click <strong>"Join Server"</strong></li>
            </ol>
            <button onclick="closeInstructionModal()" style="
                background: #4CAF50;
                color: white;
                border: none;
                padding: 12px 30px;
                border-radius: 8px;
                cursor: pointer;
                font-family: 'Pixelify Sans', sans-serif;
                font-weight: bold;
                width: 100%;
                transition: all 0.3s ease;
            ">Got it!</button>
        </div>
        <div class="modal-overlay" style="
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 1001;
        " onclick="closeInstructionModal()"></div>
    `;

  // Add modal to page
  const modalContainer = document.createElement("div");
  modalContainer.id = "instructionModal";
  modalContainer.innerHTML = modalHTML;
  document.body.appendChild(modalContainer);

  // Prevent body scroll
  document.body.style.overflow = "hidden";

  // Make function globally accessible
  window.joinServer = joinServer;
}

// Close instruction modal
function closeInstructionModal() {
  const modal = document.getElementById("instructionModal");
  if (modal) {
    modal.remove();
    document.body.style.overflow = "auto";
  }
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
    }
  });

  // Close menu with Escape key
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && mobileMenu.classList.contains("active")) {
      mobileMenu.classList.remove("active");
      mobileMenuBtn.innerHTML = '<span class="menu-icon">☰</span>';
    }
  });

  // Make function globally accessible
  window.toggleMobileMenu = toggleMobileMenu;
}

// Simulate online players count
function initPlayerCount() {
  const playerElement = document.getElementById("onlinePlayers");
  if (!playerElement) return;

  const updatePlayerCount = function () {
    const basePlayers = 247;
    const variation = Math.floor(Math.random() * 21) - 10; // -10 to +10
    const newCount = Math.max(230, basePlayers + variation);
    playerElement.textContent = newCount;

    // Color indicator based on player count
    if (newCount > 260) {
      playerElement.style.color = "#4CAF50";
      playerElement.style.textShadow = "0 0 10px #4CAF50";
    } else if (newCount > 240) {
      playerElement.style.color = "#FFD600";
      playerElement.style.textShadow = "0 0 10px #FFD600";
    } else {
      playerElement.style.color = "#FF5252";
      playerElement.style.textShadow = "0 0 10px #FF5252";
    }

    // Add pulse animation
    playerElement.style.animation = "none";
    setTimeout(() => {
      playerElement.style.animation = "pulse 0.5s ease";
    }, 10);
  };

  // Initial update
  updatePlayerCount();

  // Update every 30 seconds
  setInterval(updatePlayerCount, 30000);

  // Make function globally accessible
  window.updatePlayerCount = updatePlayerCount;
}

// Initialize hover effects
function initHoverEffects() {
  // Feature hover effects
  const features = document.querySelectorAll(".feature");
  features.forEach((feature) => {
    feature.addEventListener("mouseenter", () => {
      feature.style.transform = "translateY(-15px) scale(1.02)";
    });

    feature.addEventListener("mouseleave", () => {
      feature.style.transform = "translateY(0) scale(1)";
    });
  });

  // Quick links hover effects
  const quickLinks = document.querySelectorAll(".quick-link");
  quickLinks.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      link.style.transform = "translateY(-10px) scale(1.03)";
      link.style.boxShadow = "0 15px 30px rgba(0, 0, 0, 0.4)";
    });

    link.addEventListener("mouseleave", () => {
      link.style.transform = "translateY(0) scale(1)";
      link.style.boxShadow = "";
    });
  });

  // Rule hover effects
  const rules = document.querySelectorAll(".rule");
  rules.forEach((rule) => {
    rule.addEventListener("mouseenter", () => {
      rule.style.transform = "translateY(-3px)";
    });

    rule.addEventListener("mouseleave", () => {
      rule.style.transform = "translateY(0)";
    });
  });
}

// Setup social media icons
function initSocialIcons() {
  const socialIcons = document.querySelectorAll(".social-icon");
  const platforms = [
    { letter: "D", name: "Discord", color: "#5865F2" },
    { letter: "Y", name: "YouTube", color: "#FF0000" },
    { letter: "T", name: "Twitter", color: "#1DA1F2" },
    { letter: "R", name: "Reddit", color: "#FF4500" },
  ];

  socialIcons.forEach((icon, index) => {
    const platform = platforms[index % platforms.length];
    icon.textContent = platform.letter;
    icon.style.background = platform.color;

    icon.addEventListener("mouseenter", function () {
      this.title = `Join our ${platform.name}`;
    });

    // Add click tracking
    icon.addEventListener("click", function (e) {
      e.preventDefault();
      console.log(`Clicked ${platform.name} link`);
      showToast(`Opening ${platform.name}...`, "info");

      // In a real application, this would navigate to the actual link
      // For demo, we'll just log it
    });
  });
}

// Initialize navigation
function initNavigation() {
  // Highlight current page in navigation
  function highlightCurrentPage() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";
    const navLinks = document.querySelectorAll(".nav-btn, .mobile-nav-link");

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (
        href === currentPage ||
        (currentPage === "" && href === "index.html")
      ) {
        link.classList.add("active");
      }
    });
  }

  // Add click effects to navigation buttons
  function setupNavButtons() {
    const navButtons = document.querySelectorAll(".nav-btn, .mobile-nav-link");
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

        // For mobile menu, close after click
        if (this.classList.contains("mobile-nav-link")) {
          const mobileMenu = document.getElementById("mobileNavMenu");
          const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
          if (mobileMenu && mobileMenuBtn) {
            mobileMenu.classList.remove("active");
            mobileMenuBtn.innerHTML = '<span class="menu-icon">☰</span>';
          }
        }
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
}

// Initialize smooth animations
function initSmoothAnimations() {
  // Add CSS for additional animations
  const style = document.createElement("style");
  style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        @keyframes modalSlideIn {
            from {
                opacity: 0;
                transform: translate(-50%, -60%);
            }
            to {
                opacity: 1;
                transform: translate(-50%, -50%);
            }
        }
        
        .animate-in {
            animation: fadeInUp 0.6s ease forwards;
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
  document.querySelectorAll(".feature, .quick-link, .rule").forEach((el) => {
    observer.observe(el);
  });
}

// Initialize favicon
function initFavicon() {
  const emoji = "⚔️";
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

// Initialize particles
function initParticles() {
  // Only create particles on larger screens
  if (window.innerWidth < 768) return;

  function createParticle() {
    const particle = document.createElement("div");
    particle.style.position = "fixed";
    particle.style.width = "4px";
    particle.style.height = "4px";
    particle.style.background = "radial-gradient(circle, #FFD600, transparent)";
    particle.style.borderRadius = "50%";
    particle.style.pointerEvents = "none";
    particle.style.zIndex = "1";
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = "-10px";
    particle.style.opacity = "0.7";
    particle.style.filter = "blur(1px)";
    document.body.appendChild(particle);

    const animation = particle.animate(
      [
        {
          transform: "translateY(0) rotate(0deg) scale(1)",
          opacity: 0.7,
        },
        {
          transform: `translateY(${window.innerHeight + 20}px) rotate(${
            Math.random() * 360
          }deg) scale(0)`,
          opacity: 0,
        },
      ],
      {
        duration: Math.random() * 3000 + 2000,
        easing: "cubic-bezier(0.4, 0, 0.2, 1)",
      }
    );

    animation.onfinish = () => particle.remove();
  }

  // Create occasional particles
  setInterval(createParticle, 500);

  // Clear all particles on page hide
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      document
        .querySelectorAll('[style*="position: fixed"][style*="z-index: 1"]')
        .forEach((el) => {
          if (el.style.background.includes("radial-gradient")) {
            el.remove();
          }
        });
    }
  });
}

// Log initialization
console.log(
  "TRUNG VAN SMP - Welcome to the best Minecraft server in Vietnam! 🎮"
);
console.log("Server IP: thpttrungvan.ddns.net:25565");
console.log("Version: 1.0.0 | Optimized for performance");

// Add global error handler
window.addEventListener("error", function (e) {
  console.error("Global error:", e.error);
  showToast("Something went wrong. Please refresh the page.", "error");
});

// Add page visibility handling
document.addEventListener("visibilitychange", function () {
  if (document.hidden) {
    console.log("Page hidden");
  } else {
    console.log("Page visible");
    // Refresh player count when page becomes visible
    if (window.updatePlayerCount) {
      window.updatePlayerCount();
    }
  }
});

// Setup social media icons - No HTML changes needed
function initSocialIcons() {
    const socialPlatforms = [
        {
            name: "Discord",
            color: "#5865F2",
            letter: "D",
            url: "https://discord.gg/YOUR_DISCORD_LINK"
        },
        {
            name: "YouTube", 
            color: "#FF0000",
            letter: "Y",
            url: "https://youtube.com/YOUR_YOUTUBE_LINK"
        },
        {
            name: "Twitter/X",
            color: "#1DA1F2",
            letter: "T", 
            url: "https://twitter.com/YOUR_TWITTER_LINK"
        },
        {
            name: "Reddit",
            color: "#FF4500",
            letter: "R",
            url: "https://reddit.com/YOUR_REDDIT_LINK"
        }
    ];

    const socialIcons = document.querySelectorAll('.social-icon');
    
    socialIcons.forEach((icon, index) => {
        if (index < socialPlatforms.length) {
            const platform = socialPlatforms[index];
            
            // Keep original styling but add color
            icon.style.background = platform.color;
            icon.textContent = platform.letter;
            icon.title = `Join our ${platform.name}`;
            icon.style.cursor = 'pointer';
            
            // Add original hover effect
            icon.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
                this.style.boxShadow = 
                    '0 7px 0 rgba(0, 0, 0, 0.3), 0 0 20px ' + platform.color + '80';
            });
            
            icon.addEventListener('mouseleave', function() {
                this.style.transform = '';
                this.style.boxShadow = '0 4px 0 rgba(0, 0, 0, 0.3)';
            });
            
            // Make it clickable
            icon.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                
                // Show loading message
                showToast(`Opening ${platform.name}...`, 'info');
                
                // Open in new tab after short delay for visual feedback
                setTimeout(() => {
                    window.open(platform.url, '_blank', 'noopener,noreferrer');
                }, 300);
                
                // Track click
                console.log(`Clicked ${platform.name} icon`);
            });
        }
    });
}