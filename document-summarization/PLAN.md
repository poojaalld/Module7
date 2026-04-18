# Flipkart-Inspired E-Commerce App Plan

## Summary
Build a new lab-sized full-stack e-commerce app in this repo as a React + Vite frontend and Node + Express backend, following the same structure as the existing modules. The app will be a Flipkart-inspired MVP store, not a multi-seller marketplace.

Chosen defaults:
- Scope: MVP store
- Auth/checkout: simulated end-to-end flows
- Persistence: seed/in-memory for v1
- UX: responsive storefront plus a simple admin panel
- Goal: easy to run locally, demo-friendly, and testable without external services

## Implementation Changes
### App shape
- Create a new top-level module such as `ecommerce-app/` with `frontend/`, `backend/`, and `README.md`.
- Keep the repo convention:
  - `frontend`: Vite + React single-page app
  - `backend`: Express REST API
- Use a shared “demo seed” dataset on the backend for categories, products, users, carts, and orders.

### Frontend
- Build these user-facing screens/flows:
  - Home page with hero banner, category strip, featured deals, product grid
  - Product listing page with search, category filter, price sorting, rating filter
  - Product detail page with image gallery, price, discount badge, stock state, delivery promise, add-to-cart
  - Cart page with quantity controls, remove item, price summary
  - Checkout page with shipping form, payment-method selection, order review, place-order
  - Auth views for sign up and sign in
  - My Orders page with order list and status badges
- Build these admin-facing screens:
  - Admin login gate based on seeded admin user
  - Product management page with add, edit, delete, and inventory update
  - Orders overview page showing placed demo orders
- State management:
  - Use React local state plus context for auth/cart
  - Persist cart/auth session in `localStorage`
- UI behavior:
  - Mobile-first responsive layout
  - Loading, empty, and error states on every data-driven page
  - “Flipkart-like” visual direction with bold marketplace styling, sale callouts, and trust badges

### Backend
- Expose REST endpoints for:
  - `GET /api/health`
  - `GET /api/categories`
  - `GET /api/products`
  - `GET /api/products/:id`
  - `POST /api/auth/signup`
  - `POST /api/auth/login`
  - `GET /api/cart/:userId`
  - `POST /api/cart/:userId/items`
  - `PATCH /api/cart/:userId/items/:itemId`
  - `DELETE /api/cart/:userId/items/:itemId`
  - `POST /api/orders`
  - `GET /api/orders/:userId`
  - `GET /api/admin/products`
  - `POST /api/admin/products`
  - `PUT /api/admin/products/:id`
  - `DELETE /api/admin/products/:id`
  - `GET /api/admin/orders`
- Use in-memory stores seeded at server start.
- Simulate auth with backend-issued demo tokens and role metadata.
- Simulate payment by accepting payment method input and returning `paymentStatus: "confirmed"` without gateway integration.
- Validate required fields and return clear `400` errors for invalid payloads.
- Reduce stock when an order is placed and prevent checkout if quantity exceeds stock.

### User specifications
- Shopper can browse products without login.
- Shopper must log in to place an order or view order history.
- Shopper can search by name, filter by category, sort by price/rating, and inspect product details.
- Shopper can add/remove/update items in cart and see computed totals.
- Shopper can complete checkout with address, phone, payment method, and order confirmation.
- Shopper can view past orders with items, totals, and statuses.
- Admin can sign in, manage products, update stock, and review orders.
- System must show clear validation messages, guard invalid actions, and remain usable on mobile and desktop.

## Public Interfaces and Data Contracts
- Product shape:
  - `id`, `title`, `brand`, `category`, `price`, `originalPrice`, `discountPercent`, `rating`, `reviewCount`, `stock`, `images`, `highlights`, `description`
- User shape:
  - `id`, `name`, `email`, `password`, `role`
- Cart shape:
  - `userId`, `items[]`, `subtotal`, `discount`, `deliveryFee`, `total`
- Order shape:
  - `id`, `userId`, `items[]`, `shippingAddress`, `paymentMethod`, `paymentStatus`, `orderStatus`, `pricing`, `placedAt`
- Auth response:
  - `token`, `user`
- Product list API supports query params:
  - `search`, `category`, `sort`, `minPrice`, `maxPrice`, `minRating`

## Test Plan
### Backend/API tests
- Health endpoint returns `200` and service metadata.
- Product list returns seeded products and correctly applies search/filter/sort query params.
- Product detail returns `404` for invalid id.
- Signup rejects duplicate email and missing required fields.
- Login rejects wrong credentials and returns role-aware user payload for valid credentials.
- Cart add/update/remove endpoints recompute totals correctly.
- Order creation fails for unauthenticated user, empty cart, or insufficient stock.
- Order creation succeeds with valid payload and decreases stock.
- Admin product endpoints reject non-admin access and correctly create/update/delete products.

### Frontend/UI tests
- Home page renders categories, featured deals, and product cards from API data.
- Search/filter/sort update visible product results.
- Product detail page shows pricing, stock, highlights, and add-to-cart state.
- Cart page updates quantity, removes items, and recalculates totals.
- Checkout blocks submission until required shipping/payment fields are completed.
- Successful checkout clears cart and routes user to confirmation or orders page.
- Auth flow stores session and protects orders/admin routes.
- Admin dashboard reflects product CRUD changes in the catalog UI.

### Manual test scenarios
1. Browse catalog as guest, search “phone,” filter by category, open a product.
2. Add two products to cart, modify quantity, verify total changes.
3. Attempt checkout while logged out and confirm redirect to login.
4. Log in as shopper, place order with COD/card mock payment, verify order appears in My Orders.
5. Try ordering more than available stock and verify validation error.
6. Log in as admin, add a new product, edit stock, delete a product, confirm storefront updates.
7. Refresh browser after login/cart changes and confirm persisted state still works.

## Deployment Strategy and Pre-Deployment Checklist
### Deployment strategy
- Frontend:
  - Deploy static Vite build to Vercel or Netlify
- Backend:
  - Deploy Express API to Render, Railway, or Fly.io
- Environment setup:
  - Configure frontend API base URL per environment
  - Enable CORS only for deployed frontend origin
- v1 note:
  - In-memory data is acceptable for demo deployment only; production deployment should switch to MongoDB or PostgreSQL plus persistent object storage for images

### Pre-deployment checklist
- All frontend routes and backend endpoints work in local production build mode
- Environment variables are documented and validated at startup
- CORS, ports, API base URL, and proxy behavior are correct
- Seed admin/shopper credentials are documented for demo use
- Error handling returns user-safe messages and no stack traces
- Auth-protected and admin-protected routes are enforced
- Forms have validation, empty states, and loading states
- Responsive layout is verified on mobile and desktop widths
- Build commands, run commands, and health endpoint are documented in README
- Basic smoke tests are run after deployment:
  - browse catalog
  - login
  - add to cart
  - place order
  - admin product update

## Assumptions
- This is a new module, not an extension of `document-summarization` or `Figma-design`.
- v1 will not include seller onboarding, live payments, recommendations engine, reviews submission, coupons, or real shipment tracking.
- Images can be seeded remote URLs or local demo assets.
- Persistence beyond server restart is intentionally out of scope for the first version.
