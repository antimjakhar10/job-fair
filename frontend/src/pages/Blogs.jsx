import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Home,
  PhoneCall,
  Search,
  Sparkles,
} from "lucide-react";
import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://jobs.multiclout.com"
    : window.location.origin);

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get(`${API}/api/blogs`);
        setBlogs(res.data?.data || []);
      } catch (error) {
        setBlogs([]);
      }
    };

    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) => {
    const value = search.toLowerCase().trim();
    if (!value) return true;

    return (
      blog.title?.toLowerCase().includes(value) ||
      blog.shortDescription?.toLowerCase().includes(value)
    );
  });

  return (
    <div className="min-h-screen bg-[#f6fbff] text-slate-950">
      <header className="h-[86px] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
          <Link to="/" className="flex flex-col items-start">
            <img
              src="/multiclout-logo.png"
              alt="Multiclout"
              className="h-12 w-auto object-contain"
            />

          
          </Link>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-[#0b7c73]/20 bg-white px-5 py-3 text-sm font-bold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
            >
              <Home size={17} />
              Home
            </Link>

            <a
              href="tel:+917206720647"
              className="hidden rounded-full bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Talk to Expert
            </a>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 py-7 md:py-10">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

          <div className="relative mx-auto max-w-7xl">
            <div className="mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-extrabold text-[#008b8b] shadow-sm ring-1 ring-slate-200">
                <Sparkles size={16} />
                Career Guidance
              </span>

              <h1 className="mt-5 text-3xl font-black leading-tight text-[#071c35] md:text-5xl">
                Career Blogs & Job Fair Updates
              </h1>

              <p className="mx-auto mt-2 max-w-4xl text-base font-medium leading-7 text-slate-600 md:text-lg">
  Read useful career tips, interview guidance, resume advice and latest job fair updates.
</p>

              <div className="mx-auto mt-6 flex max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <Search size={19} className="text-slate-400" />
                <input
                  type="text"
                  placeholder="Search blogs..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold outline-none"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {filteredBlogs.map((blog) => (
                <Link
                  key={blog._id}
                  to={`/blogs/${blog.slug}`}
                  className="group overflow-hidden rounded-[30px] bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <div className="relative h-[245px] overflow-hidden bg-slate-100">
                    <img
                      src={
                        blog.image
                          ? `${API}${blog.image}`
                          : "https://placehold.co/800x500?text=Career+Blog"
                      }
                      alt={blog.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#071c35] shadow">
                      Job Updates
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="mb-4 flex items-center gap-2 text-sm font-bold text-slate-500">
                      <CalendarDays size={16} />
                      {new Date(blog.createdAt).toLocaleDateString()}
                    </div>

                    <h2 className="line-clamp-2 text-2xl font-black leading-snug text-[#071c35]">
                      {blog.title}
                    </h2>

                    <p className="mt-4 line-clamp-3 text-sm font-medium leading-7 text-slate-600">
                      {blog.shortDescription}
                    </p>

                    <div className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white transition group-hover:bg-[#0b7c73]">
                      Read More
                      <ArrowRight size={16} />
                    </div>
                  </div>
                </Link>
              ))}

              {filteredBlogs.length === 0 && (
                <div className="col-span-full rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200">
                  <p className="text-base font-bold text-slate-500">
                    No blogs found.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row">
          <p className="text-sm font-medium text-slate-500">
            © 2026 Multiclout. All Rights Reserved.
          </p>

          <Link
  to="/terms-and-conditions"
  className="text-sm font-semibold text-[#15976b] transition hover:text-[#071c35]"
>
  Terms & Conditions
</Link>
        </div>
      </footer>
    </div>
  );
}

export default Blogs;