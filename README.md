# McCorvey & Associates LLC — Landing Page

Static, GitHub Pages-ready landing page for **McCorvey & Associates LLC** (Principal & Managing Consultant: **Dr. Michael McCorvey**).

## Files
- `index.html` — Full landing page markup (Overview, 3 Consulting Divisions, Executive Leadership, Markets & Phases, Contact & Consultation Request)
- `styles.css` — Responsive executive styling (Federal Navy, Warm Ivory, Brass Gold)
- `script.js` — Division tabs, mobile menu, and static-friendly consultation inquiry handler (`mailto:` + clipboard copy)
- `assets/dr-mccorvey.jpg` — Executive portrait of Dr. Michael McCorvey

## Deploying to GitHub Pages
1. Create or open your GitHub repository and upload `index.html`, `styles.css`, `script.js`, and the `assets/` folder to the root of the `main` branch.
2. In the repository on GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, then click **Save**.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` (or your custom domain).

## Optional Customizations
- **Headshot:** Replace the `.portrait-placeholder` block in `index.html` with an `<img>` tag pointing to Dr. McCorvey's headshot (e.g. `assets/dr-mccorvey.jpg`).
- **Contact Email:** Currently configured to `info@mccorveyassociates.com` in `index.html` and `script.js`.
- **Serverless Form Backend:** If you want form submissions sent directly without opening an email client, connect Formspree or Web3Forms in `script.js`.
