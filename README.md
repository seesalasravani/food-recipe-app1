# 🍽️ FoodieExpress — Food Recipe Restaurant App

A full-stack restaurant ordering application built with **React.js**, **React Bootstrap**, and **Firebase**.  
Browse dishes fetched live from [TheMealDB API](https://www.themealdb.com), add them to cart, and place table orders — all saved to Firestore.

---

## 📁 Folder Structure

```
food-recipe-app/
├── public/
│   └── index.html                   # HTML shell (Google Fonts linked here)
├── src/
│   ├── components/
│   │   ├── Navbar.jsx               # Sticky top nav (search, cart, user)
│   │   ├── RecipeCard.jsx           # Dish card with add-to-cart & favourite
│   │   ├── CartItem.jsx             # Single row inside Cart page
│   │   └── ProtectedRoute.jsx       # Route guard (auth + table check)
│   ├── pages/
│   │   ├── Login.jsx                # Email/password login
│   │   ├── Signup.jsx               # Create account
│   │   ├── TableSelect.jsx          # Pick your table after login
│   │   ├── Home.jsx                 # Recipe browsing & search
│   │   ├── Cart.jsx                 # Cart page with totals
│   │   ├── OrderSummary.jsx         # Confirm order → save to Firestore
│   │   ├── Favorites.jsx            # Saved favourite dishes
│   │   └── OrderHistory.jsx         # Past orders from Firestore
│   ├── context/
│   │   ├── AuthContext.jsx          # Firebase auth state + table number
│   │   └── CartContext.jsx          # Cart & favourites (localStorage)
│   ├── services/
│   │   └── mealdbService.js         # All TheMealDB API calls + helpers
│   ├── firebase/
│   │   └── config.js                # ← PASTE YOUR FIREBASE CONFIG HERE
│   ├── styles/
│   │   └── custom.css               # Full design system (3 000+ lines)
│   ├── App.jsx                      # Router + providers
│   └── index.js                     # React entry point
├── package.json
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔐 Authentication | Firebase Email/Password (login + signup) |
| 🪑 Table Selection | Visual grid of 12 tables, stored per user in Firestore |
| 🍽️ Live Recipes | TheMealDB API — categories, search, detail fetch |
| 🛒 Cart | Add / remove / update qty, persisted in localStorage |
| ❤️ Favourites | Toggle heart on any dish, stored in localStorage |
| 📦 Place Order | Saved to Firestore `orders` collection with full bill |
| 📋 Order History | Fetches past orders from Firestore, accordion view |
| 🔍 Search | Real-time search with 400ms debounce |
| 📱 Responsive | Mobile-first, works on all screen sizes |

---

## 🚀 Setup Instructions

### Step 1 — Clone / Download the project

```bash
git clone <your-repo-url>
cd food-recipe-app
```

### Step 2 — Install dependencies

```bash
npm install
```

### Step 3 — Set up Firebase

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"** and follow the wizard
3. Inside the project, click the **web icon `</>`** to add a web app
4. Copy the `firebaseConfig` object shown
5. Open `src/firebase/config.js` and replace the placeholder values:

```js
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",              // ← paste here
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};
```

### Step 4 — Enable Firebase Authentication

1. In Firebase Console → **Authentication** → **Sign-in method**
2. Enable **Email/Password**
3. Click **Save**

### Step 5 — Create Firestore Database

1. Firebase Console → **Firestore Database** → **Create database**
2. Choose **"Start in test mode"** (for development)
3. Select a region and click **Enable**

### Step 6 — Create Firestore Index (for Order History)

The Order History page queries `orders` filtered by `userId` and ordered by `createdAt`.  
Firestore requires a **composite index** for this.

When you first visit the Orders page, a link will appear in the **browser console** — click it to auto-create the index in ~1 minute.

Alternatively, create it manually:
- Collection: `orders`
- Fields: `userId` (Ascending), `createdAt` (Descending)

### Step 7 — Start the development server

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🗺️ App Flow

```
/login  →  /signup
    ↓
/select-table   (pick Table 1–12)
    ↓
/               (Home — browse & search recipes)
    ↓
/cart           (review items, see totals)
    ↓
/order-summary  (confirm & place order → Firestore)
    ↓
/orders         (view all past orders)

/favorites      (dishes you hearted ❤️)
```

---

## 🔌 API Reference — TheMealDB

All calls are made from `src/services/mealdbService.js`.

| Function | Endpoint | Used In |
|---|---|---|
| `fetchCategories()` | `/categories.php` | Home (chips) |
| `fetchMealsByCategory(cat)` | `/filter.php?c=` | Home |
| `fetchMealDetails(id)` | `/lookup.php?i=` | Home (card data) |
| `searchMeals(query)` | `/search.php?s=` | Navbar search |

Prices are generated deterministically from `meal.idMeal` so they are stable across renders:
```js
export const generatePrice = (id) => 100 + (parseInt(id) % 401); // ₹100–₹500
```

---

## 🏗️ State Management

### AuthContext
- `currentUser` — Firebase user object
- `tableNumber` — stored in Firestore and local state
- `signup()`, `login()`, `logout()`, `selectTable()`

### CartContext
- `items[]` — cart items with `{id, name, image, price, qty}`
- `favorites[]` — hearted dishes
- `addItem`, `removeItem`, `updateQty`, `clearCart`
- `toggleFavorite`, `isFavorite`, `isInCart`
- `cartTotal`, `cartCount`
- Persisted via **localStorage**

---

## 🎨 Design System

- **Fonts**: Playfair Display (headings) + Nunito (body)
- **Primary**: `#FF5722` (Saffron orange)
- **Accent**: `#FF9800` (Amber)
- **Background**: `#F7F3EE` (Warm cream)
- **Cards**: White with `border-radius: 16px` and soft shadows
- Inspired by Swiggy / Zomato UI patterns

---

## 📦 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6 |
| UI | React Bootstrap 2, Bootstrap 5, Bootstrap Icons |
| State | Context API + useReducer |
| Backend | Firebase Authentication |
| Database | Firebase Firestore |
| API | TheMealDB (free, no key needed) |
| HTTP | Axios |
| Persistence | localStorage (cart + favourites) |

---

## 🐛 Troubleshooting

| Problem | Fix |
|---|---|
| "Firebase: Error (auth/invalid-credential)" | Check your API key in `config.js` |
| Orders page is empty | Create the Firestore composite index (see Step 6) |
| Recipes not loading | TheMealDB may be rate-limiting; wait 30 seconds |
| White screen on start | Check browser console; likely missing Firebase config |

---

## 📄 License

MIT — free to use and modify.
