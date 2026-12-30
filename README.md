# Minghe Li

[Academic homepage](https://lmhds.github.io/) hosted on GitHub Pages.

## Updating the site

- Edit `index.html` to change the biography, links, news, publications or projects. Each section has a matching navigation anchor.
- Replace the initials with a portrait by adding a web-ready image to `assets/` and updating the `portrait` image in `index.html`.
- Each publication links to its own figure and BibTeX file in `assets/`. The links work directly, and `site.js` adds a larger preview and citation copying.
- Update `style.css` for typography, spacing and mobile layout.

Run `python3 -m http.server 8000` from the repository directory and open [localhost:8000](http://localhost:8000/). GitHub Pages serves the root of `main` without a build step.

## Credits

The layout takes inspiration from [Jiayi Tian’s homepage](https://github.com/TTTTTTris/TTTTTTris.github.io) and [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io). The site uses original HTML, CSS and JavaScript.

The [ReSTAR](https://github.com/LMHDS/ReSTAR) illustration comes from the project repository. The Beyond MACs chart plots the data from [Figure 1 of the preprint](https://arxiv.org/pdf/2511.17971).
