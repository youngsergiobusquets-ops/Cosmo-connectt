// Supabase Configuration
const SUPABASE_URL = 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = 'your-anon-key';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// App Configuration
const APP_CONFIG = {
    apiUrl: 'https://api.cosmoconnect.local',
    appName: 'CosmoConnect',
    location: 'Cosmo City, Johannesburg',
    categories: ['Plumbing', 'Electrical', 'Painting', 'Building', 'Cleaning', 'Landscaping', 'Carpentry', 'HVAC'],
    suburbs: ['Extension 1', 'Extension 2', 'Extension 3', 'Extension 4', 'Central', 'North', 'South'],
    roles: ['customer', 'provider', 'admin']
};

// Lucide Icons Initialization
function initIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// Utility: Generate UUID
function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Utility: Format phone number
function formatPhone(phone) {
    if (phone.startsWith('0')) return '27' + phone.slice(1);
    if (!phone.startsWith('27')) return '27' + phone;
    return phone;
}

// Utility: Toast notifications
function showToast(message, type = 'info', duration = 3000) {
    const toast = document.createElement('div');
    const bgColor = type === 'success' ? 'bg-green-500' : type === 'error' ? 'bg-red-500' : 'bg-blue-500';
    toast.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg fade-in z-50`;
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), duration);
}

// Utility: Local Storage Management
const storage = {
    set: (key, value) => localStorage.setItem(key, JSON.stringify(value)),
    get: (key) => {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    },
    remove: (key) => localStorage.removeItem(key),
    clear: () => localStorage.clear()
};