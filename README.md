# Dr Sonam Tobgye — academic website

Modern, accessible, responsive, static academic website based on the supplied December 2026 CV. Built for GitHub Pages with no build tools or paid hosting.

## Files
- `index.html`: website structure and navigation
- `styles.css`: colours, fonts, spacing and responsive design
- `profile.js`: **edit this to update almost all content**, including publications, editorial statuses, appointments and photo path
- `script.js`: populates the site from `profile.js` (normally leave unchanged)
- `assets/portrait.webp`: **original, unmodified photograph** supplied for the website
- `assets/Sonam_Tobgye_Academic_CV.pdf`: downloadable CV
- `assets/Sonam_Tobgye_Academic_CV.docx`: editable source CV

## Preview
Double-click `index.html` or serve the folder locally with `python -m http.server 8000`, then visit `http://localhost:8000`.

## Replace the existing website
1. In your current GitHub repository `stobgye3-stack/stobgye3-stack.github.io`, use **Code → Download ZIP** to back up the current version.
2. Download and unzip the new website package.
3. Upload the **contents** of this folder to the root of the `main` branch. Replace corresponding files, and ensure `assets/portrait.webp` and both CV files are included.
4. Commit changes to `main`.
5. In **Actions**, verify the Pages deployment succeeded. Visit `https://stobgye3-stack.github.io/` and hard-refresh.

### Important when updating an existing repository
GitHub's upload interface may not overwrite an existing file in all workflows. If it says the file already exists, open the existing file, click the pencil to edit/paste its replacement contents, or use GitHub Desktop to replace all matching files locally and commit/push.

## Edit content
Open `profile.js` and click the pencil icon on GitHub. Modify **only the text between quotes** for simple edits. To add items, copy the structure of an existing object in the matching array (e.g. `publications`, `manuscripts`, or `appointments`). Each object needs comma separators. Commit changes and wait until Pages deploys.

The homepage photograph uses `photo: 'assets/portrait.webp'`. This is the supplied natural photograph, not the illustrative AI mockup.

## Editorial and privacy notes
Publication entries and manuscript editorial statuses reflect the uploaded CV as of December 2026; review them when decisions change. Manuscripts are kept separate from published articles. The 2027 article is listed as it appears in the uploaded CV. Review whether its bibliographic status is correct for public display before publishing.

Mobile number, referee addresses and personal work-rights/driver-licence details are not included on the public site.

No reference to the inspiration website or its author is included.
