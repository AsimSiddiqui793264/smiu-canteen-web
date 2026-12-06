# SMIU Canteen Ordering

A responsive canteen ordering demo for SMIU students. Browse meals, snacks, and drinks, filter the menu, add items to a cart, and see the total update instantly before placing a sample order.

## Features

- Responsive Bootstrap 5.3.3 layout with a collapsible navigation bar
- Menu cards with live search and category filters
- Shopping cart with quantity counts, item removal, clear-cart control, and live total
- Checkout form validation for required fields, email format, and minimum password length
- Order confirmation modal
- Dark mode toggle and today's special
- Built with HTML, CSS, JavaScript, jQuery, and Bootstrap; no database or backend required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a browser.

The page loads Bootstrap, jQuery, and the Google Fonts used by the design from their CDNs, so an internet connection is needed for those assets.

## Project structure

```text
.
├── index.html
├── css/
│   └── style.css
└── js/
    └── script.js
```

## Technologies and lab concepts

- **HTML and Bootstrap 5:** responsive navigation, grid, cards, form controls, alert, and modal
- **CSS:** custom responsive styling, hover states, and light/dark theme colors
- **JavaScript:** menu data, cart calculations, checkout validation, and event handling
- **jQuery:** document-ready setup, dynamic menu/cart updates, selectors, and visual effects

## Demo note

This is a front-end learning project. Orders are not sent to a canteen, and customer details are not saved or emailed. The checkout confirmation is for demonstration only; do not enter a real password.
