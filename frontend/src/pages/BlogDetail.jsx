import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Home,
  PhoneCall,
  Share2,
  Sparkles,
} from "lucide-react";
import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://jobs.multiclout.com"
    : window.location.origin);

function BlogDetail() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await axios.get(`${API}/api/blogs/${slug}`);
        setBlog(res.data?.data || null);
      } catch (error) {
        setBlog(null);
      }
    };

    fetchBlog();
  }, [slug]);

  const shareBlog = async () => {
    const shareUrl = window.location.href;

    if (navigator.share) {
      await navigator.share({
        title: blog?.title || "Career Blog",
        text: blog?.shortDescription || "",
        url: shareUrl,
      });
    } else {
      await navigator.clipboard.writeText(shareUrl);
      alert("Blog link copied.");
    }
  };

  if (!blog) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f6fbff]">
        <div className="rounded-3xl bg-white px-8 py-6 text-center shadow-sm ring-1 ring-slate-200">
          <p className="text-lg font-extrabold text-[#071c35]">Loading...</p>
        </div>
      </div>
    );
  }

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
              to="/blogs"
              className="inline-flex items-center gap-2 rounded-full border border-[#0b7c73]/20 bg-white px-5 py-3 text-sm font-bold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
            >
              <ArrowLeft size={17} />
              Blogs
            </Link>

            <Link
              to="/"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 sm:inline-flex"
            >
              <Home size={17} />
              Home
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden px-4 py-10 md:py-14">
          <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-emerald-200/30 blur-3xl" />
          <div className="absolute right-0 top-28 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[#071c35] shadow-sm ring-1 ring-slate-200 transition hover:bg-[#071c35] hover:text-white"
              >
                <ArrowLeft size={17} />
                Back to Blogs
              </Link>

              <button
                type="button"
                onClick={shareBlog}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[#0b7c73] shadow-sm ring-1 ring-slate-200 transition hover:bg-[#0b7c73] hover:text-white"
              >
                <Share2 size={17} />
                Share
              </button>
            </div>

            <article className="overflow-hidden rounded-[34px] bg-white shadow-sm ring-1 ring-slate-200">
              <div className="relative">
                <img
                  src={
                    blog.image
                      ? `${API}${blog.image}`
                      : "https://placehold.co/1200x650?text=Career+Blog"
                  }
                  alt={blog.title}
                  className="h-[280px] w-full object-cover md:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#071c35]/80 via-[#071c35]/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
                  <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold text-[#008b8b] shadow">
                    <Sparkles size={15} />
                    Career Guidance
                  </span>

                  <h1 className="max-w-4xl text-3xl font-black leading-tight text-white md:text-5xl">
                    {blog.title}
                  </h1>

                  <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold text-white backdrop-blur">
                    <CalendarDays size={16} />
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div className="grid gap-8 p-6 md:grid-cols-[1fr_300px] md:p-10">
                <div>
                  <p className="rounded-3xl bg-[#f6fbff] p-5 text-lg font-semibold leading-8 text-slate-700 ring-1 ring-slate-200">
                    {blog.shortDescription}
                  </p>

                  <div className="mt-8 whitespace-pre-wrap text-base font-medium leading-9 text-slate-700 md:text-lg">
                    {blog.description}
                  </div>
                </div>

                <aside className="h-fit rounded-3xl bg-[#f6fbff] p-5 ring-1 ring-slate-200">
                  <h3 className="text-lg font-black text-[#071c35]">
                    Need career help?
                  </h3>

                  <p className="mt-3 text-sm font-medium leading-7 text-slate-600">
                    Talk to our expert team for CV submission, interview support
                    and job fair updates.
                  </p>

                  <a
                    href="tel:+917206720647"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5"
                  >
                    <PhoneCall size={17} />
                    Talk to Expert
                  </a>

                  <Link
                    to="/"
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#071c35]/15 bg-white px-5 py-4 text-sm font-extrabold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
                  >
                    <Home size={17} />
                    Go to Home
                  </Link>
                </aside>
              </div>
            </article>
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

export default BlogDetail;