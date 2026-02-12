# 🍫 COCARYA - Cinematic Chocolate Experience

**COCARYA** is a premium, immersive web application designed for a luxury chocolate brand. It leverages cutting-edge web technologies to deliver a cinematic "scrollytelling" experience that guides users through the art of chocolate making, from bean to bar.

## 🌟 Project Overview

This frontend project is built to showcase high-fidelity design implementation, advanced scroll-linked animations, and seamless user interactions. It moves beyond standard e-commerce layouts to create an emotional connection with the user through visual storytelling.

### Key Objectives
*   **Immersive Hero Section**: A frame-by-frame canvas animation that responds to scroll, mimicking a video playback experience.
*   **Premium Aesthetic**: A curated "Cocoa Noir" theme using deep browns, blacks, and luxury gold accents (`#D4A373`).
*   **Interactive Components**: Horizontal scrolling flavor lists, floating particle effects, and hover-responsive cards.
*   **Functional Shop**: A dedicated product selection page with package tier options (Solo, Family, Vault, etc.).

## 🛠️ Technology Stack

This project uses a modern, performance-focused stack:

### Core Framework
*   **React 19**: Utilizing the latest React features for efficient component rendering and state management.
*   **Vite**: Next-generation frontend tooling for lightning-fast development server and optimized production builds.

### Styling & Design
*   **Tailwind CSS v4**: Utility-first CSS framework for rapid, responsive design implementation.
    *   *Custom Configuration*: Extended color palette (Cocoa, Gold), custom font families (Playfair Display, Inter), and animations.
*   **Responsive Design**: Mobile-first architecture ensuring seamless experience across specific breakpoints (Tablet coverage, Desktop expanses).

### Animation & Interactivity
*   **Framer Motion**: The primary library for complex UI transitions, entering animations, and gesture-based interactions (drag, hover).
*   **GSAP (GreenSock)**: Used for precise, high-performance scroll-triggered animations where DOM manipulation is heavy.
*   **React Intersection Observer**: For efficient scroll-spy navigation and triggering entrance animations.
*   **Canvas API**: Used in the Hero section for high-performance image sequence rendering.

### Routing
*   **React Router DOM v7**: Client-side routing for navigating between the immersive Home experience and the functional Shop page.

## 📂 Project Structure

```bash
COCOARYA/
├── public/              # Static assets (fonts, icons)
├── src/
│   ├── assets/          # High-res images (Product shots, logos, textures)
│   ├── components/      # Reusable UI Components
│   │   ├── Navbar.jsx       # Fixed navigation with ScrollSpy & Mobile Menu
│   │   ├── FrameScrollHero.jsx # Canvas-based image sequence scroller
│   │   ├── FlavorScroll.jsx # Horizontal scroll section for products
│   │   ├── Shop.jsx         # Product listing and package selection page
│   │   ├── ... (CTA, Footer, Stats, etc.)
│   ├── utils/           # Helper functions
│   │   └── preloadFrames.js # Optimization for pre-caching hero frames
│   ├── App.jsx          # Main application layout and Route definitions
│   ├── index.css        # Global styles, Tailwind directives, Scroll behavior
│   └── main.jsx         # React application entry point
├── index.html           # HTML entry point
├── package.json         # Dependencies and scripts setup
└── vite.config.js       # Vite configuration
```

## ✨ Detailed Features

### 1. **Scrollytelling Hero (`FrameScrollHero.jsx`)**
Unlike traditional video backgrounds which can be heavy, this component uses an HTML5 Canvas to render a sequence of images tied directly to the user's scroll position. This allows for:
*   Granular control over playback speed.
*   Instant responsiveness to scroll direction (rewind/forward).
*   Optimized performance using `requestAnimationFrame`.

### 2. **Horizontal Flavor Journey (`FlavorScroll.jsx`)**
A unique section where vertical scroll is translated into horizontal movement. This allows users to "walk through" the gallery of signature flavors without leaving the flow of the page.
*   *Tech*: Uses Framer Motion's `useScroll` and `useTransform` hooks to map Y-axis scroll to X-axis transform.

### 3. **The Shop Experience (`Shop.jsx`)**
A dedicated route for purchasing.
*   **Dynamic State**: Users can toggle between package sizes (1, 5, 10, 50, 100 counts), updating the price instantly.
*   **Glassmorphism Cards**: Product cards feature a frosted glass effect with gradient borders that glow on hover.

### 4. **Brand Identity**
*   **Logo**: Custom image-based logo (`COCARYA`) integrated into a responsive Navbar.
*   **Typography**: `Playfair Display` for elegant, serif headings evoking tradition; `Inter` for clean, readable body text.

## 🚀 Getting Started

Follow these steps to set up the project locally:

1.  **Prerequisites**: Ensure you have Node.js (v18+) installed.

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```
    The app will launch at `http://localhost:5173`.

4.  **Build for Production**:
    ```bash
    npm run build
    ```
    This generates optimized static files in the `dist/` folder, ready for deployment (Vercel, Netlify, etc.).

## 🎨 Design Philosophy

> "Chocolate is not just a treat, but an experience."

The design choices reflect this philosophy. Dark backgrounds minimize eye strain and draw focus to the product imagery. Gold accents are used sparingly to guide the eye to interactive elements (Buttons, Links) without overwhelming the user.

---
*Built with ❤️ by the development team.*
