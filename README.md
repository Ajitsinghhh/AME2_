# AME Entrance Exam Website - Redesign

A modern, responsive redesign of the AME (Aircraft Maintenance Engineering) Entrance Exam website with improved UX, beautiful UI, and enhanced functionality.

## Features

- 🎨 **Modern Design**: Clean, aviation-themed design with smooth animations
- 📱 **Fully Responsive**: Works perfectly on all devices (desktop, tablet, mobile)
- ⚡ **Fast & Lightweight**: Optimized for performance
- 🎯 **User-Friendly**: Intuitive navigation and clear call-to-actions
- 📝 **Interactive Forms**: Application and contact forms with validation
- ❓ **FAQ Accordion**: Expandable FAQ section for better UX
- 🎭 **Smooth Animations**: Scroll-triggered animations and transitions
- 🌐 **SEO Friendly**: Semantic HTML structure

## File Structure

```
ARM2/
├── index.html      # Main HTML file
├── styles.css      # All CSS styles
├── script.js       # JavaScript functionality
└── README.md       # This file
```

## Setup Instructions

### Option 1: Direct Browser Opening
1. Simply open `index.html` in any modern web browser
2. No server required for basic functionality

### Option 2: Local Development Server (Recommended)

#### Using Python:
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

#### Using Node.js (http-server):
```bash
# Install http-server globally
npm install -g http-server

# Run server
http-server -p 8000
```

#### Using PHP:
```bash
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## Sections

1. **Hero Section**: Eye-catching landing area with key statistics
2. **Quick Apply Form**: Prominent application form for easy access
3. **About Section**: Information about AME and career paths
4. **Courses Section**: Detailed course information cards
5. **Mission Section**: Three-step mission statement
6. **Rank Table**: AIR-based college allotment information
7. **Testimonials**: Student success stories
8. **FAQ Section**: Expandable frequently asked questions
9. **Contact Section**: Contact form and information
10. **Footer**: Site links and copyright information

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0066cc;
    --secondary-color: #00a8e8;
    --accent-color: #ff6b35;
    /* ... more variables */
}
```

### Content
- Edit text content directly in `index.html`
- Modify form fields in the HTML form sections
- Update contact information in the footer and contact section

### Styling
- All styles are in `styles.css`
- Responsive breakpoints are defined in media queries
- Animation timings can be adjusted in CSS transitions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Form Integration

Currently, forms use client-side validation and console logging. To integrate with a backend:

1. Update the form submission handlers in `script.js`
2. Replace the `console.log` statements with actual API calls
3. Add proper error handling and loading states

Example backend integration:
```javascript
fetch('/api/apply', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
.then(response => response.json())
.then(data => {
    showSuccessModal();
})
.catch(error => {
    alert('Error submitting form. Please try again.');
});
```

## Performance Tips

- Images: Optimize any images you add (use WebP format when possible)
- Fonts: Google Fonts are loaded from CDN (already optimized)
- Minification: Consider minifying CSS and JS for production
- Caching: Add appropriate cache headers for static assets

## Future Enhancements

- [ ] Backend form submission integration
- [ ] Image optimization and lazy loading
- [ ] Analytics integration
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Progressive Web App (PWA) features

## License

This is a redesign project. All content and branding belong to the original website owners.

## Contact

For questions or support regarding this redesign, please contact the development team.

---

**Note**: This is a frontend redesign. Backend integration for form submissions needs to be implemented separately based on your server setup.

