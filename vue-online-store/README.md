# Vue Online Store

This is a project for a simple online store built with Vue.js.

## Project Setup

To run this project locally, follow these steps:

1.  Clone the repository or download the files.
2.  Navigate to the project directory: `cd vue-online-store`
3.  Install the dependencies: `npm install`
4.  Start the development server: `npm run dev`

## Features

This document tracks the features implemented in the project.

### Initial Setup

- Created the basic Vue.js project structure.
- Added Vue Router for navigation.
- Added Pinia for state management.
- Included Bootstrap for styling.
- Created the main components: `ProductList`, `ProductCard`, `ShoppingCart`, and `Navbar`.
- Added sample product data.

### Search Bar

- **Date:** 2025-11-02
- **Description:** Implemented a search bar in the navigation to allow users to filter products by name.
- **Changes:**
  - Created a new Pinia store `src/stores/products.js` to manage product state, including the search term and filtered products.
  - Added a search input to `src/components/Navbar.vue` that updates the search term in the `products` store.
  - Modified `src/components/ProductList.vue` to display the filtered products from the `products` store.

### Product Details Page

- **Date:** 2025-11-02
- **Description:** Created a dedicated page for each product to show more detailed information.
- **Changes:**
  - Added a new route `/product/:id` to `src/router/index.js`.
  - Created the `src/components/ProductDetails.vue` component to display the product details.
  - The component fetches product information based on the ID from the URL.
  - Modified `src/components/ProductCard.vue` to link to the details page for each product.

### Product Categories

- **Date:** 2025-11-02
- **Description:** Added functionality to filter products by category.
- **Changes:**
  - Added a `category` field to each product in `src/data/products.json`.
  - Created the `src/components/CategoryNav.vue` component to display a list of categories.
  - Updated the `products` store to manage the selected category and filter products accordingly.
  - Modified `src/components/ProductList.vue` to include the category navigation and display products based on the selected category.

### Shopping Cart Improvements

- **Date:** 2025-11-02
- **Description:** Improved the shopping cart to allow users to update item quantities.
- **Changes:**
  - Updated the `cart` store (`src/stores/cart.js`) with an action to update item quantities.
  - Modified the `itemCount` getter to reflect the total number of items.
  - Updated `src/components/ShoppingCart.vue` to include buttons for increasing and decreasing item quantities.

### User Authentication

- **Date:** 2025-11-02
- **Description:** Implemented a basic user authentication system.
- **Changes:**
  - Created a `user` store (`src/stores/user.js`) to manage user state.
  - Created `src/components/Login.vue` and `src/components/Profile.vue` components.
  - Added routes for `/login` and `/profile` with a navigation guard to protect the profile page.
  - Updated `Navbar.vue` to conditionally display Login, Profile, and Logout links.

### Checkout Process

- **Date:** 2025-11-02
- **Description:** Added a simulated checkout process.
- **Changes:**
  - Created the `src/components/Checkout.vue` component with a form for shipping information.
  - Added a `/checkout` route, protected by authentication.
  - Added a "Checkout" button to the shopping cart.
  - Added a `clearCart` action to the `cart` store, which is called after a successful order.

### Customer Reviews

- **Date:** 2025-11-02
- **Description:** Added a customer review system.
- **Changes:**
  - Added a `reviews` array to each product in `src/data/products.json`.
  - Created `src/components/ProductReviews.vue` to display reviews and `src/components/ReviewForm.vue` to add new reviews.
  - Updated `ProductDetails.vue` to include the new review components.
  - Added an `addReview` action to the `products` store.

### Wishlist

- **Date:** 2025-11-02
- **Description:** Implemented a wishlist feature.
- **Changes:**
  - Created a `wishlist` store (`src/stores/wishlist.js`) to manage wishlist items.
  - Added an "Add to Wishlist" button to the `ProductDetails.vue` component.
  - Created the `src/components/Wishlist.vue` component to display wishlist items.
  - Added a `/wishlist` route, protected by authentication.
  - Added a link to the wishlist in the `Navbar.vue` component.

### General Improvements (Nov 2025)

- **Date:** 2025-11-02
- **Description:** Implemented a new home page, fixed the search logic, and added a contact page.
- **Changes:**
  - Created a new `Home.vue` component with a hero section and featured products.
  - Updated the router to use `Home.vue` as the main page.
  - Changed the logo name to "Nexcare".
  - Fixed the search logic to work across all categories.
  - Created a `Contact.vue` component with a contact form and information.
  - Added a `/contact` route and a link in the navbar.
