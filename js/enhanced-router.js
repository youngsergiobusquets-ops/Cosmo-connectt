// Enhanced Router with page templates
const pageTemplates = {
    '/provider/dashboard': () => import('/pages/provider/dashboard.html'),
    '/provider/profile': () => import('/pages/provider/profile.html'),
    '/provider/services': () => import('/pages/provider/services.html'),
    '/provider/portfolio': () => import('/pages/provider/portfolio.html'),
    '/provider/setup': () => import('/pages/provider/setup.html'),
    '/customer/dashboard': () => import('/pages/customer/dashboard.html'),
    '/customer/search': () => import('/pages/customer/search.html'),
    '/customer/favorites': () => import('/pages/customer/favorites.html'),
    '/customer/jobs': () => import('/pages/customer/jobs.html'),
    '/admin/dashboard': () => import('/pages/admin/dashboard.html'),
    '/admin/moderation': () => import('/pages/admin/moderation.html'),
    '/provider-details': () => import('/pages/provider-details.html')
};

// Enhanced Router navigate function
Router.navigate = async (path) => {
    const template = pageTemplates[path];
    if (!template) {
        console.error(`Template not found for ${path}`);
        return;
    }
    
    try {
        const html = await template();
        const container = document.getElementById('app-container');
        container.innerHTML = html;
        initIcons();
        window.scrollTo(0, 0);
    } catch (error) {
        console.error('Navigation error:', error);
    }
};
