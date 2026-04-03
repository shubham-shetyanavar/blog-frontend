import { useEffect, useState } from 'react';
import BlogCard from '../components/BlogCard';

function HomePage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/blogs');
        const data = await res.json();
        setBlogs(data);
      } catch (error) {
        console.error('Failed to fetch blogs', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlogs();
  }, []);

  if (loading) return <p className="text-slate-600">Loading blogs...</p>;

  return (
    <div>
      <h1 className="mb-6 text-3xl font-bold text-slate-800">All Blogs</h1>
      {blogs.length === 0 ? (
        <p className="text-slate-600">No blogs found. Add your first blog.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {blogs.map((blog) => <BlogCard key={blog._id} blog={blog} />)}
        </div>
      )}
    </div>
  );
}

export default HomePage;
