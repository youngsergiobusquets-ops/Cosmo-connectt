// Main App Initialization
let currentUser = null;
let currentProfile = null;

// Authentication Handlers
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    try {
        const user = await Auth.login(email, password);
        currentUser = user;
        const profile = await Auth.getProfile(user.id);
        currentProfile = profile;
        
        // Route to appropriate dashboard
        if (profile.role === 'provider') {
            Router.navigate('/provider/dashboard');
        } else if (profile.role === 'admin') {
            Router.navigate('/admin/dashboard');
        } else {
            Router.navigate('/customer/dashboard');
        }
    } catch (error) {
        console.error('Login error:', error);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const fullName = document.getElementById('registerName').value;
    const role = document.getElementById('registerRole').value;
    
    try {
        const user = await Auth.register(email, password, role, fullName);
        currentUser = user;
        currentProfile = await Auth.getProfile(user.id);
        
        if (role === 'provider') {
            Router.navigate('/provider/setup');
        } else {
            Router.navigate('/customer/dashboard');
        }
    } catch (error) {
        console.error('Registration error:', error);
    }
}

async function handleLogout() {
    await Auth.logout();
    currentUser = null;
    currentProfile = null;
    Router.navigate('/');
}

// Initialize App
async function initApp() {
    // Check authentication state
    const auth = await checkAuthState();
    if (auth) {
        currentUser = auth.user;
        currentProfile = auth.profile;
        
        // Route based on role
        if (currentProfile.role === 'provider') {
            Router.navigate('/provider/dashboard');
        } else if (currentProfile.role === 'admin') {
            Router.navigate('/admin/dashboard');
        } else {
            Router.navigate('/customer/dashboard');
        }
    } else {
        Router.navigate('/');
    }
}

// Start the app
window.addEventListener('DOMContentLoaded', () => {
    initIcons();
    initApp();
});

// Make functions globally available
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleLogout = handleLogout;
window.Router = Router;
window.Auth = Auth;
window.DB = DB;