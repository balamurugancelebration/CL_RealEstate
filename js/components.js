/**
 * Component Loader
 * Dynamically loads HTML components into the DOM
 */

const components = {
    header: '/components/header.html',
    footer: '/components/footer.html',
    propertyCard: '/components/property-card.html',
    searchBar: '/components/search-bar.html',
    filterPanel: '/components/filter-panel.html',
    testimonial: '/components/testimonial.html',
    cta: '/components/cta-section.html',
    formField: '/components/form-fields.html'
};

async function loadComponent(selector, componentPath, callback) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        const element = document.querySelector(selector);
        if (element) {
            element.innerHTML = html;
            if (callback) callback(element);
        }
    } catch (error) {
        console.error('Error loading component:', error);
    }
}

async function renderTemplate(templatePath, data) {
    try {
        const response = await fetch(templatePath);
        let html = await response.text();
        
        for (const [key, value] of Object.entries(data)) {
            const regex = new RegExp(`{{${key}}}`, 'g');
            html = html.replace(regex, value);
        }
        
        return html;
    } catch (error) {
        console.error('Error rendering template:', error);
        return '';
    }
}

// Global initialization for components
document.addEventListener('DOMContentLoaded', () => {
    // Note: Common components (header/footer) are now loaded in main.js 
    // to handle dynamic path adjustments for root and subfolders.
});
