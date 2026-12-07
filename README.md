# Course Notebook

A student portfolio for SITE 1101 Project 04, built with plain HTML, CSS, and
JavaScript. The pages are static and have no build step or runtime dependencies.

## Project structure

- `index.html`, `about.html`, and `projects.html` are the portfolio pages.
- `.nojekyll` supports root-based GitHub Pages publishing without Jekyll processing.
- `assets/css/site.css` contains the shared responsive styles.
- `assets/icons/github-mark.svg` is the locally stored GitHub mark.
- `assets/images/portrait.jpg` is the portrait used on Home.
- `assets/images/course/` contains the original course illustrations.
- `assets/images/demos/` contains captures of successful practice-demo states.
- `assets/js/about-game.js` contains the About matching game.
- `demos/python-calculator/calculator.py` is the downloadable Python practice
  source.
- `demos/todo/`, `demos/quiz/`, and `demos/unit-converter/` contain static
  browser demos and their page-specific scripts.

## Preview

From the repository root, start a local static server:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000/` in a browser. Stop the server with Ctrl+C.

## Run the Python calculator

From the repository root, run:

```sh
python3 demos/python-calculator/calculator.py
```

Enter the first number, an operator (`+`, `-`, `*`, or `/`), and the second
number when prompted. The program validates operands and operators and reports
division by zero as an error.

## Deployment

The intended GitHub Pages URL is <https://emilveliyev123456.github.io/>.

This repository is prepared for a root-based Pages deployment from `main`.
Deployment has not been verified yet.
