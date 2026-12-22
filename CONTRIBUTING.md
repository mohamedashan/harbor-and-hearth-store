# Contributing to Harbor & Hearth

Thanks for helping improve this small storefront.

## Local preview

Open `index.html` directly in a browser, or run a simple static server from the project directory:

```sh
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Project boundaries

The storefront uses semantic HTML with a shared `styles.css` visual layer and a small vanilla `app.js` enhancement layer. Keep the UI lightweight, accessible, and dependency-free; do not add a framework or build step without a documented project decision.

## Content and accessibility

Keep page language clear, use one meaningful `h1` per page, preserve logical heading order, label every form control, and use descriptive link text. Check keyboard-friendly native HTML elements such as links, buttons, lists, tables, and forms before opening a pull request.

## Pull requests

Explain the user-facing improvement, keep changes focused, and check that internal links resolve. A pull request should include a short testing note describing how the static pages were reviewed.

## Suggested workflow

1. Open an issue or describe the change clearly before starting larger work.
2. Create a focused branch from `main` and keep unrelated cleanup out of it.
3. Run `python3 -m http.server 8000` and review each affected page in a browser, including mobile navigation, theme switching, product filtering, FAQ search, form feedback, and basket/theme updates across two open tabs.
4. Use small, descriptive commits so the history explains the contribution.
5. Open a pull request using the repository template and link the relevant issue.
