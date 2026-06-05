import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Edit,
  FileText,
  ImagePlus,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://jobs.multiclout.com"
    : window.location.origin);

const initialForm = {
  title: "",
  shortDescription: "",
  description: "",
  active: true,
  image: null,
};

function BlogAdmin() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("jobfair_admin_token");

  const fetchBlogs = async () => {
    const res = await axios.get(`${API}/api/blogs/admin/all`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setBlogs(res.data?.data || []);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const filteredBlogs = useMemo(() => {
    const value = search.toLowerCase().trim();
    if (!value) return blogs;

    return blogs.filter(
      (item) =>
        item.title?.toLowerCase().includes(value) ||
        item.shortDescription?.toLowerCase().includes(value)
    );
  }, [blogs, search]);

  const openAddForm = () => {
    setEditingBlog(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (blog) => {
    setEditingBlog(blog);
    setForm({
      title: blog.title || "",
      shortDescription: blog.shortDescription || "",
      description: blog.description || "",
      active: blog.active !== false,
      image: null,
    });
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.shortDescription || !form.description) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("title", form.title);
      formData.append("shortDescription", form.shortDescription);
      formData.append("description", form.description);
      formData.append("active", form.active);

      if (form.image) {
        formData.append("image", form.image);
      }

      if (editingBlog) {
        await axios.put(`${API}/api/blogs/${editingBlog._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API}/api/blogs`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setShowForm(false);
      setEditingBlog(null);
      setForm(initialForm);
      fetchBlogs();
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const deleteBlog = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this blog?");
    if (!confirmDelete) return;

    await axios.delete(`${API}/api/blogs/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchBlogs();
  };

  return (
    <AdminLayout title="Blogs" subtitle="Manage job fair career blogs">
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<FileText size={21} />}
          value={blogs.length}
          title="Total Blogs"
          color="bg-[#071c35]"
        />
        <StatCard
          icon={<FileText size={21} />}
          value={blogs.filter((item) => item.active).length}
          title="Active Blogs"
          color="bg-emerald-600"
        />
        <StatCard
          icon={<FileText size={21} />}
          value={blogs.filter((item) => !item.active).length}
          title="Inactive Blogs"
          color="bg-blue-600"
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">
              Blog List
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filteredBlogs.length} of {blogs.length}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center xl:w-auto">
            <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 sm:w-[360px]">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search blogs..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none"
              />
            </div>

            <button
              onClick={openAddForm}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Plus size={17} />
              Add Blog
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1050px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">Blog</th>
                <th className="px-4 py-4 font-bold">Short Description</th>
                <th className="px-4 py-4 font-bold">Status</th>
                <th className="px-4 py-4 font-bold">Date</th>
                <th className="px-4 py-4 font-bold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBlogs.map((blog) => (
                <tr
                  key={blog._id}
                  className="border-b border-slate-200 bg-white text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          blog.image
                            ? `${API}${blog.image}`
                            : "https://placehold.co/120x80?text=Blog"
                        }
                        alt={blog.title}
                        className="h-16 w-24 rounded-2xl object-cover"
                      />

                      <div>
                        <h3 className="line-clamp-2 font-extrabold text-slate-900">
                          {blog.title}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-slate-400">
                          /blogs/{blog.slug}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="max-w-[320px] px-4 py-4">
                    <p className="line-clamp-2 font-medium leading-6 text-slate-600">
                      {blog.shortDescription}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-2 text-xs font-extrabold ${
                        blog.active
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {blog.active ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={15} />
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditForm(blog)}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Edit size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => deleteBlog(blog._id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBlogs.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No blogs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <h3 className="text-2xl font-extrabold text-[#071c35]">
                {editingBlog ? "Edit Blog" : "Add Blog"}
              </h3>

              <button
                onClick={() => setShowForm(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-red-50 hover:text-red-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Blog Title"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
                placeholder="Enter blog title"
              />

              <div>
                <label className="mb-2 block text-sm font-extrabold text-slate-700">
                  Short Description
                </label>
                <textarea
                  value={form.shortDescription}
                  onChange={(e) =>
                    setForm({ ...form, shortDescription: e.target.value })
                  }
                  rows="3"
                  placeholder="Enter short description"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-[#071c35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-extrabold text-slate-700">
                  Full Description
                </label>
                <textarea
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows="8"
                  placeholder="Enter full blog content"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium leading-7 outline-none focus:border-[#071c35]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-extrabold text-slate-700">
                  Blog Image
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center transition hover:border-[#071c35]">
                  <ImagePlus size={34} className="text-[#071c35]" />
                  <span className="mt-2 text-sm font-bold text-slate-700">
                    {form.image ? form.image.name : "Click to upload image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.files[0] })
                    }
                  />
                </label>
              </div>

              <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) =>
                    setForm({ ...form, active: e.target.checked })
                  }
                  className="h-4 w-4"
                />
                <span className="text-sm font-bold text-slate-700">
                  Active blog
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-[#071c35] px-5 py-4 text-sm font-extrabold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading
                  ? "Saving..."
                  : editingBlog
                  ? "Update Blog"
                  : "Create Blog"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-extrabold text-slate-700">
        {label}
      </label>
      <input
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-[#071c35]"
      />
    </div>
  );
}

function StatCard({ icon, value, title, color }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div
        className={`mb-3 grid h-11 w-11 place-items-center rounded-2xl text-white ${color}`}
      >
        {icon}
      </div>
      <h3 className="text-3xl font-extrabold">{value}</h3>
      <p className="mt-1 text-sm font-semibold text-slate-500">{title}</p>
    </div>
  );
}

export default BlogAdmin;