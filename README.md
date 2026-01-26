# 🧭 React Router DOM - Complete Guide

## 📚 Table of Contents

1. [What is React Router DOM?](#what-is-react-router-dom)
2. [Key Concepts](#key-concepts)
3. [Project Structure](#project-structure)
4. [Core Components Explained](#core-components-explained)
5. [How This Project Works](#how-this-project-works)
6. [Important Hooks](#important-hooks)
7. [Quick Reference](#quick-reference)

---

## 🎯 What is React Router DOM?

Think of **React Router DOM** as a traffic controller for your React application. In a traditional multi-page website, when you click a link, the entire page reloads and you get a completely new HTML file. But with React Router DOM, we can create **Single Page Applications (SPAs)** where different components are shown/hidden based on the URL without reloading the page.

### Why Do We Need It?

- **Faster Navigation**: No full page reloads
- **Better User Experience**: Smooth transitions between pages
- **URL Bookmarking**: Users can bookmark specific pages
- **Browser History**: Back/Forward buttons work correctly

---

## 🔑 Key Concepts

### 1. **BrowserRouter** - The Container

```jsx
<BrowserRouter>
  <App />
</BrowserRouter>
```

This wraps your entire app and enables routing. It listens to URL changes and tells React what to display.

### 2. **Routes** - The Map

```jsx
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/About" element={<About />} />
</Routes>
```

`Routes` is like a map that says "if the URL is '/', show Home component. If it's '/About', show About component."

### 3. **Route** - Individual Path

Each `Route` is one rule: "For this path, show this component"

### 4. **Link & NavLink** - Navigation

- **`Link`**: Simple navigation (like `<a href>` but without page reload)
- **`NavLink`**: Like Link but with extra powers to highlight the active link

### 5. **Dynamic Routes** - Variable Paths

```jsx
<Route path="/user/:username" element={<UserDashboard />} />
```

The `:username` is a variable. When you visit `/user/john`, the component receives `username = "john"`

---

## 📁 Project Structure

```
React_Router_Dom/
├── src/
│   ├── App.jsx                    ← Main routing setup
│   ├── main.jsx                   ← Entry point (contains BrowserRouter)
│   ├── Navbar/
│   │   └── Headers.jsx            ← Navigation links (Link & NavLink)
│   ├── Home/
│   │   ├── Home.jsx               ← "/" route
│   │   ├── About.jsx              ← "/About" route
│   │   ├── Contactus.jsx          ← "/Contact" route
│   │   ├── UserDashboard.jsx      ← "/user/:username" route (dynamic)
│   │   └── Githubpage.jsx         ← "/github/:username" route (dynamic)
│   └── Footer/
│       └── Footer.jsx             ← Footer component
```

---

## 🔧 Core Components Explained

### 1. **App.jsx** - The Routing Blueprint

```jsx
function App() {
  return (
    <>
      <Headers />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contactus />} />
        <Route path="/user/:username" element={<UserDashboard />} />
        <Route path="/github/:username" element={<Githubpage />} />
      </Routes>
      <Footer />
    </>
  );
}
```

**What's happening here?**

- `<Headers />` always shows (Navbar)
- `<Routes>` decides which page component to show based on URL
- `<Footer />` always shows
- Only one `<Route>` element is displayed at a time

### 2. **Headers.jsx** - Navigation with Links

```jsx
import { Link, NavLink } from "react-router-dom";

<Link to="/" className="...">
  {/* Logo - clicking goes to home */}
</Link>

<NavLink
  to="/"
  className={({ isActive }) =>
    isActive ? "text-orange-700" : "text-gray-700"
  }
>
  Home
</NavLink>
```

**What's the difference?**

- **`Link`**: Basic navigation. Click it → URL changes → that component shows
- **`NavLink`**: Same as Link, BUT gives you access to `isActive` state. Perfect for highlighting the current page in the menu!

### 3. **UserDashboard.jsx** - Using Dynamic Routes

```jsx
import { useParams } from "react-router-dom";

const UserDashboard = () => {
  const { username } = useParams();  ← Extract from URL

  return <h2>Welcome Mr. {username}</h2>
}
```

**How it works:**

- User visits `/user/john`
- `useParams()` hook extracts `username = "john"` from the URL
- Component displays: "Welcome Mr. john"
- User visits `/user/sarah`
- Same component is reused, but now `username = "sarah"`
- Component displays: "Welcome Mr. sarah"

---

## 🎬 How This Project Works

### Step-by-Step Flow:

1. **App starts** → `main.jsx` loads with `BrowserRouter` wrapper
2. **User sees** → Headers (navbar) + Home component + Footer
3. **User clicks** → "About" link in navbar
4. **Behind the scenes** → URL changes to `/About`
5. **React Router** → Matches `/About` with the About route
6. **Component updates** → Home is hidden, About is shown
7. **Page stayed the same** → No reload! Headers and Footer remain

### Example Navigation:

```
Click "Home" → URL: /           → Show: Home component
                 ↓
Click "About" → URL: /About     → Show: About component
                 ↓
Click "Contact" → URL: /Contact → Show: Contactus component
                 ↓
Click on user link → URL: /user/john → Show: UserDashboard with {username: "john"}
```

---

## 🪝 Important Hooks

### 1. **useParams()** - Get URL Parameters

```jsx
// Route: /user/:username
const { username } = useParams(); // Gets "username" from URL
```

**Real Example:**

- URL: `/user/rahul` → `username = "rahul"`
- URL: `/github/akshay` → `username = "akshay"`

### 2. **useNavigate()** - Programmatic Navigation

```jsx
import { useNavigate } from "react-router-dom";

const MyComponent = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/About"); // Go to About page
  };

  return <button onClick={handleClick}>Go to About</button>;
};
```

Use this when you want to navigate after form submission, button click, etc.

### 3. **useLocation()** - Get Current URL Info

```jsx
import { useLocation } from "react-router-dom";

const MyComponent = () => {
  const location = useLocation();
  console.log(location.pathname); // Current path, like "/About"
};
```

### 4. **useSearchParams()** - Get Query Parameters

```jsx
// URL: /search?keyword=react&sort=date
const [searchParams] = useSearchParams();
const keyword = searchParams.get("keyword"); // "react"
const sort = searchParams.get("sort"); // "date"
```

---

## 📋 Quick Reference

### Installation

```bash
npm install react-router-dom
```

### Basic Setup (in main.jsx)

```jsx
import { BrowserRouter } from "react-router-dom";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
```

### Common Components & Hooks

| Feature             | Use Case                       | Example                                                |
| ------------------- | ------------------------------ | ------------------------------------------------------ |
| `<Routes>`          | Container for all routes       | `<Routes><Route .../></Routes>`                        |
| `<Route>`           | Define path + component        | `<Route path="/about" element={<About/>}`              |
| `<Link>`            | Navigation without page reload | `<Link to="/about">About</Link>`                       |
| `<NavLink>`         | Link with active state         | `<NavLink to="/about" className={({isActive}) => ...}` |
| `useParams()`       | Extract URL parameters         | `const {id} = useParams()`                             |
| `useNavigate()`     | Programmatic navigation        | `navigate("/path")`                                    |
| `useLocation()`     | Get current location           | `const location = useLocation()`                       |
| `useSearchParams()` | Get query strings              | `const [params] = useSearchParams()`                   |

---

## 🎓 Learning Tips

1. **Think URLs first** - Plan your app's URLs before components
2. **NavLink for navigation** - Use NavLink in your navbar/menus for active styling
3. **Dynamic routes are reusable** - One UserDashboard component works for any username
4. **Always wrap with BrowserRouter** - Without it, routing won't work
5. **Test navigation** - Make sure browser back/forward works correctly

---

## 🚀 Practice Exercises

1. Add a new route `/services` with a Services component
2. Create a dynamic route `/product/:id` and display product details
3. Add a "404 Not Found" page for invalid routes using `<Route path="*" />`
4. Use `useNavigate()` to redirect users after a button click

---

**Remember**: React Router is just a smart traffic controller that matches URLs to components. Once you understand that concept, everything else is just variations! 🎯
