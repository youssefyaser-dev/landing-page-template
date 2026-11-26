# landing-page-template

A responsive one-page landing site: header, hero, three features, pricing, contact form and footer. Plain HTML, CSS and a little JavaScript. No framework, no build step.

## Use it

Open `index.html`. Replace the placeholder text (product name, headline, features, plans, footer). Colours and spacing are at the top of `style.css`.

The contact form validates name, email and message in the browser (`form.js`). It does not send anything yet: connect it to your backend or a form service where the comment in `form.js` says so.

## Tests

    node test.js

Tests the validation function. `output.txt` is a test run.

## Notes

All text and prices are placeholders. The layout adapts down to phone width with CSS grid and one media query.

