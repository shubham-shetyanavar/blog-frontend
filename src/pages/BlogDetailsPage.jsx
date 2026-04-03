import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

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
        console.error('Failed to fetch blog details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBlog();
  }, [id]);

  if (loading) return <p className="text-slate-600">Loading blog details...</p>;
  if (!blog || blog.message) return <p className="text-slate-600">Blog not found.</p>;

  return (
    <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Link to="/" className="mb-4 inline-block text-sm font-medium text-blue-600 hover:underline">← Back to Blogs</Link>
      <h1 className="mb-2 text-3xl font-bold text-slate-800">{blog.title}</h1>
      <p className="mb-4 text-sm text-slate-500">By {blog.author}</p>
      <p className="mb-6 text-slate-600">{blog.summary}</p>
      <div className="whitespace-pre-line leading-7 text-slate-700">{blog.content}</div>
    </div>
  );
}

export default BlogDetailsPage;
