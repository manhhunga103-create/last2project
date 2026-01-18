// Set up register link click handler
document.addEventListener("DOMContentLoaded", function () {
  const registerLink = document.getElementById("registerlink");
  if (registerLink) {
    registerLink.onclick = (e) => {
      e.preventDefault(); // Prevent default link behavior
      window.location.href = "register.html";
    };
  }
});

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  // Validation
  if (username.trim() === "") {
    alert("Username cannot be empty");
    return;
  }
  if (username.length < 6) {
    alert("Username must be at least 6 characters");
    return;
  }
  if (!/^[a-zA-Z0-9_]+$/.test(username)) {
    alert("Username can only contain letters, numbers, and underscores");
    return;
  }

  if (password.trim() === "") {
    alert("Password cannot be empty");
    return;
  }
  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  // Try both user storage systems for compatibility
  let list = JSON.parse(localStorage.getItem("listuser")) || [];
  let foundUser = list.find(
    (item) => item.username === username && item.password === password
  );

  // Also check new profile system
  if (!foundUser) {
    const profileUsers = JSON.parse(localStorage.getItem("tvsmp_users")) || [];
    foundUser = profileUsers.find(
      (item) => item.username === username && item.password === password
    );
  }

  if (foundUser) {
    // Enhanced user data for profile system
    const userData = {
      username: foundUser.username,
      email: foundUser.email || "",
      displayName: foundUser.displayName || foundUser.username,
      avatarColor: foundUser.avatarColor || "#FFD600",
      lastLogin: new Date().toISOString(),
      loginCount: (foundUser.loginCount || 0) + 1,
      createdAt: foundUser.createdAt || new Date().toISOString(),
      isStaff: foundUser.isStaff || false,
      isDonor: foundUser.isDonor || false,
      emailVerified: foundUser.emailVerified || false,
      minecraftName: foundUser.minecraftName || "",
      discordTag: foundUser.discordTag || "",
    };

    // Save to both systems for compatibility
    localStorage.setItem("currentUser", JSON.stringify(userData));
    localStorage.setItem("tvsmp_current_user", JSON.stringify(userData));

    // Update user list in old system
    const updatedList = list.map((user) => {
      if (user.username === username) {
        return {
          ...user,
          lastLogin: new Date().toISOString(),
          loginCount: (user.loginCount || 0) + 1,
        };
      }
      return user;
    });

    localStorage.setItem("listuser", JSON.stringify(updatedList));

    // Update user list in new system
    const profileUsers = JSON.parse(localStorage.getItem("tvsmp_users")) || [];
    const updatedProfileUsers = profileUsers.map((user) => {
      if (user.username === username) {
        return {
          ...user,
          lastLogin: new Date().toISOString(),
          loginCount: (user.loginCount || 0) + 1,
        };
      }
      return user;
    });

    localStorage.setItem("tvsmp_users", JSON.stringify(updatedProfileUsers));

    alert("Login successful! Redirecting to your profile...");
    setTimeout(() => {
      window.location.href = "profile.html";
    }, 1000);
  } else {
    alert("Login failed. Incorrect username or password");
  }
}

// Optional: Add a "Forgot Password" link
function forgotPassword() {
  alert("Password recovery feature coming soon!");
}

// Keep your existing night sky code
const sky = document.getElementById("sky");
const STAR_COUNT = 200;
const stars = [];

for (let i = 0; i < STAR_COUNT; i++) {
  const star = document.createElement("div");
  star.className = "star";
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  const depth = Math.random();
  star.style.left = x + "px";
  star.style.top = y + "px";
  sky.appendChild(star);
  stars.push({ star, x, y, depth });
}

window.addEventListener("mousemove", (e) => {
  const cx = window.innerWidth / 2;
  const cy = window.innerHeight / 2;
  const dx = (e.clientX - cx) / cx;
  const dy = (e.clientY - cy) / cy;

  stars.forEach((s) => {
    const moveX = dx * 400 * s.depth;
    const moveY = dy * 400 * s.depth;
    s.star.style.transform = `translate(${moveX}px, ${moveY}px)`;
  });
});

document.getElementById("homeTitle").onclick = () => {
  window.location.href = "index.html";
};

const emoji = "🔑";
const canvas = document.createElement("canvas");
canvas.width = 64;
canvas.height = 64;
const ctx = canvas.getContext("2d");
ctx.font = "48px serif";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText(emoji, 32, 32);
const link = document.createElement("link");
link.rel = "icon";
link.href = canvas.toDataURL("image/png");
document.head.appendChild(link);
