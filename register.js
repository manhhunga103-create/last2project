// register.js - Register page functionality

// CAPTCHA variables
let captchaText = '';

// Initialize CAPTCHA when page loads
window.addEventListener('DOMContentLoaded', function() {
    drawCaptcha();
    setupFormValidation();
});

// Draw CAPTCHA function
function drawCaptcha() {
    const canvas = document.getElementById('captcha');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Generate random CAPTCHA text (5 characters)
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    captchaText = '';
    for (let i = 0; i < 5; i++) {
        captchaText += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    // Draw background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw random lines for noise
    for (let i = 0; i < 20; i++) {
        ctx.beginPath();
        ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
        ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`;
        ctx.stroke();
    }
    
    // Draw CAPTCHA text with distortion
    ctx.font = 'bold 30px "Pixelify Sans"';
    ctx.fillStyle = '#000000';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    for (let i = 0; i < captchaText.length; i++) {
        // Add slight distortion to each character
        const x = 30 + i * 30;
        const y = 25;
        const rotation = (Math.random() - 0.5) * 0.5;
        
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rotation);
        ctx.fillText(captchaText[i], 0, 0);
        ctx.restore();
    }
}

// Show/Hide password function
function changetype() {
    const passwordInput = document.getElementById('password');
    const typechangeButton = document.getElementById('typechange');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        typechangeButton.textContent = 'Hide Password';
    } else {
        passwordInput.type = 'password';
        typechangeButton.textContent = 'Show Password';
    }
}

// Setup form validation
function setupFormValidation() {
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const captchaInput = document.getElementById('captchaText');
    
    // Add input event listeners
    usernameInput.addEventListener('input', validateUsername);
    passwordInput.addEventListener('input', validatePassword);
    captchaInput.addEventListener('input', validateCaptcha);
    
    // Add focus/blur effects
    [usernameInput, passwordInput, captchaInput].forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
            validateField(this);
        });
    });
}

// Validate username
function validateUsername() {
    const username = document.getElementById('username').value.trim();
    const usernameForm = document.querySelector('.usernameform');
    
    if (username.length === 0) {
        setFormError(usernameForm, 'Username is required');
        return false;
    }
    
    if (username.length < 3) {
        setFormError(usernameForm, 'Username must be at least 3 characters');
        return false;
    }
    
    if (username.length > 20) {
        setFormError(usernameForm, 'Username must be less than 20 characters');
        return false;
    }
    
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        setFormError(usernameForm, 'Username can only contain letters, numbers, and underscores');
        return false;
    }
    
    clearFormError(usernameForm);
    return true;
}

// Validate password
function validatePassword() {
    const password = document.getElementById('password').value;
    const passwordForm = document.querySelector('.passwordform');
    
    if (password.length === 0) {
        setFormError(passwordForm, 'Password is required');
        return false;
    }
    
    if (password.length < 6) {
        setFormError(passwordForm, 'Password must be at least 6 characters');
        return false;
    }
    
    if (password.length > 50) {
        setFormError(passwordForm, 'Password is too long');
        return false;
    }
    
    clearFormError(passwordForm);
    return true;
}

// Validate CAPTCHA
function validateCaptcha() {
    const captcha = document.getElementById('captchaText').value.trim();
    const captchaForm = document.querySelector('.captcha');
    
    if (captcha.length === 0) {
        setFormError(captchaForm, 'CAPTCHA is required');
        return false;
    }
    
    if (captcha.toUpperCase() !== captchaText.toUpperCase()) {
        setFormError(captchaForm, 'CAPTCHA does not match');
        return false;
    }
    
    clearFormError(captchaForm);
    return true;
}

// Validate individual field
function validateField(field) {
    switch(field.id) {
        case 'username':
            return validateUsername();
        case 'password':
            return validatePassword();
        case 'captchaText':
            return validateCaptcha();
        default:
            return true;
    }
}

// Set form error
function setFormError(formElement, message) {
    // Remove any existing error message
    const existingError = formElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorMessage = document.createElement('div');
    errorMessage.className = 'error-message';
    errorMessage.textContent = message;
    errorMessage.style.color = '#ff6b6b';
    errorMessage.style.fontSize = '14px';
    errorMessage.style.marginTop = '5px';
    errorMessage.style.fontFamily = '"Pixelify Sans", sans-serif';
    
    formElement.appendChild(errorMessage);
    
    // Add error class to input
    const input = formElement.querySelector('input');
    if (input) {
        input.style.borderColor = '#ff6b6b';
    }
}

// Clear form error
function clearFormError(formElement) {
    // Remove error message
    const existingError = formElement.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Reset input border
    const input = formElement.querySelector('input');
    if (input) {
        input.style.borderColor = '#000000';
    }
}

// Register function
function register() {
    // Validate all fields
    const isUsernameValid = validateUsername();
    const isPasswordValid = validatePassword();
    const isCaptchaValid = validateCaptcha();
    
    if (!isUsernameValid || !isPasswordValid || !isCaptchaValid) {
        showToast('Please fix all errors before registering', 'error');
        return;
    }
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    
    // Check if username already exists
    const existingUsers = JSON.parse(localStorage.getItem('tvsmp_users')) || [];
    const userExists = existingUsers.some(user => user.username.toLowerCase() === username.toLowerCase());
    
    if (userExists) {
        showToast('Username already exists! Please choose a different one.', 'error');
        return;
    }
    
    // Create new user object
    const newUser = {
        id: Date.now(),
        username: username,
        password: password, // In real app, this should be hashed
        displayName: username,
        avatarColor: '#9fe870',
        joinDate: new Date().toLocaleDateString(),
        stats: {
            playTime: "0h 0m",
            achievements: 0,
            level: 1,
            rank: "New Player"
        },
        createdAt: new Date().toISOString()
    };
    
    // Save user to localStorage
    existingUsers.push(newUser);
    localStorage.setItem('tvsmp_users', JSON.stringify(existingUsers));
    
    // Auto-login the new user
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    localStorage.setItem('tvsmp_current_user', JSON.stringify(newUser));
    
    // Show success message
    showToast('Registration successful! Redirecting to profile...', 'success');
    
    // Redirect to profile page after 2 seconds
    setTimeout(() => {
        window.location.href = 'profile.html';
    }, 2000);
}

// Show toast notification
function showToast(message, type = 'success') {
    // Remove existing toast
    const existingToast = document.querySelector('.toast-notification');
    if (existingToast) {
        existingToast.remove();
    }
    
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
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideOut 0.3s ease forwards';
            setTimeout(() => {
                if (toast.parentElement) {
                    toast.remove();
                }
            }, 300);
        }
    }, 5000);
}

// Add CSS for error messages if not already present
if (!document.querySelector('style#form-error-styles')) {
    const style = document.createElement('style');
    style.id = 'form-error-styles';
    style.textContent = `
        .error-message {
            color: #ff6b6b !important;
            font-size: 14px !important;
            margin-top: 5px !important;
            font-family: "Pixelify Sans", sans-serif !important;
            font-weight: 600 !important;
        }
        
        .focused label {
            color: #6a5acd !important;
            transform: translateY(-2px);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);
}