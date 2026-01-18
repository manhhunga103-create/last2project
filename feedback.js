// Wait for DOM to be fully loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize all components
  initBackground();
  initFeedbackForm();
  initFeedbackList();
  initFilters();
  initModal();
  initStarRating();
  initCharacterCounter();
  initSmoothAnimations();
  initKeyboardNavigation();
  initFavicon();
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
  setInterval(createShootingStar, 10000);
}

// Create shooting star effect
function createShootingStar() {
  const shootingStar = document.createElement("div");
  shootingStar.className = "shooting-star";
  shootingStar.style.cssText = `
        position: fixed;
        width: 2px;
        height: 2px;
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
        transform: "translateX(0) translateY(0)",
        opacity: 0,
      },
      {
        transform: `translateX(${Math.random() * 200 - 100}px) translateY(${
          Math.random() * 50 + 25
        }px)`,
        opacity: 1,
      },
      {
        transform: `translateX(${Math.random() * 400 - 200}px) translateY(${
          Math.random() * 100 + 50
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

// Feedback Form Initialization
function initFeedbackForm() {
  const feedbackForm = document.getElementById("feedbackForm");
  if (!feedbackForm) return;

  // Character counter for message
  const messageTextarea = document.getElementById("feedbackMessage");
  const charCount = document.getElementById("charCount");

  if (messageTextarea && charCount) {
    messageTextarea.addEventListener("input", function () {
      const length = this.value.length;
      charCount.textContent = length;

      // Change color based on length
      if (length > 900) {
        charCount.style.color = "#F44336";
      } else if (length > 700) {
        charCount.style.color = "#FF9800";
      } else {
        charCount.style.color = "#4FC3F7";
      }
    });
  }

  // Form submission
  feedbackForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    if (!validateFeedbackForm()) {
      return;
    }

    // Get form data
    const formData = {
      playerName: document.getElementById("playerName").value.trim(),
      feedbackType: document.getElementById("feedbackType").value,
      rating:
        document.querySelector('input[name="rating"]:checked')?.value || "0",
      feedbackTitle: document.getElementById("feedbackTitle").value.trim(),
      feedbackMessage: document.getElementById("feedbackMessage").value.trim(),
      contactMethod:
        document.getElementById("contactMethod").value.trim() || "Not provided",
      timestamp: new Date().toISOString(),
      status: "pending",
      feedbackId:
        "TVSMP-FB-" +
        Date.now() +
        "-" +
        Math.random().toString(36).substr(2, 9),
    };

    // Show loading state
    const submitBtn = this.querySelector(".submit-btn");
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Save feedback to localStorage
    saveFeedbackToStorage(formData);

    // Show success modal
    showSuccessModal(formData);

    // Reset form
    feedbackForm.reset();
    resetStarRating();
    if (charCount) charCount.textContent = "0";

    // Reset button
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;

    // Update feedback list
    loadFeedbackCards();
  });

  // Form reset
  feedbackForm.addEventListener("reset", function () {
    resetStarRating();
    if (charCount) charCount.textContent = "0";
  });
}

// Validate feedback form
function validateFeedbackForm() {
  const playerName = document.getElementById("playerName").value.trim();
  const feedbackType = document.getElementById("feedbackType").value;
  const rating = document.querySelector('input[name="rating"]:checked')?.value;
  const feedbackTitle = document.getElementById("feedbackTitle").value.trim();
  const feedbackMessage = document
    .getElementById("feedbackMessage")
    .value.trim();

  let isValid = true;
  let errorMessage = "";

  // Validate username
  if (!playerName) {
    errorMessage = "Please enter your Minecraft username";
    document.getElementById("playerName").focus();
    isValid = false;
  } else if (!/^[a-zA-Z0-9_]{3,16}$/.test(playerName)) {
    errorMessage =
      "Invalid Minecraft username (3-16 characters, letters, numbers, underscores only)";
    document.getElementById("playerName").focus();
    isValid = false;
  }

  // Validate feedback type
  else if (!feedbackType) {
    errorMessage = "Please select a feedback type";
    document.getElementById("feedbackType").focus();
    isValid = false;
  }

  // Validate rating
  else if (!rating) {
    errorMessage = "Please select a rating";
    document.getElementById("star1").focus();
    isValid = false;
  }

  // Validate title
  else if (!feedbackTitle) {
    errorMessage = "Please enter a feedback title";
    document.getElementById("feedbackTitle").focus();
    isValid = false;
  } else if (feedbackTitle.length < 5) {
    errorMessage = "Feedback title must be at least 5 characters";
    document.getElementById("feedbackTitle").focus();
    isValid = false;
  }

  // Validate message
  else if (!feedbackMessage) {
    errorMessage = "Please enter your feedback message";
    document.getElementById("feedbackMessage").focus();
    isValid = false;
  } else if (feedbackMessage.length < 20) {
    errorMessage = "Feedback message must be at least 20 characters";
    document.getElementById("feedbackMessage").focus();
    isValid = false;
  }

  if (!isValid) {
    showToast(errorMessage, "error");
  }

  return isValid;
}

// Save feedback to localStorage
function saveFeedbackToStorage(feedbackData) {
  try {
    let feedbackList = JSON.parse(localStorage.getItem("tvsmp_feedback")) || [];
    feedbackList.unshift(feedbackData);

    // Keep only latest 100 feedbacks
    if (feedbackList.length > 100) {
      feedbackList = feedbackList.slice(0, 100);
    }

    localStorage.setItem("tvsmp_feedback", JSON.stringify(feedbackList));

    // Log for debugging
    console.log("Feedback saved:", feedbackData);

    return true;
  } catch (error) {
    console.error("Error saving feedback:", error);
    showToast("Failed to save feedback locally", "error");
    return false;
  }
}

// Initialize star rating
function initStarRating() {
  const ratingStars = document.getElementById("ratingStars");
  const ratingValueDisplay = document.getElementById("ratingValueDisplay");

  if (!ratingStars || !ratingValueDisplay) return;

  const stars = ratingStars.querySelectorAll('input[type="radio"]');
  const labels = ratingStars.querySelectorAll("label");

  // Rating texts for display
  const ratingTexts = {
    1: "Poor - Needs significant improvement",
    2: "Fair - Has some issues",
    3: "Good - Meets expectations",
    4: "Very Good - Exceeds expectations",
    5: "Excellent - Outstanding experience",
  };

  stars.forEach((star) => {
    star.addEventListener("change", function () {
      const value = this.value;
      ratingValueDisplay.textContent = `${value}/5 - ${ratingTexts[value]}`;
      ratingValueDisplay.style.color = getRatingColor(value);
    });

    // Add hover effect
    const label = ratingStars.querySelector(`label[for="${star.id}"]`);
    if (label) {
      label.addEventListener("mouseenter", function () {
        const starValue = star.value;
        highlightStarsUpTo(starValue);
        ratingValueDisplay.textContent = `${starValue}/5 - ${ratingTexts[starValue]} (hover)`;
        ratingValueDisplay.style.color = getRatingColor(starValue);
      });
    }
  });

  // Reset hover effect when mouse leaves
  ratingStars.addEventListener("mouseleave", function () {
    const checkedStar = ratingStars.querySelector(
      'input[type="radio"]:checked'
    );
    if (checkedStar) {
      const value = checkedStar.value;
      ratingValueDisplay.textContent = `${value}/5 - ${ratingTexts[value]}`;
      ratingValueDisplay.style.color = getRatingColor(value);
      highlightStarsUpTo(value);
    } else {
      ratingValueDisplay.textContent = "No rating selected";
      ratingValueDisplay.style.color = "#B0B0B0";
      resetStarsColor();
    }
  });

  function highlightStarsUpTo(value) {
    labels.forEach((label, index) => {
      const starValue = 5 - index;
      if (starValue <= value) {
        label.style.color = "#FFD600";
        label.style.transform = "scale(1.1)";
      } else {
        label.style.color = "#666";
        label.style.transform = "scale(1)";
      }
    });
  }

  function resetStarsColor() {
    labels.forEach((label) => {
      label.style.color = "#666";
      label.style.transform = "scale(1)";
    });
  }
}

function getRatingColor(rating) {
  const colors = {
    1: "#F44336",
    2: "#FF9800",
    3: "#FFC107",
    4: "#4CAF50",
    5: "#2196F3",
  };
  return colors[rating] || "#FFD600";
}

function resetStarRating() {
  const stars = document.querySelectorAll('input[name="rating"]');
  const ratingValueDisplay = document.getElementById("ratingValueDisplay");

  stars.forEach((star) => (star.checked = false));

  if (ratingValueDisplay) {
    ratingValueDisplay.textContent = "No rating selected";
    ratingValueDisplay.style.color = "#B0B0B0";
  }

  // Reset star colors
  const labels = document.querySelectorAll(".rating-stars label");
  labels.forEach((label) => {
    label.style.color = "#666";
    label.style.transform = "scale(1)";
  });
}

// Initialize character counter
function initCharacterCounter() {
  const textarea = document.getElementById("feedbackMessage");
  if (!textarea) return;

  textarea.addEventListener("input", function () {
    const counter = document.getElementById("charCount");
    if (counter) {
      counter.textContent = this.value.length;
    }
  });
}

// Initialize feedback list
function initFeedbackList() {
  loadFeedbackCards();
  setupFeedbackInteractions();

  // Load more button
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener("click", loadMoreFeedback);
  }
}

// Load feedback cards
function loadFeedbackCards() {
  const feedbackList = document.getElementById("feedbackList");
  if (!feedbackList) return;

  // Clear existing cards (except template)
  feedbackList.innerHTML = "";

  // Get feedback from localStorage and sample data
  const savedFeedbacks =
    JSON.parse(localStorage.getItem("tvsmp_feedback")) || [];
  const sampleFeedbacks = getSampleFeedbacks();
  const allFeedbacks = [...savedFeedbacks, ...sampleFeedbacks];

  // Sort by timestamp (newest first)
  allFeedbacks.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  // Display first 5 feedbacks
  const displayFeedbacks = allFeedbacks.slice(0, 5);

  displayFeedbacks.forEach((feedback, index) => {
    const card = createFeedbackCard(feedback, index);
    feedbackList.appendChild(card);
  });

  // Update load more button
  updateLoadMoreButton(allFeedbacks.length, 5);
}

// Create feedback card element
function createFeedbackCard(feedback, id) {
  const card = document.createElement("div");
  card.className = `feedback-card ${feedback.feedbackType}`;
  card.dataset.category = feedback.feedbackType;
  card.dataset.id = id;

  // Get type icon and color
  const typeInfo = getFeedbackTypeInfo(feedback.feedbackType);

  // Format date
  const date = new Date(feedback.timestamp);
  const formattedDate = formatDate(date);

  // Create star rating HTML
  const starsHTML = createStarRatingHTML(feedback.rating);

  card.innerHTML = `
        <div class="feedback-header">
            <div class="player-info">
                <div class="player-avatar">${feedback.playerName
                  .charAt(0)
                  .toUpperCase()}</div>
                <div class="player-details">
                    <h3 class="player-name">${feedback.playerName}</h3>
                    <p class="feedback-date">${formattedDate}</p>
                </div>
            </div>
            <div class="feedback-rating">
                <span class="rating-stars-small">${starsHTML}</span>
                <span class="rating-value">${feedback.rating}/5</span>
            </div>
        </div>
        <div class="feedback-body">
            <h4 class="feedback-title">${feedback.feedbackTitle}</h4>
            <p class="feedback-message">${feedback.feedbackMessage}</p>
        </div>
        <div class="feedback-footer">
            <span class="feedback-type">${typeInfo.icon} ${typeInfo.name}</span>
            <div class="feedback-actions">
                <button class="like-btn" data-id="${id}">
                    <i class="fas fa-thumbs-up"></i> <span>0</span>
                </button>
                <button class="reply-btn" data-id="${id}">
                    <i class="fas fa-reply"></i> Reply
                </button>
            </div>
        </div>
    `;

  return card;
}

// Get feedback type information
function getFeedbackTypeInfo(type) {
  const types = {
    compliment: { icon: "🌟", name: "Compliment", color: "#4CAF50" },
    suggestion: { icon: "💡", name: "Suggestion", color: "#2196F3" },
    bug: { icon: "🐛", name: "Bug Report", color: "#FF5722" },
    complaint: { icon: "⚠️", name: "Complaint", color: "#F44336" },
    staff: { icon: "🛡️", name: "Staff Feedback", color: "#9C27B0" },
    event: { icon: "🎪", name: "Event Feedback", color: "#FF9800" },
  };

  return types[type] || { icon: "💬", name: "Feedback", color: "#FFD600" };
}

// Create star rating HTML
function createStarRatingHTML(rating) {
  const fullStars = "★".repeat(rating);
  const emptyStars = "☆".repeat(5 - rating);
  return fullStars + emptyStars;
}

// Format date
function formatDate(date) {
  const now = new Date();
  const diff = now - date;
  const diffMinutes = Math.floor(diff / (1000 * 60));
  const diffHours = Math.floor(diff / (1000 * 60 * 60));
  const diffDays = Math.floor(diff / (1000 * 60 * 60 * 24));

  if (diffMinutes < 1) {
    return "Just now";
  } else if (diffMinutes < 60) {
    return `${diffMinutes} minute${diffMinutes > 1 ? "s" : ""} ago`;
  } else if (diffHours < 24) {
    return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  } else if (diffDays < 7) {
    return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  } else {
    return date.toLocaleDateString("vi-VN", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  }
}

// Get sample feedbacks
function getSampleFeedbacks() {
  return [
    {
      playerName: "MinecraftPro123",
      feedbackType: "compliment",
      rating: "5",
      feedbackTitle: "Best Minecraft Server Ever!",
      feedbackMessage:
        "I've played on many servers, but TRUNG VAN SMP is by far the best! The community is friendly, staff are helpful, and the custom plugins make gameplay so much fun. The weekly events are amazing!",
      contactMethod: "Discord: MinecraftPro#1234",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
      status: "approved",
      likes: 42,
    },
    {
      playerName: "BuilderDude99",
      feedbackType: "suggestion",
      rating: "4",
      feedbackTitle: "More Building Plots Please",
      feedbackMessage:
        "The creative plots are always full. Could we get more plots or a larger creative world? Also, WorldEdit access for trusted builders would be amazing!",
      contactMethod: "In-game",
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
      status: "reviewed",
      likes: 28,
    },
    {
      playerName: "RedstonePro",
      feedbackType: "bug",
      rating: "3",
      feedbackTitle: "Redstone Lag Issues",
      feedbackMessage:
        "Large redstone contraptions cause significant lag in spawn area. The server TPS drops from 20 to 12-15 when multiple machines are running.",
      contactMethod: "Email: redstone@example.com",
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
      status: "fixed",
      likes: 15,
    },
    {
      playerName: "SurvivalGuy",
      feedbackType: "staff",
      rating: "5",
      feedbackTitle: "Amazing Staff Support",
      feedbackMessage:
        "Special shoutout to moderator HoaiThu! Helped me recover my items after a glitch within 10 minutes. Very professional and friendly!",
      contactMethod: "Not provided",
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      status: "approved",
      likes: 56,
    },
    {
      playerName: "NewPlayer2024",
      feedbackType: "compliment",
      rating: "5",
      feedbackTitle: "Perfect for New Players",
      feedbackMessage:
        "As a new player, I found the tutorial area very helpful. The starter kit and friendly players made me feel welcome immediately. Great community!",
      contactMethod: "Discord: NewPlayer#2024",
      timestamp: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: "approved",
      likes: 31,
    },
  ];
}

// Setup feedback interactions
function setupFeedbackInteractions() {
  // Like button functionality
  document.addEventListener("click", function (e) {
    if (e.target.closest(".like-btn")) {
      const likeBtn = e.target.closest(".like-btn");
      handleLikeButton(likeBtn);
    }

    if (e.target.closest(".reply-btn")) {
      const replyBtn = e.target.closest(".reply-btn");
      handleReplyButton(replyBtn);
    }
  });
}

// Handle like button click
function handleLikeButton(likeBtn) {
  const feedbackId = likeBtn.dataset.id;
  const countSpan = likeBtn.querySelector("span");
  let count = parseInt(countSpan.textContent) || 0;

  // Check if already liked
  const likedFeedbacks =
    JSON.parse(localStorage.getItem("tvsmp_liked_feedbacks")) || [];

  if (likedFeedbacks.includes(feedbackId)) {
    // Unlike
    count--;
    likeBtn.classList.remove("liked");
    likedFeedbacks.splice(likedFeedbacks.indexOf(feedbackId), 1);
    showToast("Feedback unliked", "info");
  } else {
    // Like
    count++;
    likeBtn.classList.add("liked");
    likedFeedbacks.push(feedbackId);
    showToast("Feedback liked!", "success");
  }

  // Update count
  countSpan.textContent = count;

  // Save to localStorage
  localStorage.setItem("tvsmp_liked_feedbacks", JSON.stringify(likedFeedbacks));
}

// Handle reply button click
function handleReplyButton(replyBtn) {
  const feedbackId = replyBtn.dataset.id;
  const feedbackCard = replyBtn.closest(".feedback-card");
  const playerName = feedbackCard.querySelector(".player-name").textContent;

  showToast(`Replying to ${playerName}'s feedback`, "info");

  // In a real application, this would open a reply form or scroll to it
  const feedbackTitle =
    feedbackCard.querySelector(".feedback-title").textContent;

  // Pre-fill the feedback form with quoted text
  const messageTextarea = document.getElementById("feedbackMessage");
  if (messageTextarea) {
    messageTextarea.value = `Re: "${feedbackTitle}" by ${playerName}\n\n`;
    messageTextarea.focus();

    // Scroll to form
    document.querySelector(".submit-feedback-section").scrollIntoView({
      behavior: "smooth",
    });
  }
}

// Load more feedback
function loadMoreFeedback() {
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  const loadingIndicator = document.getElementById("loadingIndicator");
  const feedbackList = document.getElementById("feedbackList");

  if (!loadMoreBtn || !loadingIndicator || !feedbackList) return;

  // Show loading
  loadMoreBtn.style.display = "none";
  loadingIndicator.style.display = "block";

  // Simulate loading delay
  setTimeout(() => {
    // Get all feedbacks
    const savedFeedbacks =
      JSON.parse(localStorage.getItem("tvsmp_feedback")) || [];
    const sampleFeedbacks = getSampleFeedbacks();
    const allFeedbacks = [...savedFeedbacks, ...sampleFeedbacks];

    // Get currently displayed count
    const currentCount = feedbackList.children.length;

    // Load next 5 feedbacks
    const nextFeedbacks = allFeedbacks.slice(currentCount, currentCount + 5);

    if (nextFeedbacks.length > 0) {
      nextFeedbacks.forEach((feedback, index) => {
        const card = createFeedbackCard(feedback, currentCount + index);
        feedbackList.appendChild(card);
      });

      showToast(`Loaded ${nextFeedbacks.length} more feedbacks`, "success");
    } else {
      showToast("No more feedback to load", "info");
    }

    // Update button (simplified text)
    updateLoadMoreButton(
      allFeedbacks.length,
      currentCount + nextFeedbacks.length
    );

    // Hide loading
    loadMoreBtn.style.display = "inline-flex";
    loadingIndicator.style.display = "none";
  }, 1500);
}

// Update load more button
function updateLoadMoreButton(totalCount, currentCount) {
  const loadMoreBtn = document.getElementById("loadMoreBtn");
  if (!loadMoreBtn) return;

  if (currentCount >= totalCount) {
    loadMoreBtn.style.display = "none";
  } else {
    loadMoreBtn.style.display = "inline-flex";
    // Simplified button text - just "Load More"
    loadMoreBtn.innerHTML = `<i class="fas fa-sync-alt"></i> Load More`;
  }
}

// Initialize filters
function initFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", function () {
      const filter = this.dataset.filter;

      // Update active button
      filterButtons.forEach((btn) => btn.classList.remove("active"));
      this.classList.add("active");

      // Filter feedback
      filterFeedback(filter);
    });
  });
}

// Filter feedback by category
function filterFeedback(category) {
  const feedbackCards = document.querySelectorAll(".feedback-card");
  let visibleCount = 0;

  feedbackCards.forEach((card) => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "block";
      setTimeout(() => {
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }, 10);
      visibleCount++;
    } else {
      card.style.opacity = "0";
      card.style.transform = "translateY(10px)";
      setTimeout(() => {
        card.style.display = "none";
      }, 300);
    }
  });

  // Show message if no feedback
  const feedbackList = document.getElementById("feedbackList");
  if (visibleCount === 0 && feedbackList) {
    const noResults = document.createElement("div");
    noResults.className = "no-results";
    noResults.innerHTML = `
            <div class="no-results-content">
                <i class="fas fa-inbox"></i>
                <h3>No ${
                  category === "all" ? "" : category + " "
                }feedback yet</h3>
                <p>Be the first to submit ${
                  category === "all" ? "" : category + " "
                }feedback!</p>
            </div>
        `;

    // Remove existing no-results message
    const existingNoResults = feedbackList.querySelector(".no-results");
    if (existingNoResults) existingNoResults.remove();

    feedbackList.appendChild(noResults);
  } else {
    const existingNoResults = feedbackList.querySelector(".no-results");
    if (existingNoResults) existingNoResults.remove();
  }
}

// Initialize modal
function initModal() {
  const successModal = document.getElementById("successModal");
  const closeSuccessModal = document.getElementById("closeSuccessModal");
  const continueBrowsingBtn = document.getElementById("continueBrowsingBtn");
  const viewFeedbackBtn = document.getElementById("viewFeedbackBtn");

  if (closeSuccessModal) {
    closeSuccessModal.addEventListener("click", () =>
      closeModal("successModal")
    );
  }

  if (continueBrowsingBtn) {
    continueBrowsingBtn.addEventListener("click", () =>
      closeModal("successModal")
    );
  }

  if (viewFeedbackBtn) {
    viewFeedbackBtn.addEventListener("click", () => {
      closeModal("successModal");
      // Scroll to feedback list
      document.querySelector(".recent-feedback-section").scrollIntoView({
        behavior: "smooth",
      });
    });
  }

  // Close modal when clicking outside
  document.addEventListener("click", (e) => {
    if (e.target.classList.contains("modal-overlay")) {
      closeModal("successModal");
    }
  });

  // Close modal with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal("successModal");
    }
  });
}

// Show success modal
function showSuccessModal(feedbackData) {
  const modal = document.getElementById("successModal");
  const feedbackPreview = document.getElementById("feedbackPreview");

  if (!modal || !feedbackPreview) return;

  // Update preview
  feedbackPreview.innerHTML = `
        <h4>Feedback Preview:</h4>
        <p><strong>Username:</strong> ${feedbackData.playerName}</p>
        <p><strong>Type:</strong> ${
          getFeedbackTypeInfo(feedbackData.feedbackType).name
        }</p>
        <p><strong>Rating:</strong> ${feedbackData.rating}/5</p>
        <p><strong>Title:</strong> ${feedbackData.feedbackTitle}</p>
    `;

  // Show modal
  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

// Close modal
function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
}

// Show toast notification
function showToast(message, type = "info", duration = 4000) {
  // Remove existing toast
  const existingToast = document.querySelector(".toast-notification");
  if (existingToast) {
    existingToast.remove();
  }

  // Create toast container if not exists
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

  // Create toast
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
}

function getToastIcon(type) {
  const icons = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };
  return icons[type] || "💬";
}

// Initialize smooth animations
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
    .querySelectorAll(".stat-card, .feedback-card, .guideline-item")
    .forEach((el) => {
      observer.observe(el);
    });
}

// Initialize keyboard navigation
function initKeyboardNavigation() {
  document.addEventListener("keydown", function (e) {
    // Close modal with Escape
    if (e.key === "Escape") {
      const modal = document.querySelector(
        '.modal-overlay[style*="display: flex"]'
      );
      if (modal) {
        closeModal(modal.id);
      }
    }

    // Submit form with Enter (except in textarea)
    if (
      e.key === "Enter" &&
      e.target.tagName !== "TEXTAREA" &&
      !e.target.classList.contains("modal-btn")
    ) {
      const activeElement = document.activeElement;
      if (
        activeElement.type === "submit" ||
        activeElement.classList.contains("submit-btn")
      ) {
        // Let the button handle it
        return;
      }

      if (
        document.getElementById("feedbackForm") &&
        !activeElement.classList.contains("reset-btn")
      ) {
        e.preventDefault();
        document.getElementById("feedbackForm").requestSubmit();
      }
    }
  });
}

// Initialize favicon
function initFavicon() {
  const emoji = "💬";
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

// Initialize feedback stats
function initFeedbackStats() {
  // Update stats with real data
  const savedFeedbacks =
    JSON.parse(localStorage.getItem("tvsmp_feedback")) || [];
  const sampleFeedbacks = getSampleFeedbacks();
  const allFeedbacks = [...savedFeedbacks, ...sampleFeedbacks];

  if (allFeedbacks.length > 0) {
    // Calculate average rating
    const totalRating = allFeedbacks.reduce(
      (sum, feedback) => sum + parseInt(feedback.rating),
      0
    );
    const averageRating = (totalRating / allFeedbacks.length).toFixed(1);

    // Calculate positive percentage (rating >= 4)
    const positiveFeedbacks = allFeedbacks.filter(
      (feedback) => parseInt(feedback.rating) >= 4
    );
    const positivePercentage = Math.round(
      (positiveFeedbacks.length / allFeedbacks.length) * 100
    );

    // Update stats display
    const statValueElements = document.querySelectorAll(".stat-value");
    if (statValueElements.length >= 2) {
      statValueElements[0].textContent = `${averageRating}/5.0`;
      statValueElements[1].textContent = `${positivePercentage}%`;
      statValueElements[0].parentElement.querySelector(
        ".stat-detail"
      ).textContent = `Based on ${allFeedbacks.length} reviews`;
    }
  }
}

// Call initFeedbackStats after everything is loaded
setTimeout(initFeedbackStats, 1000);
