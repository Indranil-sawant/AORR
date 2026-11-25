# AORR Jewels • Shraddha Kaluskar — Luxury Imitation Jewellery Boutique
## Technical Architecture, Design Strategy & Implementation Documentation

---

## 1. Project Overview

**Brand Name:** Shraddha Kaluskar • Haute Imitation Jewellery (AORR Jewels)  
**Parent Entity:** AORR Global Enterprise  
**Boutique Director & Curator:** Shraddha Kaluskar  
**Contact Numbers:** +91 8975218910 / +91 8149882453  
**Corporate Headquarters:** 49/1/1, 1st Floor, Shri Hari Krupa, Ganesh Colony, Kothrud, Pune, Maharashtra – 411038 India  
**Web Endpoint:** `https://www.aorr.in/jewellery.html`  
**Core Mission:** Deliver a high-end, editorial boutique experience for luxury imitation jewellery that feels indistinguishable from royal fine jewellery, while maintaining an independent visual identity from AORR's corporate trade verticals.

---

## 2. Design Strategy & Visual Identity

### 2.1 Color Palette
- **Champagne Gold (`#C5A059` & `#9B7B3B`):** Warm, refined metallic gold evoking vintage Kundan filigree and polished brass settings without cheap neon saturation.
- **Pearl Ivory & Warm Alabaster (`#FAF7F2` & `#FDFBF7`):** Clean, spacious editorial background that reflects light and highlights jewellery silhouettes.
- **Deep Espresso Charcoal (`#221E1C`):** Luxurious softer alternative to harsh pure black for typography.
- **Rose Gold (`#C48E7E`):** Delicate romantic accent for contemporary pieces.
- **Gold Filigree Borders (`rgba(197, 160, 89, 0.28)`): Subtle framing lines evoking fine jewellery display cases.

### 2.2 Typography Hierarchy
- **Primary Serif:** `'Cormorant Garamond', Georgia, serif` — Editorial elegance, used for titles and quotes.
- **Display Caps:** `'Cinzel', 'Playfair Display', serif` — Regal Roman proportions for category badges and section tags.
- **Body & Sans:** `'Montserrat', sans-serif` — Crisp, legible modern sans-serif with high x-height for comfortable mobile reading.

---

## 3. Technology Stack

- **Markup:** Semantic HTML5 (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) with Open Graph, Twitter Cards, and Schema.org `JewelryStore` JSON-LD.
- **Styling:** Completely isolated Vanilla CSS3 (`jewellery-style.css`) with CSS custom properties (`:root`), Flexbox, CSS Grid, and fluid responsive typography (`clamp()`). Zero pollution to existing AORR stylesheets.
- **Interactivity:** Lightweight Vanilla JavaScript ES6+ (`jewellery-logic.js`), zero external libraries or bundlers.
- **Form Processing:** Direct asynchronous submission to Google Apps Script Web App endpoint (`code1.gs`) via hidden iframe (`target="hidden_jewel_iframe"`), with anti-spam honeypot fields.
- **Messaging Integration:** WhatsApp deep linking with pre-filled product inquiry messages to both Director phone numbers (`+91 8975218910` and `+91 8149882453`).

---

## 4. Project Structure

```text
c:\Users\indranil sawant\OneDrive\Desktop\Projects\AORR\
├── jewellery.html                      # Complete 9-section luxury jewellery boutique webpage
├── jewellery-style.css                 # Isolated luxury boutique stylesheet (100% scoped)
├── jewellery-logic.js                  # Sticky nav, mobile drawer, modal, and form logic
├── images/jewellery/                   # Dedicated high-resolution jewellery photography
│   ├── hero-editorial.jpg              # High-fashion editorial hero photograph (1600x900)
│   ├── cat-traditional.jpg             # Traditional royal kundan collection showcase
│   ├── cat-bridal.jpg                  # Grand bridal jewellery suite
│   ├── cat-necklace.jpg                # Designer necklace sets & chokers
│   ├── cat-earrings.jpg                # Antique chandelier jhumkas
│   ├── cat-bangles.jpg                 # Handcrafted jadau kadas
│   ├── cat-contemporary.jpg            # Modern rose-gold & fusion pieces
│   ├── story-craftsmanship.jpg         # Artisan crafting & pearl detail
│   ├── sig-kundan-choker.jpg           # Royal Rajwadi Kundan Choker
│   ├── sig-pearl-haar.jpg              # Imperial Pearl & Polki Layered Haar
│   ├── sig-jhumkas.jpg                 # Meenakari Heritage Jhumkas
│   ├── sig-temple-necklace.jpg         # Antique Temple Matte-Gold Kasu Choker
│   ├── sig-bangles-pair.jpg            # Handcrafted Jadau Floral Kadas (Pair)
│   ├── sig-tennis-choker.jpg           # Contemporary Solitaire CZ Tennis Choker
│   ├── gallery-bridal-portrait.jpg     # Bridal portrait with nath and choker
│   ├── gallery-earring-detail.jpg      # Jhumka craftsmanship close-up
│   ├── gallery-model-editorial.jpg     # Contemporary fashion model
│   ├── gallery-flatlay-gems.jpg        # Gemstone & diamond flatlay
│   ├── gallery-pearl-silk.jpg          # Lustrous pearl strings on ivory silk
│   └── gallery-rings-sparkle.jpg       # Solitaire cocktail rings
├── sitemap.xml                         # Updated to index https://www.aorr.in/jewellery.html
└── docs/
    └── JEWELLERY_BOUTIQUE.md           # This comprehensive architecture report
```

---

## 5. Components Developed

1. **Navigation Bar (`.jewel-navbar`):** Transparent over hero with smooth transition to backdrop-blur champagne sticky header on scroll.
2. **Mobile Drawer Navigation (`.mobile-drawer`):** Smooth slide-out menu with backdrop overlay and escape-key dismissal.
3. **Hero Showcase (`.jewel-hero`):** Large editorial background with subtle Ken Burns zoom animation, bold typographic hierarchy, and floating Director Credential Badge.
4. **Featured Collections Grid (`.collection-grid`):** Asymmetric editorial grid (8-column and 4-column spans) with subtle zoom hover transitions.
5. **Brand Story Split (`.story-split`):** Image-and-text split with floating quote badge from Director Shraddha Kaluskar.
6. **Signature Products Grid (`.product-grid`):** 3-column product cards featuring tags, design notes, consultation price indicators, and instant modal enquiry triggers.
7. **Pillars of Excellence (`.pillars-grid`):** 5-item minimalist icon card grid explaining value proposition.
8. **Editorial Masonry Gallery (`.gallery-editorial-grid`):** Pinterest/Vogue-inspired layout with interactive overlays and lightbox modal triggers.
9. **Personalized Consultation Panel (`.contact-layout`):** Two-column consultation hub featuring direct calling, dual WhatsApp buttons, corporate address, and asynchronous appointment form.
10. **Product Enquiry Modal (`.jewel-modal`):** Dynamic pop-up automatically populated with the clicked product's name, category, and direct WhatsApp pre-filled chat link.
11. **Floating WhatsApp Widget (`.floating-jewel-wa`):** Persistent mobile-friendly contact pill.
12. **Luxury Footer (`.jewel-footer`):** Four-column dark-charcoal footer with brand statement, internal links, corporate address, and parent portal link.

---

## 6. Dependencies

Zero npm or runtime build dependencies.
External CDN resources:
- **Google Fonts:** `Cormorant Garamond`, `Cinzel`, `Montserrat`.
- **Google Tag Manager / GA4:** Deferred non-blocking analytics script.
- **Google Apps Script Web App:** Form handling endpoint.

---

## 7. Testing & Quality Assurance

- **Asset Integrity:** All 20 local images verified present in `images/jewellery/` with valid file sizes (20KB–448KB).
- **Broken Links & Anchors:** All internal anchor navigation links (`#hero`, `#collections`, `#story`, `#signature`, `#why-us`, `#gallery`, `#contact`) verified.
- **JavaScript Syntax:** Clean syntax validation via `node -c jewellery-logic.js`.
- **Form Submissions:** Form targets hidden iframe to prevent disruptive page redirects, with inline client-side validation and honeypot spam protection.
- **Responsive Testing:** Built with fluid typography (`clamp()`) and tested across breakpoints (320px, 375px, 768px, 992px, 1200px, 1440px).

---

## 8. Deployment & Future Expansion

- **Deployment:** The website is immediately live upon pushing to the server/repository (`https://www.aorr.in/jewellery.html`).
- **Future Additions:**
  - Dynamic product catalog expansion via JSON data module if the collection exceeds 50+ items.
  - Integration with Instagram Graph API for a live shoppable feed.
  - Video showcase embeds for artisan manufacturing clips.
