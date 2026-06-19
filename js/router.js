// Router - handles navigation between pages
class Router {
    static routes = {};
    static currentView = null;

    static register(path, component) {
        this.routes[path] = component;
    }

    static async navigate(path) {
        const component = this.routes[path];
        if (!component) {
            console.error(`Route not found: ${path}`);
            return;
        }
        
        this.currentView = path;
        const container = document.getElementById('app-container');
        container.innerHTML = '';
        container.appendChild(await component());
        initIcons();
        window.scrollTo(0, 0);
    }
}

// Page Components
const Pages = {
    // Landing Page
    landing: async () => {
        const div = document.createElement('div');
        div.innerHTML = `
            <header class="bg-white shadow-sm sticky top-0 z-50">
                <nav class="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
                    <div class="text-2xl font-bold">
                        <span class="text-gray-900">Cosmo</span><span class="text-blue-600">Connect</span>
                    </div>
                    <div class="space-x-4 flex items-center">
                        <button onclick="Router.navigate('/login')" class="text-gray-600 hover:text-blue-600">Sign In</button>
                        <button onclick="Router.navigate('/register')" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">Sign Up</button>
                    </div>
                </nav>
            </header>

            <section class="max-w-7xl mx-auto px-4 py-16 text-center">
                <h1 class="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                    Find Trusted Local <span class="text-blue-600">Service Providers</span>
                </h1>
                <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                    Connect with verified plumbers, electricians, painters, and more in your neighbourhood. Quality services, just a tap away.
                </p>
                <div class="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto mb-12">
                    <input type="text" id="searchInput" placeholder="What service do you need?" class="flex-1 px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                    <select id="suburbInput" class="px-6 py-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        <option>All Suburbs</option>
                        ${APP_CONFIG.suburbs.map(s => `<option>${s}</option>`).join('')}
                    </select>
                    <button onclick="Router.navigate('/search')" class="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition">Search</button>
                </div>
            </section>

            <section class="max-w-7xl mx-auto px-4 py-16 bg-white">
                <h2 class="text-3xl font-bold text-center mb-12">Service Categories</h2>
                <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
                    ${APP_CONFIG.categories.map(cat => `
                        <div class="bg-gray-50 p-6 rounded-xl text-center hover:shadow-md transition cursor-pointer" onclick="Router.navigate('/search')">
                            <div class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
                                <i data-lucide="briefcase" class="w-8 h-8"></i>
                            </div>
                            <h3 class="font-semibold">${cat}</h3>
                        </div>
                    `).join('')}
                </div>
            </section>

            <footer class="bg-gray-900 text-gray-400 py-12 px-4 mt-16">
                <div class="max-w-7xl mx-auto text-center">
                    <p>&copy; 2026 CosmoConnect. Built for your neighbourhood.</p>
                </div>
            </footer>
        `;
        return div;
    },

    // Login Page
    login: async () => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4">
                <div class="max-w-md w-full">
                    <div class="text-center mb-8">
                        <h1 class="text-3xl font-bold text-gray-900">Cosmo<span class="text-blue-600">Connect</span></h1>
                        <p class="text-gray-600 mt-2">Sign in to your account</p>
                    </div>
                    <form onsubmit="handleLogin(event)" class="bg-white rounded-2xl shadow-lg p-8 space-y-6">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                            <input type="email" id="loginEmail" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@example.com">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <input type="password" id="loginPassword" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••">
                        </div>
                        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">Sign In</button>
                    </form>
                    <p class="text-center text-gray-600 mt-6">Don't have an account? <a onclick="Router.navigate('/register')" class="text-blue-600 font-semibold cursor-pointer hover:underline">Sign up</a></p>
                </div>
            </div>
        `;
        return div;
    },

    // Register Page
    register: async () => {
        const div = document.createElement('div');
        div.innerHTML = `
            <div class="min-h-screen bg-gradient-to-br from-blue-50 to-white flex items-center justify-center px-4 py-8">
                <div class="max-w-md w-full">
                    <div class="text-center mb-8">
                        <h1 class="text-3xl font-bold text-gray-900">Cosmo<span class="text-blue-600">Connect</span></h1>
                        <p class="text-gray-600 mt-2">Create your account</p>
                    </div>
                    <form onsubmit="handleRegister(event)" class="bg-white rounded-2xl shadow-lg p-8 space-y-6">
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                            <input type="text" id="registerName" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="John Doe">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                            <input type="email" id="registerEmail" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="you@example.com">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">Password</label>
                            <input type="password" id="registerPassword" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="••••••••">
                        </div>
                        <div>
                            <label class="block text-sm font-semibold text-gray-700 mb-2">I am a</label>
                            <select id="registerRole" required class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                                <option value="customer">Customer</option>
                                <option value="provider">Service Provider</option>
                            </select>
                        </div>
                        <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">Create Account</button>
                    </form>
                    <p class="text-center text-gray-600 mt-6">Already have an account? <a onclick="Router.navigate('/login')" class="text-blue-600 font-semibold cursor-pointer hover:underline">Sign in</a></p>
                </div>
            </div>
        `;
        return div;
    }
};

// Register routes
Router.register('/', Pages.landing);
Router.register('/login', Pages.login);
Router.register('/register', Pages.register);