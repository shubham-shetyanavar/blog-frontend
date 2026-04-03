# MERN Blog Demo Teaching Notes

This README is written as a classroom-friendly guide so you can teach the complete flow step by step without losing track.

---

## Project Goal

Build a very basic MERN blog application with:

- MongoDB database
- Node.js + Express backend
- React frontend
- Tailwind CSS for simple styling
- No authentication

Features:

1. View all blogs
2. Add a blog
3. Click a blog card to see full details

---

## Final Flow to Explain to Students

Teach in this order:

1. What we are building
2. Backend folder structure
3. MongoDB connection
4. Blog model
5. Controller functions
6. Routes
7. Main server file
8. Test backend in browser/Postman
9. Frontend folder structure
10. React routing
11. Blog listing page
12. Add blog form page
13. Blog details page
14. Connect frontend with backend using fetch

---

## Project Folder Structure

```bash
project-root/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── blogController.js
│   ├── models/
│   │   └── Blog.js
│   ├── routes/
│   │   └── blogRoutes.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
└── client/
    ├── src/
    │   ├── components/
    │   │   └── BlogCard.jsx
    │   ├── pages/
    │   │   ├── HomePage.jsx
    │   │   ├── AddBlogPage.jsx
    │   │   └── BlogDetailsPage.jsx
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vite.config.js
    └── README.md
```

---

## Part 1: Backend Explanation

The backend is responsible for:

- connecting to MongoDB
- storing blog data
- sending blog data to frontend
- receiving new blog data from frontend

### Step 1: Install backend packages

Open terminal inside `server` folder:

```bash
npm install
```

Packages used:

npm i

- `express` → to create server
- `mongoose` → to connect MongoDB and define schema
- `cors` → to allow frontend and backend communication
- `dotenv` → to read `.env` variables
- `nodemon` → to restart server automatically during development

```bash
npm install express mongoose cors dotenv nodemon
```

---

### Step 2: Setup `.env`

Create `.env` inside `server`:

```env
MONGO_URI=mongodb+srv://shubhamshetyanavar_db_user:CIXUrks6IVmbxUm0@cluster0.6qtggis.mongodb.net/blog_demo_db
PORT=5000
```

Explain:

- `MONGO_URI` is the MongoDB Atlas connection string
- `PORT=5000` means backend will run on port 5000

---

### Step 3: Create database connection file

File: `server/config/db.js`

Purpose:

- keep database logic separate
- keep `server.js` clean

```js
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
```

Explain:

- `mongoose.connect()` connects the app to MongoDB
- `process.env.MONGO_URI` reads the connection string from `.env`
- if DB connection fails, app stops using `process.exit(1)`

---

### Step 4: Create Blog model

File: `server/models/Blog.js`

Purpose:

- define blog document structure
- tell MongoDB what fields a blog should have

```js
import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    author: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

const Blog = mongoose.model("Blog", blogSchema);

export default Blog;
```

Explain:

- schema defines fields
- all fields are required
- `timestamps: true` automatically adds `createdAt` and `updatedAt`

---

### Step 5: Create controller file

File: `server/controllers/blogController.js`

Purpose:

- keep route logic separate
- write all blog-related functions here

```js
import Blog from "../models/Blog.js";

export const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blogs" });
  }
};

export const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch blog details" });
  }
};

export const createBlog = async (req, res) => {
  try {
    const { title, author, summary, content } = req.body;

    if (!title || !author || !summary || !content) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const blog = await Blog.create({
      title,
      author,
      summary,
      content,
    });

    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ message: "Failed to create blog" });
  }
};
```

Explain each function:

- `getAllBlogs()` → fetch all blogs
- `getBlogById()` → fetch one blog using id
- `createBlog()` → insert new blog into database

---

### Step 6: Create routes file

File: `server/routes/blogRoutes.js`

Purpose:

- map API URLs to controller functions

```js
import express from "express";
import {
  getAllBlogs,
  getBlogById,
  createBlog,
} from "../controllers/blogController.js";

const router = express.Router();

router.get("/", getAllBlogs);
router.post("/", createBlog);
router.get("/:id", getBlogById);

export default router;
```

Explain:

- `GET /api/blogs` → all blogs
- `POST /api/blogs` → add blog
- `GET /api/blogs/:id` → single blog details

---

### Step 7: Main server file

File: `server/server.js`

Purpose:

- initialize express app
- connect DB
- register middleware
- connect routes
- start server

```js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import blogRoutes from "./routes/blogRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Blog API is running");
});

app.use("/api/blogs", blogRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

Explain:

- `cors()` allows frontend requests from another port
- `express.json()` reads JSON data from request body
- `app.use('/api/blogs', blogRoutes)` connects blog routes

---

### Step 8: Backend package.json important point

In backend `package.json`, use:

```json
{
  "type": "module"
}
```

Explain:

- This allows using `import` and `export`
- Without this, Node.js expects `require`

---

### Step 9: Run backend

```bash
npm run dev
```

Expected output:

```bash
MongoDB connected successfully
Server running on http://localhost:5000
```

---

### Step 10: Test backend

Test in browser:

```bash
http://localhost:5000/
```

Expected response:

```bash
Blog API is running
```

Test blogs route:

```bash
http://localhost:5000/api/blogs
```

Initially it may return an empty array:

```json
[]
```

---

## Part 2: Frontend Explanation

The frontend is responsible for:

- displaying all blogs
- showing a form to add blogs
- showing single blog details
- calling backend APIs using `fetch`

---

### Step 11: Create React app with Vite

Inside project root:

```bash
npm create vite@latest client -- --template react
```

Then:

```bash
cd client
npm install
```

---

### Step 12: Install frontend dependencies

```bash
npm install react-router-dom
npm install -D tailwindcss postcss autoprefixer
```

---

### Step 13: Tailwind setup

#### `tailwind.config.js`

```js
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

#### `postcss.config.js`

```js
export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

#### `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

Explain:

- Tailwind gives quick utility classes
- Styling stays basic and easy for teaching

---

### Step 14: Setup routing in React

We need 3 frontend pages:

- `/` → show all blogs
- `/add-blog` → add a new blog
- `/blogs/:id` → show blog details

`react-router-dom` is used for this.

---

### Step 15: `main.jsx`

Purpose:

- render React app
- wrap app inside `BrowserRouter`

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
);
```

---

### Step 16: `App.jsx`

Purpose:

- create navbar
- define frontend routes

```jsx
import { Routes, Route, Link } from "react-router-dom";
import HomePage from "./pages/HomePage";
import AddBlogPage from "./pages/AddBlogPage";
import BlogDetailsPage from "./pages/BlogDetailsPage";

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-bold text-slate-800">
            Blog App
          </Link>
          <div className="flex gap-4 text-sm font-medium">
            <Link to="/" className="text-slate-700 hover:text-blue-600">
              Blogs
            </Link>
            <Link to="/add-blog" className="text-slate-700 hover:text-blue-600">
              Add Blog
            </Link>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-5xl px-4 py-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add-blog" element={<AddBlogPage />} />
          <Route path="/blogs/:id" element={<BlogDetailsPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
```

---

### Step 17: Reusable Blog Card component

File: `src/components/BlogCard.jsx`

Purpose:

- display one blog in card format
- reuse inside blog listing page

```jsx
import { Link } from "react-router-dom";

function BlogCard({ blog }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-slate-800">
        {blog.title}
      </h2>
      <p className="mb-2 text-sm text-slate-500">By {blog.author}</p>
      <p className="mb-4 text-slate-600">{blog.summary}</p>
      <Link
        to={`/blogs/${blog._id}`}
        className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}

export default BlogCard;
```

---

### Step 18: Home page - fetch all blogs

File: `src/pages/HomePage.jsx`

Purpose:

- call backend using `fetch`
- store response in state
- show all blog cards

```jsx
import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";

function HomePage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/blogs");
        const data = await res.json();
        setBlogs(data);
      } catch (error) {
        console.error("Failed to fetch blogs", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  if (loading) {
    return <p className="text-slate-600">Loading blogs...</p>;
  }

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">All Blogs</h1>

      {blogs.length === 0 ? (
        <p className="text-slate-600">No blogs found. Add your first blog.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {blogs.map((blog) => (
            <BlogCard key={blog._id} blog={blog} />
          ))}
        </div>
      )}
    </div>
  );
}

export default HomePage;
```

Explain:

- `useEffect()` runs on page load
- `fetch()` calls backend API
- `useState()` stores blogs and loading state

---

### Step 19: Add blog page

File: `src/pages/AddBlogPage.jsx`

Purpose:

- create controlled form
- send POST request to backend
- navigate to home after successful add

```jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddBlogPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    summary: "",
    content: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/api/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        throw new Error("Failed to add blog");
      }

      navigate("/");
    } catch (error) {
      console.error(error);
      alert("Could not add blog");
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="mb-6 text-3xl font-bold text-slate-800">Add Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-4 py-3"
          required
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={formData.author}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-4 py-3"
          required
        />

        <input
          type="text"
          name="summary"
          placeholder="Summary"
          value={formData.summary}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-4 py-3"
          required
        />

        <textarea
          name="content"
          placeholder="Content"
          rows="8"
          value={formData.content}
          onChange={handleChange}
          className="w-full rounded-md border border-slate-300 px-4 py-3"
          required
        />

        <button
          type="submit"
          className="rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          Save Blog
        </button>
      </form>
    </div>
  );
}

export default AddBlogPage;
```

Explain:

- all input values are controlled by React state
- `handleSubmit()` sends blog data to backend
- after successful save, move back to home page

---

### Step 20: Blog details page

File: `src/pages/BlogDetailsPage.jsx`

Purpose:

- get blog id from URL
- call backend using that id
- show blog details

```jsx
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function BlogDetailsPage() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await fetch(`http://localhost:5000/api/blogs/${id}`);
        const data = await res.json();
        setBlog(data);
      } catch (error) {
        console.error("Failed to fetch blog details", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return <p className="text-slate-600">Loading blog details...</p>;
  }

  if (!blog || blog.message) {
    return <p className="text-slate-600">Blog not found.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Link
        to="/"
        className="mb-4 inline-block text-sm font-medium text-blue-600 hover:underline"
      >
        ← Back to Blogs
      </Link>

      <h1 className="mb-2 text-3xl font-bold text-slate-800">{blog.title}</h1>
      <p className="mb-4 text-sm text-slate-500">By {blog.author}</p>
      <p className="mb-6 text-slate-600">{blog.summary}</p>
      <div className="whitespace-pre-line leading-7 text-slate-700">
        {blog.content}
      </div>
    </div>
  );
}

export default BlogDetailsPage;
```

Explain:

- `useParams()` reads id from route
- `fetch()` calls `/api/blogs/:id`
- show full blog details in separate page

---

## Part 3: Run the Project

### Start backend

Inside `server`:

```bash
npm install
npm run dev
```

### Start frontend

Inside `client`:

```bash
npm install
npm run dev
```

Frontend usually runs on:

```bash
http://localhost:5173
```

Backend runs on:

```bash
http://localhost:5000
```

---

## Part 4: Teaching Flow Suggestion

Use this teaching sequence in class:

### Session order

1. Show final app requirements
2. Explain complete folder structure
3. Start with backend first
4. Create `.env`
5. Create DB connection file
6. Create model
7. Create controller
8. Create route
9. Connect everything in `server.js`
10. Run backend and test routes
11. Move to frontend
12. Setup React router
13. Build navbar and routes
14. Build Home page
15. Build Add Blog page
16. Build Blog Details page
17. Connect fetch APIs
18. Test full flow end to end

---

## Part 5: Quick API Summary

### Get all blogs

```http
GET /api/blogs
```

### Get single blog

```http
GET /api/blogs/:id
```

### Add blog

```http
POST /api/blogs
Content-Type: application/json
```

Body:

```json
{
  "title": "My First Blog",
  "author": "Shubham",
  "summary": "Short summary",
  "content": "Full blog content"
}
```

---

## Part 6: Important Notes for You

- Keep backend explanation first because frontend depends on API.
- Explain separation of concerns clearly: config, model, controller, route, server.
- In React, explain page routing before data fetching.
- Keep Tailwind classes minimal so students focus more on MERN concepts than styling.
- No authentication is included, so students can focus only on CRUD basics.

---

## Part 7: Important Security Note

The current MongoDB connection string contains real credentials. Do not push this `.env` file to public GitHub.

Before pushing publicly:

1. rotate the password
2. add `.env` to `.gitignore`
3. use a safer private environment setup

---

## Part 8: One-Line Summary to Explain in Class

“This project is a basic MERN blog app where Express provides APIs, MongoDB stores blog data, and React consumes those APIs to show blog list, add a new blog, and show blog details.”
