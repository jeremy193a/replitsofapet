# Sofa Pet Landing Page - Design Guidelines

## Design Approach

**Reference-Based Approach**: Drawing inspiration from modern e-commerce leaders (Shopify, Apple) combined with friendly, warm pet-focused design patterns. This creates a minimalist foundation with emotionally resonant elements that connect with pet owners.

**Core Principle**: "Minimalist structure, maximum warmth" - Clean layouts that breathe, paired with genuine pet-owner emotional connection through imagery and messaging.

---

## Typography System

**Font Stack**: 
- Primary: 'Inter' (Google Fonts) - Clean, modern sans-serif for body text
- Accent: 'Poppins' (Google Fonts) - Friendly, rounded for headlines

**Hierarchy**:
- Hero Headline: Poppins, 4xl to 6xl (48-60px), font-semibold
- Section Headers: Poppins, 3xl to 4xl (36-48px), font-semibold
- Subheadings: Inter, xl to 2xl (20-24px), font-medium
- Body Text: Inter, base to lg (16-18px), font-normal, leading-relaxed
- Captions/Meta: Inter, sm (14px), font-normal

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Component padding: p-6 to p-8 on mobile, p-12 to p-16 on desktop
- Section spacing: py-16 on mobile, py-24 to py-32 on desktop
- Element gaps: gap-4, gap-6, gap-8 for grids and flexbox

**Container Strategy**:
- Full-width sections with inner max-w-7xl mx-auto
- Content sections: max-w-6xl
- Text-heavy areas: max-w-4xl for readability

**Grid System**: 
- Mobile: Single column (grid-cols-1)
- Tablet: 2 columns where appropriate (md:grid-cols-2)
- Desktop: 2-3 columns for features/testimonials (lg:grid-cols-3)

---

## Page Structure & Sections

### 1. Hero Section (80vh min-height)
- Large, high-quality lifestyle image: Pet lounging contentedly on the sofa pet product in a cozy home setting
- Overlay with subtle gradient for text readability
- Centered content: Compelling headline + subheadline + primary CTA
- CTA button with backdrop-blur-md background
- Trust indicator below CTA: "Loved by 10,000+ pets and their humans"

### 2. Value Proposition Section
- 3-column grid on desktop (single column mobile)
- Icon + Headline + Description for each benefit
- Icons from Heroicons (outline style for minimalism)
- Benefits focus: Premium Comfort, Easy to Clean, Perfect Size Options

### 3. Product Showcase Gallery
- Large product images in various angles and settings
- 2x2 grid on desktop, stacked on mobile
- Images showing: Product detail shot, pet using product, size comparison, fabric close-up
- Clean white backgrounds for product shots, lifestyle backgrounds for context shots

### 4. Features Deep Dive
- Alternating left-right layout (image-text, text-image pattern)
- Each feature gets dedicated space with supporting imagery
- Features: Orthopedic foam support, Machine-washable covers, Non-slip bottom, Available sizes
- Generous whitespace between feature blocks (mb-20)

### 5. Testimonials Section
- 2-column grid on desktop
- Each testimonial card includes: Pet photo, owner name, short quote, pet name/breed
- Cards with subtle borders, rounded corners (rounded-2xl)
- Photos circular (rounded-full) positioned top or left of text

### 6. Size Guide & Specifications
- Visual size chart with pet illustrations
- Table format for dimensions and weight recommendations
- Clean, scannable design with ample padding
- Helpful tip callouts for choosing the right size

### 7. Final CTA Section
- Centered layout with strong headline
- Primary and secondary CTA options (Buy Now / Learn More)
- Supporting text about shipping, returns, warranty
- Background: Subtle pattern or soft gradient

### 8. Footer
- 3-column layout: Company info, Quick links, Newsletter signup
- Social media icons (Heroicons)
- Contact information with icon prefixes
- Copyright and legal links

---

## Component Library

### Buttons
- Primary: Large, rounded-xl, px-8 py-4, font-semibold
- Secondary: Outlined variant, same sizing
- Hover states: Transform scale and shadow changes
- CTA buttons on images: backdrop-blur-md with semi-transparent background

### Cards
- Product/Feature Cards: rounded-2xl, minimal shadow, p-6 to p-8
- Testimonial Cards: rounded-xl, border-2, p-6
- Hover: Subtle lift effect (translate-y)

### Icons
- Heroicons (outline) via CDN
- Consistent sizing: w-8 h-8 for feature icons, w-6 h-6 for UI elements
- Positioned with proper spacing from text (mr-3, mb-4)

### Forms (Newsletter/Contact)
- Input fields: rounded-lg, border-2, px-4 py-3
- Focus states: Ring effect with brand emphasis
- Submit button: Integrated with input in horizontal layout

### Navigation
- Sticky header: backdrop-blur-md for modern glass effect
- Logo left, links center/right, CTA button right
- Mobile: Hamburger menu, slide-in panel

---

## Images

**Required Images**:

1. **Hero Image**: Lifestyle shot of a happy pet (dog or cat) lounging on the sofa pet in a bright, minimalist living room. Natural lighting, cozy atmosphere. Wide landscape orientation.

2. **Product Gallery** (4 images):
   - Studio shot: Sofa pet on white background, 3/4 angle
   - Detail shot: Close-up of fabric texture and stitching
   - Action shot: Pet actively using/enjoying the product
   - Context shot: Product in styled room setting

3. **Feature Images** (4 images):
   - Foam/comfort visualization
   - Washable cover demonstration
   - Size comparison with pets
   - Product durability/quality detail

4. **Testimonial Photos**: 3-4 circular pet headshots with their sofa pet

5. **Size Guide**: Illustrated chart showing different pet sizes with product dimensions

**Image Treatment**: All images should feel warm, natural, and authentic. No overly staged or artificial looking photos. Lifestyle images should show real homes, real pets in comfortable, relatable settings.

---

## Accessibility & Quality Standards

- Minimum contrast ratio: 4.5:1 for all text
- Focus states: Visible outline on all interactive elements
- Alt text: Descriptive for all images
- Semantic HTML: Proper heading hierarchy, landmark regions
- Keyboard navigation: Full support throughout
- Form labels: Properly associated with inputs

---

## Animation & Interaction

**Minimal Animation Philosophy**: Use sparingly for enhancement, not decoration

- Scroll-triggered fade-ins on section entry (subtle, once)
- Hover transforms on cards/buttons (scale-105, shadow changes)
- Smooth scroll for anchor links
- Image loading: Blur-up technique for progressive loading
- Navigation: Smooth backdrop blur transition on scroll

**Forbidden**: Auto-playing carousels, parallax scrolling, excessive motion

---

## Responsive Breakpoints

- Mobile: Default (< 768px)
- Tablet: md: (768px)
- Desktop: lg: (1024px)
- Large Desktop: xl: (1280px)

**Mobile-First Approach**: Design for mobile, progressively enhance for larger screens