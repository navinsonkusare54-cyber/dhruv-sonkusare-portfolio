# DHRUV SONKUSARE — Personal Portfolio

A responsive, futuristic personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**. It is designed to run directly in a browser and can be hosted for free with GitHub Pages.

## Project files

```text
dhruv-sonkusare-portfolio/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally on Windows

1. Download and extract the project ZIP.
2. Open the extracted folder.
3. Double-click `index.html` to open the website in your browser.

Optional: open CMD in the project folder and run:

```cmd
start index.html
```

No Node.js, build step, backend, or package installation is required.

## Personalize before publishing

Open `index.html` and update:

- The `mailto:hello@example.com` address in the Contact button with your real email address.
- The contact hint below the button (remove it after updating the email).
- The About, Skills, and Projects copy to reflect your actual experience and completed work.

The project cards are clearly presented as concepts/experiments, not as claims of completed client work.

## Publish with GitHub Pages

1. Sign in at [GitHub](https://github.com/).
2. Select **New repository**.
3. Name it `dhruv-sonkusare-portfolio` (or choose another name).
4. Set it to **Public**, then create the repository.
5. In the new repository, select **Add file → Upload files**.
6. Upload `index.html`, `style.css`, `script.js`, and `README.md` from the extracted project folder. Upload the files themselves to the repository root, not an extra nested folder.
7. Enter a commit message such as `Add personal portfolio website`, then select **Commit changes**.
8. Open **Settings → Pages**.
9. Under **Build and deployment**, choose **Deploy from a branch**.
10. Select branch **main** and folder **/(root)**, then select **Save**.
11. Wait a few minutes. Refresh the Pages settings screen to find the published URL.

For a repository named `dhruv-sonkusare-portfolio`, the URL will usually be:

```text
https://YOUR-GITHUB-USERNAME.github.io/dhruv-sonkusare-portfolio/
```

Replace `YOUR-GITHUB-USERNAME` with your GitHub username. If the repository is named exactly `YOUR-GITHUB-USERNAME.github.io`, the site is published at the root URL instead.

## Updating the website

Edit a file in the repository on GitHub, then commit the change. GitHub Pages will automatically rebuild and publish the updated site.

## Notes

- The site uses no backend, database, paid API, or framework.
- The Google Fonts import is optional; system fonts remain as fallbacks if the font service is unavailable.
- The theme preference is stored in the visitor's browser using local storage.
- The contact button uses the visitor's email app through a `mailto:` link. It does not submit data to a server.
- Replace the example email before publishing.
