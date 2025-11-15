/**
 * Authentication Module
 * Handles user login, registration, and session management
 */

let isLoginMode = true;

/**
 * Toggle between login and registration modes
 */
function toggleAuthMode(event) {
    event.preventDefault();
    isLoginMode = !isLoginMode;
    
    const authTitle = document.getElementById('authTitle');
    const toggleText = document.getElementById('toggleText');
    const toggleLink = document.getElementById('toggleLink');
    const authMode = document.getElementById('authMode');
    const submitBtn = document.querySelector('#authForm button[type="submit"]');

    if (isLoginMode) {
        authTitle.textContent = 'Login';
        toggleText.textContent = '¿No tienes cuenta?';
        toggleLink.textContent = 'Registrarse';
        authMode.value = 'login';
        submitBtn.textContent = 'Entrar';
    } else {
        authTitle.textContent = 'Registro';
        toggleText.textContent = '¿Ya tienes cuenta?';
        toggleLink.textContent = 'Login';
        authMode.value = 'register';
        submitBtn.textContent = 'Registrarse';
    }
}

/**
 * Handle authentication form submission
 */
async function handleAuth(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const authMode = document.getElementById('authMode').value;

    if (!username || !password) {
        showToast('Por favor completa todos los campos', 'error');
        return;
    }

    if (password.length < 3) {
        showToast('La contraseña debe tener al menos 3 caracteres', 'error');
        return;
    }

    try {
        let response;
        
        if (authMode === 'login') {
            response = await api.login(username, password);
            
            if (response.access_token) {
                // Store user info
                localStorage.setItem('username', response.user.username);
                localStorage.setItem('role', response.user.role);
                localStorage.setItem('user_id', response.user.id);
                
                showToast(`¡Bienvenido ${response.user.username}!`, 'success');
                updateNavbar();
                showSection('home');
                
                // Reset form
                document.getElementById('authForm').reset();
            }
        } else {
            response = await api.register(username, password, 'user');
            
            showToast('¡Registro exitoso! Por favor inicia sesión.', 'success');
            
            // Switch to login mode
            isLoginMode = true;
            toggleAuthMode({ preventDefault: () => {} });
            
            // Clear form
            document.getElementById('authForm').reset();
        }
    } catch (error) {
        const errorMessage = error.message || 'Error de autenticación';
        showToast(errorMessage, 'error');
        console.error('Auth error:', error);
    }
}

/**
 * Logout user
 */
function logout() {
    if (confirm('¿Estás seguro de que deseas cerrar sesión?')) {
        // Clear localStorage
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        localStorage.removeItem('role');
        localStorage.removeItem('user_id');
        
        // Clear API token
        api.clearToken();
        
        // Update UI
        updateNavbar();
        showSection('home');
        
        showToast('Sesión cerrada exitosamente', 'success');
    }
}

/**
 * Check if user is authenticated
 */
function isAuthenticated() {
    return !!localStorage.getItem('token');
}

/**
 * Check if user is admin
 */
function isAdmin() {
    return localStorage.getItem('role') === 'admin';
}

/**
 * Get current user info
 */
function getCurrentUser() {
    return {
        username: localStorage.getItem('username'),
        role: localStorage.getItem('role'),
        id: localStorage.getItem('user_id'),
        token: localStorage.getItem('token')
    };
}

/**
 * Update navbar based on authentication status
 */
function updateNavbar() {
    const loginBtn = document.getElementById('loginBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const adminLink = document.getElementById('adminLink');
    const addSeriesBtn = document.getElementById('addSeriesBtn');

    if (isAuthenticated()) {
        loginBtn.style.display = 'none';
        logoutBtn.style.display = 'block';
        
        if (isAdmin()) {
            adminLink.style.display = 'block';
            addSeriesBtn.style.display = 'block';
        } else {
            adminLink.style.display = 'none';
            addSeriesBtn.style.display = 'none';
        }
    } else {
        loginBtn.style.display = 'block';
        logoutBtn.style.display = 'none';
        adminLink.style.display = 'none';
        addSeriesBtn.style.display = 'none';
    }
}

/**
 * Initialize authentication on page load
 */
function initAuth() {
    // Restore token from localStorage
    const token = localStorage.getItem('token');
    if (token) {
        api.setToken(token);
    }
    
    // Update navbar
    updateNavbar();
    
    // Reset form
    isLoginMode = true;
    document.getElementById('authForm').reset();
}
