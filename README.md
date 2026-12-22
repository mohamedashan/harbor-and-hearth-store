# Harbor & Hearth

A small, semantic HTML storefront with a shared CSS and vanilla JavaScript layer for thoughtfully made home goods.

## Pages

- `index.html` — storefront home page
- `products.html` — product catalogue
- `product.html` — featured product detail
- `about.html` — brand story and values
- `faq.html` — frequently asked questions
- `shipping-returns.html` — delivery and returns policy
- `contact.html` — customer support form
- `checkout.html` — static checkout form
- `404.html` — not-found page
- `sitemap.xml` and `robots.txt` — static crawl guidance

## Run locally

Open `index.html` directly in a browser, or serve this directory with any static file server. The site keeps its content in semantic HTML and uses the shared `styles.css` and `app.js` files for responsive presentation and progressive enhancement.

For a local server with Python, run `python3 -m http.server 8000` from the repository root and visit `http://localhost:8000`. This mirrors the relative-link behavior used by static hosting more closely than opening files directly.

## Repository

This project is designed to be hosted as a static public repository, including GitHub Pages if desired.

## Contributing

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for the project boundaries, review workflow, and local testing guidance. Please read [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) before participating. Security concerns should follow [`SECURITY.md`](SECURITY.md) rather than being posted publicly.

## License

Released under the MIT License. See `LICENSE`.


## Current storefront notes

The prototype now explains its focused collection, maker relationships, packaging, delivery availability, and support options. Checkout and contact forms use native HTML fields and remain suitable for a static demo.


## Gift-friendly browsing

The home page and catalogue include a small gift guide. Checkout supports gift wrapping, recipient details, and delivery preferences while keeping the site a static prototype with no payment processing.


## Recent improvements

The storefront now gives visitors more guidance before ordering, connects care details to the FAQ, and captures optional context for gifts and support requests without adding scripts or a backend.


## Recent guidance

The storefront now gives visitors clearer ways to choose, gift, care for, and plan around Harbor & Hearth pieces while staying a simple semantic HTML prototype.


## Current guidance

Visitors can now browse by room, understand how small-batch pieces are checked, and share practical delivery or support preferences through the existing static forms.


## UI and interactions

The storefront now includes a responsive shared design system in `styles.css` and a dependency-free interaction layer in `app.js`. Visitors can use the mobile menu, switch themes, search the collection and FAQ, add items to a local basket count, and receive clear static-form feedback.

Theme and basket preferences tolerate restricted browser storage and stay synchronized across open tabs. Search controls expose live result summaries, while FAQ and product filters retain keyboard-friendly semantics.


## Interaction details

Search controls now provide clear actions and friendly empty states. The menu closes after navigation, the theme can follow the device setting, and checkout explains its static-demo behavior before a request is submitted.
