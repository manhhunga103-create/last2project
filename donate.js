// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initBackground();
  initDonationModal();
  initEmailCopy();
  initDonationCounter();
  initSmoothAnimations();
  initFormValidation();
  initKeyboardNavigation();
});

// Background Initialization
function initBackground() {
  // Generate stars
  function generateStars() {
    const starsContainer = document.getElementById("stars");
    if (!starsContainer) return;

    // Clear existing stars
    starsContainer.innerHTML = "";

    // Create 150 stars for better performance
    for (let i = 0; i < 150; i++) {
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

      // Add twinkle effect with random timing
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

  // Regenerate on window resize (with debounce)
  let resizeTimeout;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      generateLandscape();
    }, 250);
  });

  // Add occasional shooting stars
  setInterval(createShootingStar, 8000);
}

// Create shooting star effect
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.className = "shooting-star";
  shootingStar.style.cssText = `
        position: fixed;
        width: 3px;
        height: 3px;
        background: linear-gradient(90deg, transparent, white);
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
        transform: "translateX(0) translateY(0) rotate(0deg)",
        opacity: 0,
      },
      {
        transform: `translateX(${Math.random() * 300 - 150}px) translateY(${
          Math.random() * 100 + 50
        }px) rotate(45deg)`,
        opacity: 1,
      },
      {
        transform: `translateX(${Math.random() * 600 - 300}px) translateY(${
          Math.random() * 200 + 100
        }px) rotate(90deg)`,
        opacity: 0,
      },
    ],
    {
      duration: 1500,
      easing: "cubic-bezier(0.4, 0, 0.2, 1)",
    }
  );

  animation.onfinish = () => shootingStar.remove();
}

// Donation Modal Functionality
function initDonationModal() {
  const donateButtons = document.querySelectorAll(".donate-btn");
  const donationModal = document.getElementById("donationModal");
  const closeModal = document.getElementById("closeModal");
  const cancelDonation = document.getElementById("cancelDonation");
  const confirmDonation = document.getElementById("confirmDonation");
  const modalPackageTitle = document.getElementById("modalPackageTitle");
  const modalPrice = document.getElementById("modalPrice");
  const paymentMethodSelect = document.getElementById("paymentMethod");
  const usernameInput = document.getElementById("username");
  const paymentInfoDisplay = document.getElementById("paymentInfoDisplay");
  const donationForm = document.getElementById("donationForm");

  let selectedPackage = null;
  let selectedAmount = null;

  // Open modal when donate button is clicked
  donateButtons.forEach((button) => {
    button.addEventListener("click", function () {
      selectedPackage = this.dataset.package;
      selectedAmount = this.dataset.amount;

      modalPackageTitle.textContent = `${selectedPackage} PACKAGE`;
      modalPrice.textContent = `${parseInt(selectedAmount).toLocaleString(
        "vi-VN"
      )} VNĐ`;

      // Reset form
      donationForm.reset();
      paymentInfoDisplay.style.display = "none";
      paymentInfoDisplay.innerHTML = "";

      // Show modal with animation
      donationModal.style.display = "flex";
      document.body.style.overflow = "hidden";

      // Focus on username input
      setTimeout(() => {
        usernameInput.focus();
      }, 100);
    });
  });

  // Close modal functions
  function closeDonationModal() {
    donationModal.style.animation = "slideDown 0.3s ease";

    setTimeout(() => {
      donationModal.style.display = "none";
      donationModal.style.animation = "";
      document.body.style.overflow = "auto";
      resetForm();
    }, 300);
  }

  closeModal.addEventListener("click", closeDonationModal);
  cancelDonation.addEventListener("click", closeDonationModal);

  // Close modal when clicking outside
  donationModal.addEventListener("click", function (e) {
    if (e.target === donationModal) {
      closeDonationModal();
    }
  });

  // Reset form function
  function resetForm() {
    donationForm.reset();
    selectedPackage = null;
    selectedAmount = null;
    paymentInfoDisplay.style.display = "none";
    paymentInfoDisplay.innerHTML = "";
  }

  // Update payment info based on selection
  function updatePaymentInfo() {
    const username = usernameInput.value.trim();
    const paymentMethod = paymentMethodSelect.value;

    if (!paymentMethod || !username) {
      paymentInfoDisplay.style.display = "none";
      return;
    }

    let infoHTML = "";

    switch (paymentMethod) {
      case "bank":
        infoHTML = `
                    <div class="payment-info">
                        <h4>💰 Thông tin chuyển khoản:</h4>
                        <div class="bank-details">
                            <p><strong>Ngân hàng:</strong> Vietcombank</p>
                            <p><strong>Số tài khoản:</strong> 123456789012</p>
                            <p><strong>Chủ tài khoản:</strong> NGUYEN VAN A</p>
                            <p><strong>Chi nhánh:</strong> Ho Chi Minh</p>
                            <p class="important-note">
                                <strong>⚠️ NỘI DUNG CHUYỂN KHOẢN:</strong><br>
                                <code>TVSMP_${username.toUpperCase()}_${selectedPackage}</code>
                            </p>
                        </div>
                    </div>
                `;
        break;

      case "momo":
        infoHTML = `
                    <div class="payment-info">
                        <h4>📱 Thông tin Momo:</h4>
                        <div class="momo-details">
                            <p><strong>Số điện thoại:</strong> 0909 123 456</p>
                            <p><strong>Tên:</strong> NGUYEN VAN A</p>
                            <p class="important-note">
                                <strong>⚠️ NỘI DUNG CHUYỂN TIỀN:</strong><br>
                                <code>TVSMP ${username} ${selectedPackage}</code>
                            </p>
                            <p class="note">Hoặc quét QR Code bên dưới trang</p>
                        </div>
                    </div>
                `;
        break;

      case "zalopay":
        infoHTML = `
                    <div class="payment-info">
                        <h4>💎 Thông tin ZaloPay:</h4>
                        <div class="zalopay-details">
                            <p><strong>Số điện thoại:</strong> 0909 123 456</p>
                            <p><strong>Tên:</strong> NGUYEN VAN A</p>
                            <p class="important-note">
                                <strong>⚠️ NỘI DUNG CHUYỂN TIỀN:</strong><br>
                                <code>TVSMP ${username} ${selectedPackage}</code>
                            </p>
                            <p class="note">Hoặc quét QR Code bên dưới trang</p>
                        </div>
                    </div>
                `;
        break;
    }

    paymentInfoDisplay.innerHTML = infoHTML;
    paymentInfoDisplay.style.display = "block";
  }

  // Event listeners for form updates
  paymentMethodSelect.addEventListener("change", updatePaymentInfo);
  usernameInput.addEventListener("input", updatePaymentInfo);

  // Confirm donation
  confirmDonation.addEventListener("click", function () {
    if (!validateDonationForm()) return;

    processDonation();
  });

  // Form submission
  donationForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateDonationForm()) return;
    processDonation();
  });
}

// Form validation
function initFormValidation() {
  const usernameInput = document.getElementById("username");

  if (usernameInput) {
    usernameInput.addEventListener("blur", function () {
      const username = this.value.trim();
      if (username && !isValidMinecraftUsername(username)) {
        this.style.borderColor = "#ff5252";
        this.style.boxShadow = "0 0 0 3px rgba(255, 82, 82, 0.2)";
        showNotification("Username Minecraft không hợp lệ!", "error");
      } else {
        this.style.borderColor = "#ffd600";
        this.style.boxShadow = "";
      }
    });
  }
}

function isValidMinecraftUsername(username) {
  // Minecraft username rules: 3-16 characters, letters, numbers, underscores
  const regex = /^[a-zA-Z0-9_]{3,16}$/;
  return regex.test(username);
}

function validateDonationForm() {
  const username = document.getElementById("username").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const email = document.getElementById("email").value.trim();

  // Validate username
  if (!username) {
    showNotification("Vui lòng nhập tên Minecraft username!", "error");
    document.getElementById("username").focus();
    return false;
  }

  if (!isValidMinecraftUsername(username)) {
    showNotification(
      "Username Minecraft không hợp lệ! (3-16 ký tự, chữ, số, gạch dưới)",
      "error"
    );
    document.getElementById("username").focus();
    return false;
  }

  // Validate payment method
  if (!paymentMethod) {
    showNotification("Vui lòng chọn phương thức thanh toán!", "error");
    document.getElementById("paymentMethod").focus();
    return false;
  }

  // Validate email if provided
  if (email && !isValidEmail(email)) {
    showNotification("Email không hợp lệ!", "error");
    document.getElementById("email").focus();
    return false;
  }

  return true;
}

function isValidEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

// Process donation function
async function processDonation() {
  const username = document.getElementById("username").value.trim();
  const paymentMethod = document.getElementById("paymentMethod").value;
  const transactionId = document.getElementById("transactionId").value.trim();
  const email = document.getElementById("email").value.trim();
  const confirmBtn = document.getElementById("confirmDonation");

  // Show loading state
  const originalText = confirmBtn.textContent;
  confirmBtn.textContent = "Đang xử lý...";
  confirmBtn.disabled = true;
  confirmBtn.style.opacity = "0.7";

  // Simulate API call with delay
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Create donation record
  const donationData = {
    package: selectedPackage,
    amount: selectedAmount,
    username: username,
    paymentMethod: paymentMethod,
    transactionId: transactionId || "N/A",
    email: email || "N/A",
    timestamp: new Date().toISOString(),
    status: "pending",
    donationId:
      "TVSMP-" + Date.now() + "-" + Math.random().toString(36).substr(2, 9),
  };

  // Save to localStorage (simulated database)
  saveDonationToStorage(donationData);

  // Show success message
  showNotification(
    `✅ ĐÃ NHẬN ĐƠN DONATE!<br>Mã đơn: ${donationData.donationId}<br>Vui lòng liên hệ staff với ảnh chụp giao dịch.`,
    "success"
  );

  // Reset and close modal
  document.getElementById("closeModal").click();

  // Reset button state
  setTimeout(() => {
    confirmBtn.textContent = originalText;
    confirmBtn.disabled = false;
    confirmBtn.style.opacity = "1";
  }, 100);

  // Log donation
  console.log("Donation processed:", donationData);

  // Update donation counter
  updateDonationCounter();
}

function saveDonationToStorage(donationData) {
  // Get existing donations or initialize empty array
  const donations = JSON.parse(localStorage.getItem("tvsmp_donations") || "[]");

  // Add new donation
  donations.push(donationData);

  // Save back to localStorage
  localStorage.setItem("tvsmp_donations", JSON.stringify(donations));

  // Update stats
  updateDonationStats();
}

function updateDonationStats() {
  const donations = JSON.parse(localStorage.getItem("tvsmp_donations") || "[]");

  // Calculate total amount
  const totalAmount = donations.reduce((sum, donation) => {
    return sum + parseInt(donation.amount);
  }, 0);

  // Update counter display
  const counter = document.querySelector(".donation-counter");
  if (counter) {
    const donationCount = donations.length;
    counter.innerHTML = `💰 ${donationCount} Donations • ${totalAmount.toLocaleString(
      "vi-VN"
    )} VNĐ`;
  }
}

// Email copy functionality
function initEmailCopy() {
  const emailBtn = document.getElementById("copyEmailBtn");

  if (emailBtn) {
    emailBtn.addEventListener("click", async function (e) {
      e.preventDefault();

      const email = "support@trungvansmp.com";

      try {
        // Use modern Clipboard API
        await navigator.clipboard.writeText(email);

        // Show success feedback
        showCopyFeedback(this, "📧 Email Copied!");

        // Show notification
        showNotification(`Email đã được copy: ${email}`, "success");
      } catch (err) {
        console.error("Failed to copy email:", err);

        // Fallback for older browsers
        const textArea = document.createElement("textarea");
        textArea.value = email;
        document.body.appendChild(textArea);
        textArea.select();

        try {
          document.execCommand("copy");
          showCopyFeedback(this, "📧 Email Copied!");
          showNotification(`Email đã được copy: ${email}`, "success");
        } catch (fallbackErr) {
          console.error("Fallback copy failed:", fallbackErr);
          showNotification(
            "Không thể copy email, vui lòng sao chép thủ công: " + email,
            "error"
          );
        }

        document.body.removeChild(textArea);
      }
    });
  }
}

function showCopyFeedback(button, message) {
  const originalHTML = button.innerHTML;

  button.innerHTML = `
        <span class="contact-icon">✅</span>
        ${message}
    `;
  button.style.background = "linear-gradient(135deg, #4CAF50, #66BB6A)";

  // Reset after 2 seconds
  setTimeout(() => {
    button.innerHTML = originalHTML;
    button.style.background = "linear-gradient(135deg, #EA4335, #4285F4)";
  }, 2000);
}

// Toast notification system
function showNotification(message, type = "info", duration = 4000) {
  // Remove existing notification
  const existingNotification = document.querySelector(".toast-notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification container if not exists
  let toastContainer = document.getElementById("toastContainer");
  if (!toastContainer) {
    toastContainer = document.createElement("div");
    toastContainer.id = "toastContainer";
    toastContainer.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 9999;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: 90vw;
        `;
    document.body.appendChild(toastContainer);
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `toast-notification ${type}`;
  notification.innerHTML = `
        <span class="toast-icon">${
          type === "success" ? "✅" : type === "error" ? "⚠️" : "ℹ️"
        }</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" aria-label="Close">×</button>
    `;

  // Add close button functionality
  const closeBtn = notification.querySelector(".toast-close");
  closeBtn.addEventListener("click", () => {
    notification.style.animation = "slideDown 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  });

  // Add to container
  toastContainer.appendChild(notification);

  // Auto remove after duration
  const autoRemoveTimeout = setTimeout(() => {
    notification.style.animation = "slideDown 0.3s ease";
    setTimeout(() => notification.remove(), 300);
  }, duration);

  // Cancel auto-remove on hover
  notification.addEventListener("mouseenter", () => {
    clearTimeout(autoRemoveTimeout);
  });

  notification.addEventListener("mouseleave", () => {
    setTimeout(() => {
      notification.style.animation = "slideDown 0.3s ease";
      setTimeout(() => notification.remove(), 300);
    }, 1000);
  });
}

// Donation counter
function initDonationCounter() {
  // Create counter if not exists
  if (!document.querySelector(".donation-counter")) {
    const counter = document.createElement("div");
    counter.className = "donation-counter";
    counter.innerHTML = "💰 Loading donations...";
    document.body.appendChild(counter);

    // Add click event to show stats
    counter.addEventListener("click", showDonationStats);
  }

  // Initialize stats
  updateDonationStats();
}

function updateDonationCounter() {
  updateDonationStats();

  // Add animation effect
  const counter = document.querySelector(".donation-counter");
  if (counter) {
    counter.style.transform = "scale(1.2)";
    setTimeout(() => {
      counter.style.transform = "scale(1)";
    }, 300);
  }
}

function showDonationStats() {
  const donations = JSON.parse(localStorage.getItem("tvsmp_donations") || "[]");
  const totalAmount = donations.reduce((sum, d) => sum + parseInt(d.amount), 0);

  const statsHTML = `
        <div class="stats-modal">
            <h3>📊 Donation Statistics</h3>
            <p>Total Donations: <strong>${donations.length}</strong></p>
            <p>Total Amount: <strong>${totalAmount.toLocaleString(
              "vi-VN"
            )} VNĐ</strong></p>
            <p>Last Donation: <strong>${
              donations.length > 0
                ? new Date(
                    donations[donations.length - 1].timestamp
                  ).toLocaleDateString("vi-VN")
                : "N/A"
            }</strong></p>
        </div>
    `;

  showNotification(statsHTML, "info", 5000);
}

// Smooth animations
function initSmoothAnimations() {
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
    .querySelectorAll(
      ".info-card, .package-card, .payment-method, .process-step"
    )
    .forEach((el) => {
      observer.observe(el);
    });
}

// Keyboard navigation
function initKeyboardNavigation() {
  document.addEventListener("keydown", function (e) {
    const modal = document.getElementById("donationModal");

    // Close modal with Escape
    if (e.key === "Escape" && modal.style.display === "flex") {
      document.getElementById("closeModal").click();
    }

    // Submit form with Enter in modal
    if (
      e.key === "Enter" &&
      modal.style.display === "flex" &&
      e.target.tagName !== "TEXTAREA"
    ) {
      if (e.target.type !== "button" && e.target.type !== "submit") {
        e.preventDefault();
        document.getElementById("confirmDonation").click();
      }
    }

    // Navigate packages with arrow keys
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      const packages = document.querySelectorAll(".package-card");
      const focused = document.activeElement;

      if (focused.classList.contains("donate-btn")) {
        const currentIndex = Array.from(packages).indexOf(
          focused.closest(".package-card")
        );
        let nextIndex;

        if (e.key === "ArrowRight") {
          nextIndex = (currentIndex + 1) % packages.length;
        } else {
          nextIndex = (currentIndex - 1 + packages.length) % packages.length;
        }

        packages[nextIndex].querySelector(".donate-btn").focus();
      }
    }
  });
}

// Initialize dynamic favicon
function initFavicon() {
  const emoji = "💰";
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

// Initialize everything
initFavicon();

// Service Worker for PWA (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => {
      console.log("ServiceWorker registration failed:", error);
    });
  });
}
