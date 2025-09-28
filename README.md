# Taste the Diaspora TO - Website

A modern, static website for Taste the Diaspora TO, a food tour company celebrating African and Caribbean cuisine in Toronto.

## 🌟 Features

- **3-Page Static Site**: Home, Shop, Contact
- **Mobile-First Design**: Responsive and accessible
- **SEO Optimized**: Meta tags, structured data, sitemap
- **Brand-Consistent**: Custom color palette and typography
- **Fast Loading**: Optimized images and minimal JavaScript
- **Netlify Ready**: Configured for easy deployment

## 🎨 Brand Colors

- **Primary (Spicy Orange)**: `#FF6B35`
- **Secondary (Deep Teal)**: `#005F73`
- **Accent (Golden Yellow)**: `#FFD166`
- **Background (Warm White)**: `#FBF7F3`
- **Text (Midnight Navy)**: `#102A43`

## 🔧 Integrations

- **SimplyBook**: Tour booking system
- **PayPal**: Merchandise payments
- **Netlify Forms**: Contact form processing
- **WhatsApp**: Direct messaging
- **Social Media**: Instagram and TikTok links

## 📁 Project Structure

```
/
├── index.html          # Home page
├── shop.html           # Shop page
├── contact.html        # Contact page
├── styles/
│   └── main.css        # Main stylesheet
├── scripts/
│   ├── main.js         # Main JavaScript
│   └── shop.js         # Shop-specific JavaScript
├── assets/
│   └── favicon.ico     # Site favicon
├── netlify.toml        # Netlify configuration
├── _redirects          # Netlify redirects
├── robots.txt          # SEO robots file
├── sitemap.xml         # SEO sitemap
└── README.md           # This file
```

## 🚀 Deployment

### Netlify (Recommended)

1. **Connect Repository**: Link your GitHub repo to Netlify
2. **Configure Build**: 
   - Build command: (leave empty)
   - Publish directory: `/`
3. **Deploy**: Netlify will automatically deploy
4. **Custom Domain**: Add your domain in Netlify settings

### Manual Deployment

1. **Prepare Files**: Download all files
2. **Upload**: Upload to any static hosting service
3. **Configure**: Set up redirects and forms as needed

## 🛠 Development

### Local Development

```bash
# Serve locally with Python
python -m http.server 8000

# Or with Node.js
npx serve .

# Or with PHP
php -S localhost:8000
```

### Testing

- **Accessibility**: Test with screen readers
- **Performance**: Use Lighthouse for optimization
- **Mobile**: Test on various devices
- **Forms**: Test contact form submission
- **Integrations**: Verify PayPal and SimplyBook links

## 📱 Features by Page

### Home Page (`index.html`)
- Hero section with call-to-action
- Tour offerings with pricing
- About section with brand story
- Photo gallery
- FAQ section
- Social proof and testimonials

### Shop Page (`shop.html`)
- Product catalog (T-shirt, Tote bag)
- Size selection for apparel
- PayPal integration for payments
- Shipping and return information
- Product feature highlights

### Contact Page (`contact.html`)
- Netlify-powered contact form
- Multiple contact methods
- WhatsApp integration
- Social media links
- Meeting location information

## 🔍 SEO Features

- **Meta Tags**: Title, description, Open Graph
- **Structured Data**: JSON-LD for rich snippets
- **Sitemap**: XML sitemap for search engines
- **Robots.txt**: Search engine directives
- **Performance**: Fast loading times
- **Mobile-Friendly**: Responsive design
- **Accessibility**: WCAG compliant

## 📊 Analytics Setup

### Google Analytics 4

1. **Create GA4 Property**: Set up in Google Analytics
2. **Add Tracking Code**: Insert GA4 tag in HTML head
3. **Configure Events**: Custom events are already tracked

### Google Search Console

1. **Verify Ownership**: Add site to Search Console
2. **Submit Sitemap**: Upload `/sitemap.xml`
3. **Monitor Performance**: Track search visibility

## 🎯 Marketing Integration

### Social Media
- Instagram: `@tastethediasporato`
- TikTok: `@tastethediasporato`
- WhatsApp: `+1 289-931-1324`

### Booking Integration
- SimplyBook: `https://tastethediasporato.simplybook.me/v2/`

### Payment Processing
- PayPal: Business account required
- Update button IDs in shop.html

## 🔧 Customization

### Brand Updates
1. **Colors**: Modify CSS variables in `styles/main.css`
2. **Fonts**: Update Google Fonts links in HTML
3. **Logo**: Replace placeholder text with actual logo
4. **Images**: Update Unsplash URLs with brand photos

### Content Updates
1. **Tours**: Modify tour information in `index.html`
2. **Products**: Update product details in `shop.html`
3. **Contact**: Change contact information across all pages
4. **SEO**: Update meta tags and structured data

## 📞 Support

For technical support or customization:
- Email: `tastethediasporato@gmail.com`
- Phone: `+1 289-931-1324`
- WhatsApp: Available for quick questions

## 📄 License

This website is custom-built for Taste the Diaspora TO. All rights reserved.

---

**Built with ❤️ for Toronto's vibrant food culture**