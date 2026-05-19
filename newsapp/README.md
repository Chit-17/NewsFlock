# 📰 NewsFlock

NewsFlock is a full-stack, responsive news portal built on the MERN stack. It features user authentication, category-specific news feeds, an interactive global search, and a bookmarks (Saved Articles) system, all wrapped in a sleek, glassmorphic dark-mode user interface with fluid micro-animations.

---

## 🎨 Design Philosophy & UX

* **Visual Theme:** Modern glassmorphism with high-contrast typography, deep-blue and indigo background gradients, and glowing borders.
* **Responsive Layout:** Responsive news grid displaying article sources inside custom category badges.
* **Transitions:** Smooth translation scales on card hover, image zooms, and expanding search inputs.
* **Skeleton Loaders:** Replaced standard loading wheels with custom shimmering skeleton card shims to ease data loading states.

---

## 🚀 Key Features

1. **User Authentication (JWT):** Secure user register and login portal. High-entropy password hashing with `bcryptjs` and request validation.
2. **Category Filtering:** Browse breaking news across multiple categories (General, Business, Entertainment, Health, Science, Sports, Technology).
3. **Interactive Search:** Global search bar in the navigation header that queries NewsAPI's `/everything` endpoint. Supports live route updating via React Router.
4. **Saved Articles (Bookmarks):** Save articles directly to your profile. Mongoose compound unique indexes ensure duplicate links cannot be bookmarked. Remove them dynamically on the "Saved" feed.
5. **User Profile Dashboard:** Displays account metadata, joined date, total saved articles statistics, and supports a secure old-password verified password update form.
6. **Dynamic Greeting Header:** Renders personalized greetings (e.g. "Good Afternoon, Test User 👋") based on the current time of day.
7. **Scroll-to-Top Navigation:** A floating action button that appears dynamically upon scroll depth, providing smooth return navigation to the top.
8. **Keyboard Shortcuts:** Global hotkey `/` focusing the search bar instantly.
9. **Infinite Scroll:** Infinite scroll feed pagination utilizing custom loading spinner rings.
10. **Top Progress Bar:** Top loader progression indicating fetch cycles.

---

## 🛠️ Tech Stack

* **Frontend:** React.js, React Router (v5), Custom HSL CSS, React Infinite Scroll, React Top Loading Bar
* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose Object Modeling)
* **APIs:** NewsAPI

---

## 📂 Project Structure

```bash
newsapp/
├── backend/                  # Express REST Server
│   ├── middleware/
│   │   └── fetchuser.js      # JWT Auth Token Verification Middleware
│   ├── models/
│   │   ├── User.js           # User schema model
│   │   └── SavedArticle.js   # Saved article model linked to User ObjectId
│   ├── routes/
│   │   ├── auth.js           # Signup, Login, and user details fetch routes
│   │   └── articles.js       # Save, Retrieve, and Unsave bookmarks routes
│   ├── db.js                 # MongoDB connection logic
│   ├── index.js              # Server entry point
│   └── package.json
│
├── src/                      # React Frontend Client
│   ├── Components/
│   │   ├── Login.js          # Authentication Login card
│   │   ├── Signup.js         # User registration form
│   │   ├── Navbar.js         # Glassmorphic top navigation with Search input
│   │   ├── News.js           # Feed rendering core (Headline feeds & Search feeds)
│   │   ├── NewsItem.js       # News article cards with bookmark action toggles
│   │   └── Saved.js          # Bookmarks manager listing user-saved articles
│   ├── App.js                # Top-level routing & loading progress provider
│   ├── App.css               # Design system token parameters, keyframes, and layout classes
│   ├── index.js              # Client root mount
│   └── logo.png
│
├── package.json              # Main project scripts
└── README.md
```

---

## 🔑 Backend API Endpoints

### Auth Routes (`/api/auth`)
* `POST /createuser` - Register a new user account.
* `POST /login` - Login to an existing account.
* `POST /getuser` - Fetch authenticated user profile data (Requires `auth-token` header).
* `POST /changepassword` - Secures password updates after comparing current password hashing (Requires `auth-token` header).

### Article Routes (`/api/articles`)
* `POST /save` - Saves a new article payload to the user's bookmarks list (Requires `auth-token` header).
* `GET /saved` - Returns all saved articles for the authenticated user, sorted newest first (Requires `auth-token` header).
* `DELETE /unsave` - Removes an article bookmark from the database matching the provided URL (Requires `auth-token` header).

---

## 💻 Getting Started

### Prerequisites
* Make sure you have **Node.js** and **npm** installed.
* Make sure **MongoDB** is running locally on:
  ```
  mongodb://127.0.0.1:27017/NewsFlock
  ```

### Installation
1. Clone the repository and navigate into the `newsapp` folder:
   ```bash
   cd newsapp
   ```
2. Install frontend dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Install backend dependencies:
   ```bash
   cd backend
   npm install
   cd ..
   ```

### Execution
To start both the frontend and backend servers concurrently, run the following command from the root `newsapp` directory:
```bash
npm run both
```

* **Client Webapp:** [http://localhost:3000](http://localhost:3000)
* **Express API Server:** [http://localhost:5000](http://localhost:5000)
