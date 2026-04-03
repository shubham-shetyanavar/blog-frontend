import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddBlogPage from './pages/AddBlogPage';
import BlogDetailsPage from './pages/BlogDetailsPage';

function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-xl font-bold text-slate-800">Blog App</Link>
          <div className="flex gap-4 text-sm font-medium">
            <Link to="/" className="text-slate-700 hover:text-blue-600">Blogs</Link>
            <Link to="/add-blog" className="text-slate-700 hover:text-blue-600">Add Blog</Link>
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
