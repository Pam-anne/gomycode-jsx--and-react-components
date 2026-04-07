# Product Showcase App - Checkpoint

A polished React application demonstrating a product card interface with a modern theme, custom font, and responsive layout.

## Project Overview

This project uses React and React Bootstrap to present a single product card with:
- a clean visual design
- custom font styling
- a product image with discount and stock badges
- a personalized greeting section
- a responsive layout for both mobile and desktop

## What’s Included

- `src/App.js` — root component and main page structure
- `src/product.js` — product data object used in all components
- `src/components/Name.js` — displays the product title and product badge
- `src/components/Price.js` — displays the product price and savings
- `src/components/Description.js` — product description and CTA button
- `src/components/Image.js` — product image with visual badges
- `src/index.css` — global styles, custom font, and UI polish

## How to Run

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm start
```

Then open http://localhost:3000 in your browser.

## Core Features

### Product display
- Reusable component-based structure
- Product image with hover animation
- Discount badge and stock status label
- Product title with category badge
- Price display with savings indicator
- Add to cart button with hover effect

### Visual styling
- Dark gradient background
- Clean glass-style cards
- Smooth hover transitions and shadows
- Google font import (`Inter`)
- Strong spacing and readable typography

### Personalization
- Dynamic greeting using `firstName`
- Conditional avatar display when name is present
- Styled greeting card with badge and glowing avatar frame

## Customization

### Change the displayed name
Update the `firstName` variable in `src/App.js`:

```js
const firstName = "Pamela";
```

### Change the product details
Edit `src/product.js` and update the product fields:

```js
const product = {
  name: "Premium Wireless Headphones Pro",
  price: "$129.99",
  description: "...",
  image: "...",
  badge: "⭐ Best Seller",
  inStock: true,
  discount: "20% OFF"
};
```

### Modify the design
Update `src/index.css` to change colors, font styles, and card appearance.

## Project Structure

```
product-app/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── Description.js
│   │   ├── Image.js
│   │   ├── Name.js
│   │   └── Price.js
│   ├── App.js
│   ├── index.css
│   ├── index.js
│   └── product.js
├── package.json
└── README.md
```

## Technologies Used

- React
- React Bootstrap
- Bootstrap
- CSS with custom design
- Google Fonts (`Inter`)

## Available Scripts

- `npm start` — run the app locally
- `npm run build` — create production build
- `npm test` — run tests

## Checkpoint Notes

This checkpoint README describes the actual app as built, including the product card interface, styling approach, and how to customize it. It is tailored to the current project state and ready for review.
