<p align="center">
  <img src="static/img/Freedom Lab NYC Logo - Circle.png" alt="Freedom Lab NYC logo" width="200" />
</p>

<h1 align="center">🗽 Freedom Lab NYC Website</h1>

This is the official website for **Freedom Lab NYC** — New York City's premier Freedom Tech community space and educational center.
It's a modern, lightweight static website built with HTML, CSS, and JavaScript.

🌐 **Live site:** [https://freedomlab.nyc](https://freedomlab.nyc)

---

## 🧭 About

The site serves as the central hub for Freedom Lab NYC:

* Info about our mission and community
* Classes & Events calendar
* Links to educational resources at [https://freedomlab.nyc/classes-events/](https://freedomlab.nyc/classes-events/)
* Contact information and social links

---

## ⚙️ Tech Stack

* **Architecture:** Static HTML/CSS/JS
* **Styling:** Custom CSS with modern design patterns
* **Hosting:** GitHub Pages
* **Build:** Python standard-library compiler for shared navigation and footer partials

---

## 🚀 Local Development

Clone the repo, build the deployable artifact, and start a local server:

```bash
npm start
```

Then visit [http://localhost:8000](http://localhost:8000). Source pages use shared component placeholders; `scripts/build-site.py` compiles them into `_site/`. Rebuild after changing HTML, partials, CSS, or JavaScript.

---

## 🏗️ Build

Run `npm run build` to compile tracked site files into `_site/`. The build injects `partials/nav.html` and `partials/footer.html`, and `npm run audit` validates the compiled artifact.

The main pages are:
* `index.html` - Homepage
* `classes-events/index.html` - Classes & Events
* `resources/index.html` - Resources
* `contact/index.html` - Contact
* `donate/index.html` - Donate
* `apply/index.html` - Apply

---

## 🌍 Deployment (GitHub Pages)

The site deploys automatically to GitHub Pages when changes are pushed to the `main` branch.

The GitHub Actions workflow builds and audits `_site/`, then publishes only that compiled artifact to [https://freedomlab.nyc](https://freedomlab.nyc).

---

## 🧠 Repo Structure

Pages use directory-based routing (`contact/index.html` → `/contact/`). Shared nav and footer live in `partials/` and are compiled into `_site/` by `scripts/build-site.py`.

```plaintext
freedomlabnyc-website/
├── index.html                         # Homepage
├── 404.html                           # Custom 404 page
├── classes-events/                    # Classes & events calendar
│   ├── index.html
│   └── events.json
├── events/                            # Durable event archive pages
│   └── <date-title>/index.html
├── all-events/                        # Full events listing
├── resources/                         # Resource index and how-to guides
│   └── <guide>/index.html
├── contact/                           # Contact page
├── donate/                            # Donations page
├── apply/                             # Membership application
│   ├── index.html
│   └── form/
├── join/                              # Membership deposit funnel
│   ├── apply/
│   ├── confirmation/
│   ├── digital/
│   └── waitlist/
├── book-space/                        # Event space booking
├── consulting/                        # Consulting page
├── freedom-tech/                      # What is Freedom Tech
├── freedom-tech-nyc/                  # Freedom Tech in NYC
├── agent-guide/                       # Agent response guide
├── sponsor/                           # Sponsorship package
├── onion/                             # Onion site info
├── thankyou/                          # Thank-you page
├── voicehardware/                     # Interactive hardware assemblies
├── css/                               # Stylesheets
│   ├── styles.css                     # Global styles
│   ├── fonts.css                      # Font faces
│   ├── home.css                       # Homepage styles
│   ├── classes.css                    # Classes & events styles
│   ├── contact.css                    # Contact page styles
│   ├── donate.css                     # Donate page styles
│   ├── join.css                       # Membership styles
│   └── …                              # Additional page and experiment styles
├── js/                                # Shared JavaScript
│   ├── social-config.js               # Site-wide social links
│   ├── nav.js                         # Navigation behavior
│   ├── footer.js                      # Footer behavior
│   ├── analytics-events.js            # Analytics helpers
│   └── …                              # Membership and application scripts
├── static/                            # Static assets
│   ├── fonts/                         # Self-hosted webfonts
│   ├── img/                           # Images, logos, icons
│   └── CNAME                          # Custom domain config
├── partials/                          # Shared HTML fragments
│   ├── nav.html
│   └── footer.html
├── templates/                         # Page and membership templates
│   ├── standard-page.html
│   └── membership/
├── scripts/                           # Build, audit, and generation scripts
│   ├── build-site.py                  # Compiles source into _site/
│   ├── apply-seo.py
│   ├── generate-event-pages.py
│   └── …                              # Audits, QA, and membership helpers
├── .github/                           # GitHub Actions and issue templates
│   └── workflows/pages.yml
├── .well-known/                       # LNURL endpoints
├── docs/                              # Generated writing corpus
├── CNAME                              # Custom domain for GitHub Pages
├── .nojekyll                          # Disable Jekyll on GitHub Pages
├── .gitignore
├── robots.txt
├── sitemap.xml
├── llms.txt
├── mirrors.txt
├── pgp.txt
├── package.json                       # npm scripts for build, serve, and audit
├── apps-script.js                     # Google Apps Script helper
├── favicon.ico                        # Site icons
├── favicon-16x16.png
├── favicon-32x32.png
├── apple-touch-icon.png
├── google962eebcd38de853f.html        # Search Console verification
├── print-page.html                    # Printable document source
├── tag-tree-options.html              # Tag tree layout options
├── README.md
├── CLAUDE.md
├── WRITING_GUIDE.md
├── PERFORMANCE.md
├── LIFTKIT-ANALYSIS.md
├── coverdesign/                       # Sponsorship package layouts
├── sponsors-html/                     # Sponsorship HTML package
├── pdf1/ … pdf4/                      # Sponsorship PDF variants
├── join1/ join2/ join3/               # Membership layout experiments
├── join3-amenities-*/                 # Amenity layout experiments
├── join-hackerspace/                  # Redirect to /apply/
├── resources2/                        # Resource lab preview
├── sketches/                          # Layout sketches
├── ghostr/                            # Ghostr app
├── peddler/                           # Peddler marketplace page
├── poll/                              # Poll page
├── links/                             # Links page
├── dashboard/                         # Redirect to Ghostr dashboard
├── internal/                          # Internal tools
├── print-page/                        # Print document page
├── proof/                             # Redirect to Luma
├── skill/                             # Redirect to Skill Creator
└── .hermes/                           # SEO change log
```

---

## 🤝 Contributing

We welcome contributions from developers who want to improve or extend the Freedom Lab NYC website.

### 🪜 Getting Started

1. Fork this repo and clone your fork locally.
2. Create a new branch for your feature or fix:

   ```bash
   git checkout -b feature/my-new-section
   ```
3. Run the compiled local preview with `npm start`.
4. Make your changes — edit HTML files directly, add/modify CSS in `css/`, update JavaScript as needed.
5. Test your changes locally in your browser.
6. Commit and push your branch:

   ```bash
   git add .
   git commit -m "Add new feature section"
   git push origin feature/my-new-section
   ```
7. Open a pull request to `main`.

### 🧩 Code Style

* Use **semantic HTML5** elements where appropriate.
* Keep CSS organized and follow existing naming conventions.
* Maintain accessibility standards (alt text, ARIA labels, etc.).
* Keep the design minimal and consistent with the Freedom Lab NYC theme.

### ✅ Before Opening a PR

* Test your changes in multiple browsers (Chrome, Firefox, Safari).
* Verify responsive design works on mobile and desktop.
* Check that all links work correctly.
* Ensure images are optimized for web (reasonable file sizes).
* Keep commits concise and descriptive.

### 🔍 Issue Tracking

* Use **GitHub Issues** to report bugs or request features.
* Tag issues appropriately (e.g., `enhancement`, `bug`, `design`, `content`).

---

## 💡 Related Repos

* [FreedomLabs/classes](https://github.com/FreedomLabNYC/classes) — curriculum, guides, and workshop resources

---

## 👩‍💻 Maintainers

Community-maintained by the **Freedom Lab NYC** team.
Questions or PRs welcome!

---

## ⚖️ License

[MIT License](LICENSE)
