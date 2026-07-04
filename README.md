# Fofa — Academic Portfolio & Student Planner

A multi-page personal academic portfolio built with vanilla HTML, CSS, and JavaScript — a homepage, About Me page, Projects showcase, an interactive Academic Planner (add / complete / filter / delete tasks), and a Contact form with live validation.

🔗 **Live site:** _add your GitHub Pages / Netlify link here after deploying_
🔗 **Repository:** _add your GitHub repo link here_

## ✨ Features

- Responsive, mobile-first layout (Flexbox + CSS Grid), hamburger nav on small screens
- Design system built from three fonts (Sora / Source Serif 4 / IBM Plex Mono) and a palette pulled from the profile photo
- Animated hero with a typewriter role line and a terminal-style "whoami" status chip
- "Window chrome" media frames used consistently for the photo, project screenshots, and video
- Education table, animated skill bars, tool tags, and a hobbies grid
- Sample embedded video
- Projects grid with 3 sample projects (image, description, tech tags, links)
- Fully interactive Academic Planner — add, complete, filter, and delete tasks, built with plain JS arrays and DOM methods (no frameworks, no libraries)
- Contact form with JavaScript validation: empty-field checks, email format, digits-only phone, inline error messages
- A working "Download CV" button (placeholder PDF resume included — swap for your own)
- Scroll-reveal animations, hover/transition micro-interactions, `prefers-reduced-motion` respected

## 🛠️ Built with

HTML5 · CSS3 (custom properties, Grid, Flexbox, animations) · Vanilla JavaScript (ES6+) — no frameworks, no build step.

## 📁 Project structure
```
fofa-portfolio/
├── index.html
├── about.html
├── projects.html
├── planner.html
├── contact.html
├── css/
│   └── style.css
├── js/
│   ├── main.js       (nav, active links, scroll reveal, typewriter, skill bars)
│   ├── planner.js     (task manager — planner.html only)
│   └── contact.js     (form validation — contact.html only)
├── images/
│   └── profile.jpg
├── assets/
│   └── Fofa-CV.pdf   (placeholder resume for the "Download CV" button)
└── README.md
```

## ▶️ Run it locally

No build tools needed.

1. Unzip the project folder.
2. Double-click `index.html`, **or** for the most accurate experience serve it locally:
   ```
   cd fofa-portfolio
   python3 -m http.server 5500
   ```
   then open `http://localhost:5500` in your browser.

## 🚀 Deploy with GitHub Pages (repo link + live link in one step)

1. Create a new GitHub repository (e.g. `fofa-portfolio`) — don't initialize it with a README, since this project already has one.
2. From inside the project folder:
   ```
   git init
   git add .
   git commit -m "Initial commit: academic portfolio site"
   git branch -M main
   git remote add origin https://github.com/<your-username>/fofa-portfolio.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Source → Deploy from a branch → `main` / `root`** → Save.
4. Wait about a minute, then your site is live at:
   `https://<your-username>.github.io/fofa-portfolio/`
5. Submit both links — the GitHub repository URL and the GitHub Pages URL.

*(Alternative: drag the unzipped folder onto **app.netlify.com/drop** for an instant hosted link.)*

## ✏️ Personalize before you submit

Everything here is realistic placeholder content, ready to swap for your own:

| What | Where |
|---|---|
| Name "Fofa" | Every HTML file — find & replace |
| University, programme, focus area | `index.html` (quick facts) and `about.html` (education table) |
| Bio, career goals, skills, hobbies | `about.html` |
| Real projects, screenshots, links | `projects.html` |
| Resume/CV | Replace `assets/Fofa-CV.pdf` with your real CV (keep the same filename, or update the link in `index.html`) |
| LinkedIn / GitHub / email links | Footer on every page, plus `contact.html` |
| Sample video | `about.html` — swap the `<source>` URL for your own clip |

## 💡 Optional enhancements

- **Persist planner tasks:** add `localStorage.setItem()` / `getItem()` calls in `js/planner.js` once the site is hosted (kept out by default so the file previews cleanly everywhere, including sandboxed viewers).
- **Real email delivery:** connect `contact.html`'s form to a free service like Formspree or EmailJS — no backend required.

## 🙏 Credits

- Fonts: [Google Fonts](https://fonts.google.com) — Sora, Source Serif 4, IBM Plex Mono
- Placeholder project images: [placehold.co](https://placehold.co)
- Sample video: *Big Buck Bunny*, © Blender Foundation, CC BY 3.0
