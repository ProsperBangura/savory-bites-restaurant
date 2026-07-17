// ===================================
// EmailJS Configuration
// ===================================
//
// This file contains the EmailJS credentials for the contact form.
// For production deployment, set these as environment variables
// in your hosting dashboard (Netlify, Vercel, etc.).
//
// For local development, the values are set directly below.
// ===================================

const EMAILJS_CONFIG = (function() {
    // Try to load from environment variables first (for build tools / hosting)
    const env = typeof process !== 'undefined' && process.env ? process.env : {};
    const staticEnv = typeof window !== 'undefined' && window.__ENV ? window.__ENV : {};
    
    // Fallback to hardcoded values for static site (no build step)
    const publicKey = env.VITE_EMAILJS_PUBLIC_KEY || staticEnv.VITE_EMAILJS_PUBLIC_KEY || 'xK28pkxICUIBvzdcd';
    const serviceId = env.VITE_EMAILJS_SERVICE_ID || staticEnv.VITE_EMAILJS_SERVICE_ID || 'service_bbkdqrh';
    const templateId = env.VITE_EMAILJS_TEMPLATE_ID || staticEnv.VITE_EMAILJS_TEMPLATE_ID || 'template_2g2yt25';
    
    return {
        publicKey: publicKey,
        serviceId: serviceId,
        templateId: templateId,
        isConfigured: function() {
            return this.publicKey.length > 0 && this.serviceId.length > 0 && this.templateId.length > 0;
        }
    };
})();