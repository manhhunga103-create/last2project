// profile.js - Profile page functionality
document.addEventListener('DOMContentLoaded', function() {
    loadProfile();
});

function loadProfile() {
    const profileContent = document.getElementById('profileContent');
    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || 
                       JSON.parse(localStorage.getItem("tvsmp_current_user"));

    if (!currentUser) {
        profileContent.innerHTML = `
            <div class="login-required">
                <h2>⚠️ LOGIN REQUIRED</h2>
                <p>You need to login to view your profile!</p>
                <a href="login.html" class="profile-btn primary">Go to Login</a>
            </div>
        `;
        return;
    }

    const displayName = currentUser.displayName || currentUser.username;
    const firstLetter = displayName.charAt(0).toUpperCase();
    const avatarColor = currentUser.avatarColor || '#9fe870';
    const joinDate = currentUser.joinDate || new Date().toLocaleDateString();
    const stats = currentUser.stats || {
        playTime: "85h 30m",
        achievements: 24,
        level: 42,
        rank: "VIP"
    };

    profileContent.innerHTML = `
        <div class="profile-card">
            <div class="profile-header">
                <div class="avatar-container">
                    <div class="avatar" style="background: ${avatarColor};" id="userAvatar">
                        ${firstLetter}
                    </div>
                    <div class="edit-avatar" onclick="openAvatarModal()">
                        <i class="fas fa-paint-brush"></i>
                    </div>
                </div>
                <div class="profile-info">
                    <h2 class="profile-name">${displayName}</h2>
                    <div class="join-date">Joined: ${joinDate}</div>
                    <div class="profile-stats">
                        <div class="stat">
                            <i class="fas fa-crown"></i>
                            ${stats.rank}
                        </div>
                        <div class="stat">
                            <i class="fas fa-star"></i>
                            Level ${stats.level}
                        </div>
                        <div class="stat">
                            <i class="fas fa-trophy"></i>
                            ${stats.achievements} Achievements
                        </div>
                    </div>
                </div>
            </div>

            <div class="profile-section">
                <h3 class="section-title">
                    <i class="fas fa-chart-line"></i>
                    ACTIVITY STATS
                </h3>
                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-value">${stats.playTime}</div>
                        <div class="stat-label">Total Playtime</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${stats.achievements}</div>
                        <div class="stat-label">Achievements</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">${stats.level}</div>
                        <div class="stat-label">Player Level</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-value">#1</div>
                        <div class="stat-label">Best Rank</div>
                    </div>
                </div>
            </div>

            <div class="profile-section">
                <h3 class="section-title">
                    <i class="fas fa-chess-knight"></i>
                    RECENT ACTIVITY
                </h3>
                <p style="color: #000000; text-align: center; padding: 20px;">
                    Coming soon! Activity tracking will be available in the next update.
                </p>
            </div>

            <div class="profile-actions">
                <button class="profile-btn secondary" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i>
                    LOGOUT
                </button>
                <button class="profile-btn primary" onclick="goHome()">
                    <i class="fas fa-home"></i>
                    BACK TO HOME
                </button>
            </div>
        </div>
    `;
}

function openAvatarModal() {
    const modal = document.getElementById('avatarModal');
    const colorPicker = document.getElementById('colorPicker');
    
    // Define color options
    const colors = [
        '#9fe870', '#6a5acd', '#00bfff', '#ff6b6b', '#ff8e53',
        '#7b68ee', '#1ecfff', '#ff8a8a', '#ffa971', '#4caf50',
        '#2196f3', '#ff9800', '#9c27b0', '#009688', '#795548'
    ];
    
    colorPicker.innerHTML = '';
    colors.forEach(color => {
        const colorOption = document.createElement('div');
        colorOption.className = 'color-option';
        colorOption.style.background = color;
        colorOption.onclick = () => selectColor(color, colorOption);
        
        // Check if this is current color
        const currentUser = JSON.parse(localStorage.getItem("currentUser")) || 
                           JSON.parse(localStorage.getItem("tvsmp_current_user"));
        if (currentUser && currentUser.avatarColor === color) {
            colorOption.classList.add('selected');
        }
        
        colorPicker.appendChild(colorOption);
    });
    
    modal.classList.add('active');
}

function selectColor(color, element) {
    // Remove selected class from all options
    document.querySelectorAll('.color-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // Add selected class to clicked option
    element.classList.add('selected');
    
    // Store selected color
    window.selectedAvatarColor = color;
}

function closeModal() {
    const modal = document.getElementById('avatarModal');
    modal.classList.remove('active');
    window.selectedAvatarColor = null;
}

function saveAvatarColor() {
    if (!window.selectedAvatarColor) {
        alert('Please select a color first!');
        return;
    }
    
    const currentUser = JSON.parse(localStorage.getItem("currentUser")) || 
                       JSON.parse(localStorage.getItem("tvsmp_current_user"));
    
    if (currentUser) {
        currentUser.avatarColor = window.selectedAvatarColor;
        localStorage.setItem("currentUser", JSON.stringify(currentUser));
        localStorage.setItem("tvsmp_current_user", JSON.stringify(currentUser));
        
        // Update avatar display
        const avatar = document.getElementById('userAvatar');
        if (avatar) {
            avatar.style.background = window.selectedAvatarColor;
        }
        
        closeModal();
        showToast('Avatar color updated!', 'success');
    }
}

function logout() {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("tvsmp_current_user");
    showToast('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 1000);
}

function goHome() {
    window.location.href = 'index.html';
}

function showToast(message, type = 'success') {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
        <span class="toast-icon">${type === 'success' ? '✅' : '⚠️'}</span>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add to body
    document.body.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 3000);
}

// Add CSS for toast notifications if not already present
if (!document.querySelector('style#toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
        .toast-notification {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(33, 33, 33, 0.95);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            border-left: 6px solid #4caf50;
            display: flex;
            align-items: center;
            gap: 15px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            backdrop-filter: blur(10px);
        }
        
        .toast-notification.success {
            border-left-color: #4caf50;
        }
        
        .toast-notification.error {
            border-left-color: #ff6b6b;
        }
        
        .toast-icon {
            font-size: 20px;
        }
        
        .toast-close {
            background: none;
            border: none;
            color: white;
            font-size: 24px;
            cursor: pointer;
            padding: 0;
            margin: 0;
            opacity: 0.7;
            transition: opacity 0.3s;
        }
        
        .toast-close:hover {
            opacity: 1;
        }
        
        @keyframes slideIn {
            from {
                transform: translateX(-50%) translateY(100px);
                opacity: 0;
            }
            to {
                transform: translateX(-50%) translateY(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
}