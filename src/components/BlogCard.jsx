import { Link } from 'react-router-dom';

function BlogCard({ blog }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-2 text-xl font-semibold text-slate-800">{blog.title}</h2>
      <p className="mb-2 text-sm text-slate-500">By {blog.author}</p>
      <p className="mb-4 text-slate-600">{blog.summary}</p>
      <Link to={`/blogs/${blog._id}`} className="inline-block rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        View Details
      </Link>
    </div>
  );
}

export default BlogCard;
