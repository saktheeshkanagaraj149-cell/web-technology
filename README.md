# CSS Styling Demonstration - Inline, Internal & External CSS

A modern, interactive, single-page educational website demonstrating the three methods of applying CSS in web development. Built for the **Web Technology Laboratory** course as Experiment No. 2.

## Live Preview

Open `index.html` in any modern browser to view the project.

---

## Project Overview

This project showcases how **Inline CSS**, **Internal CSS**, and **External CSS** work together to create visually appealing and well-structured web pages. It is designed as a professional educational resource with a polished UI, smooth animations, and interactive elements.

---

## Features

### Sections Included

| # | Section | Description |
|---|---------|-------------|
| 1 | **About CSS** | Introduction to CSS with a syntax-highlighted code block |
| 2 | **Three Types of CSS** | Cards explaining Inline, Internal, and External CSS with code snippets |
| 3 | **Interactive Paragraph Styling** | Four paragraphs demonstrating different font, color, size, and alignment |
| 4 | **Background Repeat Demo** | Side-by-side `repeat` vs `no-repeat` background patterns |
| 5 | **Hyperlink Styles** | Demonstrations of `a:link`, `a:hover`, `a:visited`, `a:active` |
| 6 | **Cursor Demonstration** | Six cards showing different `cursor` property values |
| 7 | **Advantages of CSS** | Six responsive cards highlighting CSS benefits |
| 8 | **Color Theme Switcher** | Interactive buttons that dynamically update CSS variables |
| 9 | **Learning Tips** | Best practices for writing clean, maintainable CSS |

### Technical Highlights

- **Three CSS methods demonstrated:**
  - **Inline CSS** — applied directly on the hero `<h1>` heading
  - **Internal CSS** — used inside `<style>` tag for type-card border accents
  - **External CSS** — `style.css` contains all remaining styles (primary method)
- Fully responsive (mobile, tablet, desktop)
- CSS custom properties (variables) for theming
- Flexbox and CSS Grid layouts
- Scroll reveal animations
- Typing animation for the hero heading
- Button ripple effects
- Mobile hamburger menu
- Glassmorphism navigation bar
- Back-to-top floating button
- Active section highlighting in navbar
- Semantic HTML5 structure
- No external frameworks — pure HTML5, CSS3, and vanilla JavaScript

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| HTML5 | Page structure and semantic markup |
| CSS3 | All styling, animations, layouts, responsive design |
| JavaScript (ES6) | Theme switching, scroll effects, typing animation, mobile menu |
| [Poppins](https://fonts.google.com/specimen/Poppins) | Primary Google Font |
| [Font Awesome 6](https://fontawesome.com/) | Icons |

---

## Project Structure

```
.
├── index.html      # Main HTML file (all 9 sections)
├── style.css       # External stylesheet (primary CSS)
├── script.js       # Interactions and theme switching
└── README.md       # Project documentation
```

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- No server or build tools required

### View Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/saktheeshkanagaraj149-cell/web-technology.git
   ```

2. Navigate to the project folder:

   ```bash
   cd web-technology/ex.no2
   ```

3. Open `index.html` in your browser:

   ```bash
   # On Windows
   start index.html

   # On macOS
   open index.html

   # On Linux
   xdg-open index.html
   ```

---

## Color Palette

| Name | Hex | Usage |
|------|-----|-------|
| Primary | `#6C63FF` | Main accent, buttons, gradients |
| Secondary | `#7C3AED` | Gradient partner, headings |
| Accent | `#14B8A6` | Teal highlights, icons |
| Background Start | `#F8FAFC` | Page background gradient start |
| Background End | `#EDE9FE` | Page background gradient end |
| Text | `#1F2937` | Body text, headings |

---

## Animations & Effects

- **Typing animation** — Hero heading cycles through key phrases
- **Scroll reveal** — Sections fade in as the user scrolls down
- **Card hover lift** — Cards elevate with enhanced shadow on hover
- **Button ripple** — Click effect on primary buttons
- **Floating shapes** — Decorative circles animate in the hero section
- **Gradient glow** — Hero background has a slowly shifting radial gradient
- **Smooth scrolling** — All anchor links scroll smoothly
- **Theme switching** — CSS variables update dynamically on button click

---

## How the Three CSS Methods Are Used

### Inline CSS (in `index.html`)

```html
<h1 style="font-size: 3.2rem; background: linear-gradient(135deg, #FFFFFF 30%, #14B8A6);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    background-clip: text;">
  CSS Styling Demonstration
</h1>
```

### Internal CSS (in `index.html` `<head>`)

```html
<style>
  .type-card:nth-child(1) { border-top: 3px solid #F59E0B; }
  .type-card:nth-child(2) { border-top: 3px solid #6C63FF; }
  .type-card:nth-child(3) { border-top: 3px solid #14B8A6; }
</style>
```

### External CSS (`style.css`)

```html
<link rel="stylesheet" href="style.css">
```

All remaining styling (layout, responsive, animations, components) lives in the external `style.css` file.

---

## Browser Support

| Browser | Supported |
|---------|-----------|
| Chrome 90+ | Yes |
| Firefox 88+ | Yes |
| Edge 90+ | Yes |
| Safari 14+ | Yes |

---

## Author

**Saktheesh Kanagaraj**

- GitHub: [@saktheeshkanagaraj149-cell](https://github.com/saktheeshkanagaraj149-cell)

---

## License

This project is created for educational purposes as part of the Web Technology Laboratory coursework.
