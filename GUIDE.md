# Bookish Life - Project Creation Guide

This guide outlines the logical steps to recreate the "Bookish Life" e-commerce application from scratch.

## Prerequisites
- Node.js (v18+)
- npm or yarn
- Basic knowledge of React, TypeScript, and Tailwind CSS

---

## Step 1: Project Initialization
Create a new Vite project with React and TypeScript.

```bash
npm create vite@latest bookish-life -- --template react-ts
cd bookish-life
npm install
```

## Step 2: Install Dependencies
Install the necessary libraries for routing, styling, and icons.

```bash
# Core dependencies
npm install react-router lucide-react

# Tailwind CSS (v4)
npm install tailwindcss @tailwindcss/vite
```

## Step 3: Configure Tailwind CSS
Configure Vite to use Tailwind CSS v4.

1. Update `vite.config.ts` to include the Tailwind plugin.
2. Add the Tailwind directive to `src/index.css`:
   ```css
   @import "tailwindcss";
   ```

## Step 4: Project Structure
Organize the `src` folder for scalability.

```
src/
├── assets/
├── components/   # Reusable UI components
├── context/      # Global state (Cart, Toast)
├── pages/        # Route components
├── services/     # API calls
├── types/        # TypeScript interfaces
├── App.tsx       # Layout component
└── main.tsx      # Entry point & Router config
```

## Step 5: Define Types
Create `src/types/index.ts` to define the data structures for Books and Cart items. This ensures type safety throughout the app.

- `Book`: Represents a book from the Google Books API.
- `CartItem`: Extends `Book` with a `quantity` field.

## Step 6: API Service
Create `src/services/api.ts` to handle communication with the Google Books API.
- Implement `searchBooks(query, startIndex)` for fetching lists.
- Implement `getBookDetails(id)` for fetching single book details.

## Step 7: State Management (Context)
Implement global state using React Context.

1. **Cart Context** (`src/context/CartProvider.tsx`):
   - Manage `cart` state (add, remove, update quantity, clear).
   - Persist data to `localStorage`.
   - Calculate `totalItems` and `totalPrice`.

2. **Toast Context** (`src/context/ToastProvider.tsx`):
   - Manage temporary notification messages (`success`, `error`, etc.).
   - Create a custom hook `useToast()` for easy access.

## Step 8: Building Components
Build the reusable UI blocks.

- **Header**: Navigation and Cart counter badge.
- **Footer**: Static links and copyright info.
- **BookCard**: Displays book thumbnail, title, author, and price.
- **BookDetailsModal**: A modal overlay showing full book description and details.
- **CartItem**: A row in the cart allowing quantity adjustment.
- **Toast**: The visual notification component.

## Step 9: Implementing Pages
Connect the logic and components into full pages.

1. **Home Page** (`src/pages/Home.tsx`):
   - State for `query`, `books`, `loading`, `pagination`.
   - Search form handling.
   - Grid display of `BookCard`s.
   - Pagination controls.
   - Integration with `BookDetailsModal`.

2. **Cart Page** (`src/pages/Cart.tsx`):
   - List of `CartItem`s.
   - Order Summary section.
   - Checkout logic (using `useToast` and `clearCart`).
   - Empty state handling.

## Step 10: Routing Setup
Configure React Router v7 in `src/main.tsx`.

1. Define routes using `createBrowserRouter`.
2. Use `App.tsx` as the Layout component (rendering `Header`, `Outlet`, `Footer`).
3. Define child routes:
   - `/` -> `Home`
   - `/cart` -> `Cart`

## Step 11: Styling & Polish
Refine the UI using Tailwind CSS classes.

- **Color Palette**: Use `slate` for neutrals and `blue`/`emerald` for actions.
- **Typography**: Clean sans-serif fonts.
- **Icons**: Replace text/emojis with `lucide-react` icons (`ShoppingCart`, `Search`, `BookOpen`, etc.).
- **Animations**: Add hover effects, transitions, and backdrop blurs.

## Step 12: Build & Deploy
Build the application for production.

```bash
npm run build
```

The output will be in the `dist/` folder, ready to be deployed to Vercel, Netlify, or GitHub Pages.
