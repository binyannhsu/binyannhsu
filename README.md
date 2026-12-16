# Avian Eco-Evolutionary Physiology Lab

Website of Bin-Yan Hsu's lab, Department of Life Science, Tunghai University (Taichung, Taiwan).
It replaces the old Weebly site at binyannhsu.weebly.com.

The site is plain HTML and CSS with no build step, so it can be hosted on GitHub Pages as is.

## Pages

| File | Page |
| --- | --- |
| `index.html` | Home: research overview, highlights, news |
| `research.html` | Six research themes |
| `publications.html` | Journal papers (with search box) and conference presentations |
| `people.html` | PI, current members, alumni |
| `profile.html` | PI CV: positions, education, grants, peer review |

Shared styles are in `assets/css/style.css`, the menu and publication search in `assets/js/main.js`.

## Common edits

- **Add a news item:** in `index.html`, copy a `<li>` inside `<ul class="timeline">` and put it at the top. Add `class="highlight"` for an amber dot.
- **Add a paper:** in `publications.html`, copy a `<li class="pub">` block into the right year (add a new `<h2 class="pub-year">` + `<ol class="pubs">` for a new year). Wrap your own name in `<b>…</b>`.
- **Add a person:** in `people.html`, copy a `<div class="person">` block. To use a photo instead of the initial, put it in `assets/img/people/` and write `<span class="avatar" style="background-image:url('assets/img/people/name.jpg')"></span>`.
- **Photos:** all images from the old Weebly site are in `assets/img/photos/` (page banners and captioned photos) and `assets/img/logos/` (institution, funder and conference logos). The lab logo is `assets/img/logo.png`. Files such as PDFs live in `assets/files/`.
- **Swap a banner:** replace the file in `assets/img/photos/` with one of the same name, or change the `background-image:url(...)` in the page.
- **Header and footer** are repeated in each page; change all five files when you edit them.

## Publishing with GitHub Pages

Settings → Pages → Build and deployment → Source: *Deploy from a branch*, Branch: `main`, folder `/ (root)`.

Because this repository is named `binyannhsu`, the site will be at `https://binyannhsu.github.io/binyannhsu/`.
To get the shorter `https://binyannhsu.github.io/`, rename the repository to `binyannhsu.github.io`.
(Note: a repository named exactly like your username is also shown as the README on your GitHub profile.)

To preview locally: `python3 -m http.server` in this folder, then open http://localhost:8000.
