# FocusFlow - Notion-Inspired Product Landing Page

A premium, clean, and highly interactive single-page SaaS landing page built as a frontend assignment project, designed to look and feel like Notion.com.

> [!NOTE]
> This project is an original SaaS landing page created for educational purposes and inspired by modern product websites such as Stripe, Linear, and Notion.

---

## Product Concept

- **Product Name**: FocusFlow
- **Tagline**: "Your tasks, calendar, & focus. Together."
- **Focus**: A clean, block-based productivity workspace where your daily tasks, scheduled calendar timeblocks, and Pomodoro focus timers live side-by-side inside your documents.

---

## Key Features

- **Floating Glassmorphic Navbar**: Centered sticky header layout with `backdrop-filter: blur(8px)`, rounded buttons, and hover background highlights mimicking Notion's minimal header.
- **Notion Page Editor Mockup**: Built completely in HTML and CSS in the Hero section. Represents a high-fidelity workspace with:
  - Collapsible Sidebar with favorites, search inputs, breadcrumbs, and shortcuts.
  - Document editor with cover image, page emoji picker, drag handles (`⠿`), block addition icons (`+`), and custom headers.
  - Inline block components (to-do lists, Pomodoro timers, and calendar widgets).
- **Interactive Showcase Switcher**: An interactive tab selector mimicking Notion's feature galleries. Users can click tabs ("📋 Tasks Board", "⏱️ Focus Timer", "📅 Timeblocker", "📈 Insights") to animate and switch panels in real-time.
- **6 Premium Feature Cards**: Styled with thin gray borders and emoji icons, detailing Smart Task Planning, Pomodoro Focus, Smart Reminders, Habit Analytics, Device Syncing, and Cloud Backup.
- **Live Interactive Playground**:
  - **Pomodoro Timer**: SVG progress circle updates dynamically as seconds tick down, featuring Pause/Resume and Reset controls.
  - **Checklist Task Adder**: Allows checking off checklist items, updating a "remaining items" badge counter, and appending new custom tasks inside the playground.
- **Stats Counter Animations**: Intersection Observer tracks when statistics scroll into view and runs counters from 0 to their milestones (e.g. 50K+, 120K+, 99.9%, 4.9★).
- **Notion-Style Pricing Grid**:
  - Free ($0/mo), Plus ($8/mo), and Business ($15/mo) plans.
  - An animated billing interval switcher fades prices between monthly and yearly rates.
  - Detailed feature comparisons table.
- **Accordion FAQs**: Clean drawers expanding/collapsing heights dynamically on click, rotating chevron arrows.
- **Early Access Registration Form**: Form fields check inputs on blur and submit events, rendering validated errors and displaying success panels.

---

## File Structure

```text
product-landing/
├── index.html        # Main HTML document layout
├── style.css         # Custom stylesheet, layout tokens, & dashboard variables
├── script.js         # Navigation, Pomodoro timer ticker, carousel & FAQ logic
└── README.md         # Project documentation (this file)
```

---

## Technologies Used

- **Structure**: Semantic HTML5 Markup
- **Styling**: CSS3 custom variables, Flexbox, Grid
- **Logic**: Vanilla ES6 JavaScript (No React, Tailwind, GSAP, Spline, or Three.js)

---

## How to Run

1. Clone or download this project folder to your local machine.
2. Double-click the [index.html](file:///C:/Users/12k21/Desktop/Tap%20Projects/product-landing/index.html) file to launch it directly inside any web browser.
3. Serve using a local server extension (like VS Code Live Server) to experience smooth active page anchors.

---

## GitHub Pages Deployment

To host this project online:
1. Initialize git inside the directory: `git init`
2. Commit files: `git add .` and `git commit -m "Initial commit"`
3. Create a public repository on GitHub, link remote, and push: `git push -u origin main`
4. Go to **Settings** > **Pages** inside your GitHub repository.
5. Select the `main` branch (folder `/root`), and click Save.
6. The site will be published at your custom GitHub Pages URL.

---

## AI Usage Disclosure

This project was built in pair-programming with Antigravity, an advanced AI coding assistant by Google DeepMind. The assistant assisted in constructing responsive stylesheets, drafting interactive timer scripts, setting up FAQ accordion logic, and validating accessible semantic markers.
