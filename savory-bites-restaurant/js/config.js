// ===================================
// EmailJS Configuration
// ===================================
//
// This file loads EmailJS credentials from environment variables.
// To configure:
// 1. Copy .env.example to .env
// 2. Fill in your EmailJS credentials
// 3. Never commit .env to version control
//
// For static hosting (GitHub Pages, Netlify, Vercel):
// Set these as environment variables in your hosting dashboard.
// ===================================

const EMAILJS_CONFIG = (function() {
    // Try to load from environment variables (Vite, Node, etc.)
    const env = typeof process !== 'undefined' && process.env ? process.env : {};
    
    // For static sites without a build step, check for a global ENV object
    const staticEnv = typeof window !== 'undefined' && window.__ENV ? window.__ENV : {};
    
    const publicKey = env.VITE_EMAILJS_PUBLIC_KEY || staticEnv.VITE_EMAILJS_PUBLIC_KEY || '';
    const serviceId = env.VITE_EMAILJS_SERVICE_ID || staticEnv.VITE_EMAILJS_SERVICE_ID || '';
    const templateId = env.VITE_EMAILJS_TEMPLATE_ID || staticEnv.VITE_EMAILJS_TEMPLATE_ID || '';
    
    return {
        publicKey: publicKey,
        serviceId: serviceId,
        templateId: templateId,
        isConfigured: function() {
            return this.publicKey.length > 0 && this.serviceId.length > 0 && this.templateId.length > 0;
        }
    };
})();