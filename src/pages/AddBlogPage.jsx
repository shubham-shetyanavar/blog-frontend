import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddBlogPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: '', author: '', summary: '', content: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/blogs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to add blog');
      navigate('/');
    } catch (error) {
      console.error(error);
      alert('Could not add blog');
    }
  };

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h1 className="mb-6 text-3xl font-bold text-slate-800">Add Blog</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="title" placeholder="Title" value={formData.title} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-4 py-3" required />
        <input type="text" name="author" placeholder="Author" value={formData.author} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-4 py-3" required />
        <input type="text" name="summary" placeholder="Summary" value={formData.summary} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-4 py-3" required />
        <textarea name="content" placeholder="Content" rows="8" value={formData.content} onChange={handleChange} className="w-full rounded-md border border-slate-300 px-4 py-3" required />
        <button type="submit" className="rounded-md bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700">Save Blog</button>
      </form>
    </div>
  );
}

export default AddBlogPage;
