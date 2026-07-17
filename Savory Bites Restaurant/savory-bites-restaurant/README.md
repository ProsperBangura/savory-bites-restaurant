# Savory Bites Restaurant

**Project Name:** Savory Bites Restaurant  
**Developer:** Mohamed Bangura  
**Role:** Frontend Developer  
**Technologies:** HTML5, CSS3, JavaScript, EmailJS  
**Project Category:** Frontend Portfolio Website  

## Project Description

A modern, responsive restaurant website built as a professional frontend portfolio project. The website features multiple pages, interactive elements, and email integration for customer inquiries.

---

## Features

### ✅ Completed Phases

**Phase 1: Project Planning & Setup**
- Project folder structure
- Development environment preparation
- Brand planning and documentation

**Phase 2: HTML Structure Development**
- 5 HTML pages (index, about, menu, gallery, contact)
- Semantic HTML5 markup
- Navigation system
- Footer structure

**Phase 3: CSS Design & Layout**
- Professional CSS styling
- Brand color system (Dark Green #2E7D32, Gold #FFC107)
- Typography system (Poppins & Open Sans)
- Card components and layouts
- Professional footer design

**Phase 4: Responsive Design**
- Mobile-first responsive design
- Tablet and desktop breakpoints
- Flexible grid layouts
- Mobile navigation

**Phase 5: JavaScript Interactions**
- Mobile menu toggle
- Smooth scrolling
- Back-to-top button
- Image hover effects
- Form validation
- Fade-in animations

**Phase 6: Content & Professional Touch**
- Enhanced content throughout
- SVG logo implementation
- Social media icons
- SEO meta tags
- Open Graph integration

**Final Phase: Pre-Deployment**
- EmailJS integration for contact form
- Form validation and user feedback
- Performance optimizations
- Final testing and polish

---

## Project Structure

```
savory-bites-restaurant/
│
├── index.html          # Home page with hero, featured dishes, testimonials
├── about.html          # About page with story, mission, vision, chefs
├── menu.html           # Menu page with categories (Breakfast, Lunch, Dinner, Drinks, Desserts)
├── gallery.html        # Photo gallery sections
├── contact.html        # Contact page with form and information
│
├── css/
│   ├── style.css       # Main stylesheet
│   └── responsive.css  # Responsive design media queries
│
├── js/
│   └── main.js         # JavaScript interactions and EmailJS integration
│
├── images/
│   ├── logo/           # Logo images
│   ├── hero/           # Hero section images
│   ├── menu/           # Menu item images
│   ├── gallery/        # Gallery photos
│   └── chefs/          # Chef profile photos
│
└── README.md           # Project documentation
```

---

## Brand Identity

### Colors
- **Primary:** Dark Green (#2E7D32) - Freshness, nature, trust
- **Secondary:** Gold (#FFC107) - Premium quality and elegance
- **Background:** White (#FFFFFF)
- **Text:** Dark Gray (#333333)

### Typography
- **Headings:** Poppins (Google Fonts)
- **Body:** Open Sans (Google Fonts)

### Design Style
- Modern and clean
- Professional appearance
- Food-focused design
- Welcoming atmosphere

---

## Pages Overview

### 1. Home Page (index.html)
- Hero section with call-to-action
- Featured dishes showcase
- Why Choose Us section
- Customer testimonials
- Reservation CTA

### 2. About Page (about.html)
- Restaurant story and history
- Mission and vision statements
- Chef profiles
- Gallery preview

### 3. Menu Page (menu.html)
- Breakfast items
- Lunch items
- Dinner items
- Drinks selection
- Desserts

### 4. Gallery Page (gallery.html)
- Food gallery
- Restaurant interior
- Chefs gallery
- Customer experience
- Outdoor seating

### 5. Contact Page (contact.html)
- Contact information
- Contact form with EmailJS integration
- Map placeholder
- Opening hours

---

## Key Features

### Interactive Elements
- ✅ Mobile-responsive navigation with hamburger menu
- ✅ Smooth scrolling navigation
- ✅ Back-to-top button
- ✅ Image hover effects
- ✅ Fade-in animations on scroll
- ✅ Form validation with real-time feedback
- ✅ EmailJS integration for contact form

### SEO Implementation
- ✅ Meta descriptions on all pages
- ✅ Open Graph tags for social sharing
- ✅ Semantic HTML structure
- ✅ Alt text for all images
- ✅ Proper heading hierarchy

### Performance
- ✅ CSS custom properties for maintainability
- ✅ Lazy loading for images
- ✅ Optimized media queries
- ✅ Minimal external dependencies

---

## Contact Form Integration

The contact form uses **EmailJS** to send messages directly to the restaurant owner.

**Form Fields:**
- Full Name (required)
- Email Address (required)
- Phone Number (required)
- Meal Request / Order Details (required)
- Message (required)

**Email Delivery:**
- Recipient: prosperbangura9@gmail.com
- Secure integration via EmailJS public key
- No email addresses exposed in source code

---

## Setup Instructions

### 1. Clone or Download
```bash
git clone <repository-url>
cd savory-bites-restaurant
```

### 2. Open in Browser
Open `index.html` in any modern web browser, or use a local server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve
```

### 3. Configure Contact Form Email (EmailJS)

The contact form uses **EmailJS** to send customer messages to the restaurant owner.  
Credentials are loaded from **environment variables** — never hardcoded.

#### Step 1: Create an EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/) and create a free account
2. Select an email service (Gmail, Outlook, etc.) — follow their connection wizard

#### Step 2: Create an Email Template
1. In the EmailJS dashboard, go to **Email Templates** → **Create New Template**
2. Set the template subject, e.g.: `New Order from {{from_name}}`
3. Add these template variables (use the `{{variable}}` syntax):
   - `{{from_name}}` — Customer's full name
   - `{{from_email}}` — Customer's email address
   - `{{phone}}` — Customer's phone number
   - `{{meal_request}}` — Ordered meal details
   - `{{message}}` — Customer's message
   - `{{submission_date}}` — Date/time of submission
4. Set the **To Email** to: `prosperbangura9@gmail.com`
5. Save the template

#### Step 3: Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

Then fill in your credentials:
```env
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
```

#### Step 4: Deployment Configuration
For **static hosting** (GitHub Pages, Netlify, Vercel), set these as environment variables in your hosting dashboard:

| Variable | Description |
|----------|-------------|
| `VITE_EMAILJS_PUBLIC_KEY` | Your EmailJS public key |
| `VITE_EMAILJS_SERVICE_ID` | Your EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Your EmailJS template ID |

**Security note:** These variables are never committed to version control.  
The `.env` file is listed in `.gitignore`. Only `.env.example` (with placeholder values) is committed.

### 4. Add Images (Optional)
Replace placeholder images in the `images/` folder with actual restaurant photos:
- images/logo/ - Restaurant logo
- images/hero/ - Hero background image
- images/menu/ - Food photography
- images/gallery/ - Gallery photos
- images/chefs/ - Chef photos

---

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## Deployment

The website is ready for deployment to:

- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Any static hosting service**

Simply upload all files maintaining the folder structure.

---

## Developer Notes

**Developer:** Mohamed Bangura  
**Email:** prosperbangura9@gmail.com  
**GitHub:** [Your GitHub Profile]  
**Portfolio:** [Your Portfolio URL]

### Skills Demonstrated
- HTML5 semantic markup
- CSS3 (Flexbox, Grid, Custom Properties)
- JavaScript (ES6+, DOM manipulation)
- Responsive web design
- Form validation
- Email integration (EmailJS)
- SEO best practices
- Version control (Git)

---

## License

© 2024 Mohamed Bangura - Savory Bites Restaurant. All rights reserved.

This project was created as a portfolio piece and may be used for educational purposes.

---

## Status

✅ **Project Complete and Ready for Deployment**

All features implemented and tested. Ready to showcase in portfolio.