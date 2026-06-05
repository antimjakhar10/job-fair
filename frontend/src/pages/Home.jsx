import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useUserAuth } from "../context/UserAuthContext";
import axios from "axios";
import {
  ArrowRight,
  BriefcaseBusiness,
  ClipboardList,
  FileUp,
  Gift,
  PhoneCall,
  UserCheck,
  Users,
  X,
  Zap,
  Building2,
  IndianRupee,
  Sparkles,
  TrendingUp,
  Bell,
  LogIn,
  LogOut,
  UserCircle,
  UserPlus,
  Menu,
} from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://jobs.multiclout.com";

function Home() {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [companies, setCompanies] = useState([]);
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();
  const { user, logout, unreadCount } = useUserAuth();
  const [showUserMenu, setShowUserMenu] = useState(false);

  const [jobSearch, setJobSearch] = useState({
    keyword: "",
    experience: "",
    location: "",
  });

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    course: "",
    collegeName: "",
    message: "",
    cvFile: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("mobile", form.mobile);
      formData.append("course", form.course);
      formData.append("collegeName", form.collegeName);
      formData.append("message", form.message);

      if (form.cvFile) {
        formData.append("cvFile", form.cvFile);
      }

      await axios.post(`${API}/api/applications`, formData);

      setSuccess("Submitted successfully. Our team will contact you soon.");
      setForm({
        name: "",
        mobile: "",
        course: "",
        collegeName: "",
        message: "",
        cvFile: null,
      });
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await axios.get(`${API}/api/company-logos`);
        setCompanies(res.data.data || []);
      } catch (error) {
        setCompanies([]);
      }
    };

    const fetchJobs = async () => {
      try {
        const res = await axios.get(`${API}/api/jobs`);
        setJobs(res.data?.data || []);
      } catch (error) {
        setJobs([]);
      }
    };

    fetchCompanies();
    fetchJobs();
  }, []);

  const handleJobSearch = (e) => {
    e.preventDefault();

    const params = new URLSearchParams();

    if (jobSearch.keyword.trim()) {
      params.append("search", jobSearch.keyword.trim());
    }

    if (jobSearch.experience.trim()) {
      params.append("experience", jobSearch.experience.trim());
    }

    if (jobSearch.location.trim()) {
      params.append("location", jobSearch.location.trim());
    }

    navigate(`/jobs?${params.toString()}`);
  };

  const cards = [
    {
      title: "Get Your Career Match",
      text: "Get free career guidance and discover suitable job opportunities for your future.",
      icon: UserCheck,
    },
    {
      title: "Apply With One Form",
      text: "Submit your basic details and CV quickly with one simple registration form.",
      icon: ClipboardList,
    },
    {
      title: "Track Job Updates",
      text: "Our team will contact selected students with interview and hiring updates.",
      icon: BriefcaseBusiness,
    },
    {
      title: "Talk to Career Experts",
      text: "Get personalized support and expert guidance for interviews and resume building.",
      icon: Users,
    },
    {
      title: "Easy Apply in Minutes",
      text: "Complete your registration quickly with a smooth student-friendly process.",
      icon: Zap,
    },
    {
      title: "Get Helpful Benefits",
      text: "Receive useful guidance, support, and value-added career assistance.",
      icon: Gift,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6fbff] text-slate-950">
      <header className="h-[86px] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
          <div className="flex flex-col items-start">
            <img
              src="/multiclout-logo.png"
              alt="Multiclout"
              className="h-12 w-auto object-contain"
            />
          </div>

          <div className="relative sm:hidden">
            <button
              type="button"
              onClick={() => setShowUserMenu((prev) => !prev)}
              className="grid h-11 w-11 place-items-center rounded-full bg-[#071c35] text-white shadow-lg"
            >
              <UserCircle size={22} />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 top-14 z-50 w-56 rounded-3xl bg-white p-3 shadow-2xl ring-1 ring-slate-200">
                {user ? (
                  <>
                    <Link
                      to="/user/dashboard"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#071c35] hover:bg-slate-50"
                    >
                      <UserCircle size={18} />
                      My Account
                    </Link>

                    <Link
                      to="/user/notifications"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#071c35] hover:bg-slate-50"
                    >
                      <span className="relative">
                        <Bell size={18} />
                        {unreadCount > 0 && (
                          <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-black leading-none text-white">
                            {unreadCount > 9 ? "9+" : unreadCount}
                          </span>
                        )}
                      </span>
                      Notifications
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setShowUserMenu(false);
                        navigate("/");
                      }}
                      className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50"
                    >
                      <LogOut size={18} />
                      Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/user-login"
                      onClick={() => setShowUserMenu(false)}
                      className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold text-[#071c35] hover:bg-slate-50"
                    >
                      <LogIn size={18} />
                      Login
                    </Link>

                    <Link
                      to="/user-register"
                      onClick={() => setShowUserMenu(false)}
                      className="mt-1 flex items-center gap-3 rounded-2xl bg-[#071c35] px-4 py-3 text-sm font-bold text-white"
                    >
                      <UserPlus size={18} />
                      Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>

          <div className="hidden items-center gap-3 sm:flex">
            <button
              onClick={() => setShowForm(true)}
              className="rounded-full bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
            >
              Upload CV
            </button>

            <a
              href="tel:+917206720647"
              className="rounded-full border border-[#0b7c73]/20 px-5 py-3 text-sm font-bold text-[#0b7c73] transition hover:bg-[#0b7c73] hover:text-white"
            >
              Talk to Expert
            </a>

            <Link
              to="/jobs"
              className="rounded-full border border-[#0b7c73]/20 bg-white px-5 py-3 text-sm font-bold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
            >
              Jobs
            </Link>

            <Link
              to="/blogs"
              className="rounded-full border border-[#0b7c73]/20 bg-white px-5 py-3 text-sm font-bold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
            >
              Blogs
            </Link>

            {user ? (
              <>
                <Link
                  to="/user/notifications"
                  className="relative grid h-12 w-12 place-items-center rounded-full border border-[#0b7c73]/20 bg-white text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
                  title="Notifications"
                >
                  <Bell size={19} />
                  {unreadCount > 0 && (
                    <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-black leading-none text-white">
                      {unreadCount > 9 ? "9+" : unreadCount}
                    </span>
                  )}
                </Link>

                <Link
                  to="/user/dashboard"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071c35] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
                >
                  <UserCircle size={18} />
                  My Account
                </Link>

                <button
                  onClick={() => {
                    logout();
                    navigate("/");
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-red-50 px-5 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  <LogOut size={17} />
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/user-login"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0b7c73]/20 bg-white px-5 py-3 text-sm font-bold text-[#071c35] transition hover:bg-[#071c35] hover:text-white"
                >
                  <LogIn size={17} />
                  Login
                </Link>

                <Link
                  to="/user-register"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071c35] px-5 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5"
                >
                  <UserPlus size={17} />
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16">
        <section className="text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#071c35] sm:text-5xl">
            Find the Right Job Opportunity After College
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-7 text-slate-600 sm:text-lg">
            We are here to guide students with smart career support, easy CV
            submission, interview guidance, and job fair updates.
          </p>

          <form
            onSubmit={handleJobSearch}
            className="mx-auto mt-8 grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] md:grid-cols-[1fr_220px_1fr_190px]"
          >
            <input
              type="text"
              value={jobSearch.keyword}
              onChange={(e) =>
                setJobSearch({ ...jobSearch, keyword: e.target.value })
              }
              placeholder="Search jobs by title, company..."
              className="min-h-16 border-b border-slate-200 px-5 text-sm font-semibold outline-none md:border-b-0 md:border-r"
            />

            <select
              value={jobSearch.experience}
              onChange={(e) =>
                setJobSearch({ ...jobSearch, experience: e.target.value })
              }
              className="min-h-16 border-b border-slate-200 px-5 text-sm font-semibold text-slate-600 outline-none md:border-b-0 md:border-r"
            >
              <option value="">Experience</option>
              <option value="Freshers only">Freshers only</option>
              <option value="0-1 Years">0-1 Years</option>
              <option value="1-3 Years">1-3 Years</option>
              <option value="3-5 Years">3-5 Years</option>
              <option value="5+ Years">5+ Years</option>
            </select>

            <input
              type="text"
              value={jobSearch.location}
              onChange={(e) =>
                setJobSearch({ ...jobSearch, location: e.target.value })
              }
              placeholder="Search location..."
              className="min-h-16 border-b border-slate-200 px-5 text-sm font-semibold outline-none md:border-b-0 md:border-r"
            />

            <button
              type="submit"
              className="min-h-16 bg-gradient-to-r from-[#005b96] to-[#15976b] px-6 text-sm font-extrabold text-white transition hover:opacity-95"
            >
              Search Jobs
            </button>
          </form>
        </section>

        {/* Mobile only top buttons */}
        <section className="mt-8 flex flex-col items-center justify-center gap-4 sm:hidden">
          <Link
            to="/jobs"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#071c35] px-8 text-sm font-bold text-white shadow-lg"
          >
            View Jobs
            <ArrowRight size={18} />
          </Link>

          <button
            onClick={() => setShowForm(true)}
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-8 text-sm font-bold text-white shadow-lg"
          >
            Upload Your CV
            <ArrowRight size={18} />
          </button>

          <a
            href="tel:+917206720647"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0b7c73] bg-white px-8 text-sm font-bold text-[#0b7c73]"
          >
            <PhoneCall size={18} />
            Talk to Expert
          </a>
        </section>

        <section className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="flex min-h-[150px] justify-between gap-5 rounded-2xl border border-[#0b7c73]/30 bg-white p-6 shadow-[0_12px_30px_rgba(15,23,42,0.07)] transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div>
                  <h3 className="text-lg font-bold text-[#071c35]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-6 text-slate-600">
                    {card.text}
                  </p>
                </div>

                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-[#005b96] to-[#15976b] text-white shadow-lg">
                  <Icon size={24} />
                </div>
              </div>
            );
          })}
        </section>

        {/* Desktop + bottom buttons */}
        <section className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/blogs"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#071c35] bg-white px-8 text-sm font-bold text-[#071c35] sm:hidden"
          >
            Career Blogs
            <ArrowRight size={18} />
          </Link>
          <button
            onClick={() => setShowForm(true)}
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-8 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5 sm:w-auto"
          >
            Upload Your CV
            <ArrowRight size={18} />
          </button>

          <a
            href="tel:+917206720647"
            className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-xl border-2 border-[#0b7c73] bg-white px-8 text-sm font-bold text-[#0b7c73] transition hover:bg-[#0b7c73] hover:text-white sm:w-auto"
          >
            <PhoneCall size={18} />
            Talk to Expert
          </a>
        </section>

        <JobSalarySection />

        <PopularJobSearches />

        <TrendingJobRoles jobs={jobs} />

        <CompaniesSection companies={companies} />
      </main>

      {showForm && (
        <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-4xl rounded-3xl bg-white p-6 text-slate-950 shadow-2xl sm:p-8">
            <button
              onClick={() => setShowForm(false)}
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-slate-200"
            >
              <X size={20} />
            </button>

            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-[#005b96] to-[#15976b] text-white">
                <FileUp size={25} />
              </div>

              <h2 className="text-3xl font-extrabold text-[#071c35]">
                Upload Your CV
              </h2>

              <p className="mt-2 text-sm font-medium text-slate-500">
                Fill your basic details below
              </p>
            </div>

            {success && (
              <div className="mb-5 rounded-2xl bg-emerald-50 px-4 py-3 text-center text-sm font-bold text-emerald-700">
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              {[
                ["Full Name *", "name", "text", "Enter your full name"],
                ["Mobile Number *", "mobile", "tel", "Enter mobile number"],
                [
                  "Current Study / Course *",
                  "course",
                  "text",
                  "Example: BCA, B.Tech, MBA",
                ],
                [
                  "College Name *",
                  "collegeName",
                  "text",
                  "Enter your college name",
                ],
              ].map(([label, name, type, placeholder]) => (
                <label key={name} className="block text-sm font-semibold">
                  {label}
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
                  />
                </label>
              ))}

              <label className="block text-sm font-semibold md:col-span-2">
                Message
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write message..."
                  rows="3"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 font-medium outline-none focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
                />
              </label>

              <label className="block text-sm font-semibold md:col-span-2">
                Upload CV / Resume
                <input
                  type="file"
                  name="cvFile"
                  onChange={handleChange}
                  accept=".pdf,.jpg,.jpeg,.png,.webp"
                  className="mt-2 w-full rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-sm font-medium file:mr-4 file:rounded-xl file:border-0 file:bg-[#071c35] file:px-4 file:py-2 file:font-bold file:text-white"
                />
                <span className="mt-2 block text-xs font-semibold text-slate-500">
                  PDF, JPG, PNG, WEBP allowed. Optional.
                </span>
              </label>

              <button
                type="submit"
                disabled={loading}
                className="min-h-14 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] font-bold text-white transition hover:opacity-95 disabled:opacity-70 md:col-span-2"
              >
                {loading ? "Submitting..." : "Submit Details"}
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-center sm:flex-row">
          <p className="text-sm font-medium text-slate-500">
            © 2026 Multiclout. All Rights Reserved.
          </p>

          <a
            href="/terms-and-conditions"
            className="text-sm font-semibold text-[#15976b] transition hover:text-[#071c35]"
          >
            Terms & Conditions
          </a>
        </div>
      </footer>
    </div>
  );
}

function JobSalarySection() {
  return (
    <section className="mt-16 rounded-[32px] bg-gradient-to-r from-[#053052] via-[#075f73] to-[#15976b] p-6 text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)] sm:p-9">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
            <Sparkles size={17} />
            Job Opportunities
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start your career with better earning potential
          </h2>

          <p className="mt-4 max-w-2xl text-sm font-medium leading-7 text-white/85 sm:text-base">
            Students can get job opportunities starting from ₹19,000 per month.
            Final salary depends on skills, communication, experience, job role,
            and interview performance.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-3xl bg-white p-6 text-[#071c35]">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-emerald-50 text-[#0b7c73]">
              <IndianRupee size={24} />
            </div>
            <h3 className="text-3xl font-extrabold">₹19K+</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              Starting salary range
            </p>
          </div>

          <div className="rounded-3xl bg-white p-6 text-[#071c35]">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-blue-50 text-blue-700">
              <TrendingUp size={24} />
            </div>
            <h3 className="text-3xl font-extrabold">Skill Based</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              Growth depends on work & skills
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PopularJobSearches() {
 const popularJobs = [
  {
    rank: "#1",
    title: "Jobs for Freshers",
    link: "/jobs/type/freshers-jobs",
  },
  {
    rank: "#2",
    title: "Work from home Jobs",
    link: "/jobs/type/work-from-home-jobs",
  },
  {
    rank: "#3",
    title: "Part time Jobs",
    link: "/jobs/type/part-time-jobs",
  },
  {
    rank: "#4",
    title: "Jobs for Women",
    link: "/jobs/type/jobs-for-women",
  },
  {
    rank: "#5",
    title: "Full time Jobs",
    link: "/jobs/type/full-time-jobs",
  },
];

  return (
    <section className="mt-16 rounded-[32px] bg-white/70 p-5 shadow-[0_14px_35px_rgba(15,23,42,0.06)] ring-1 ring-slate-200 sm:p-7">
      <div className="mb-6 flex flex-col gap-2 text-center">
        <p className="text-sm font-extrabold uppercase tracking-[2px] text-[#0b7c73]">
          Trending Searches
        </p>
        <h2 className="text-3xl font-black text-[#071c35] sm:text-4xl">
          Popular Searches on Multiclout
        </h2>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {popularJobs.map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#0b7c73]/40 hover:shadow-xl"
          >
            <p className="text-xs font-black uppercase tracking-wide text-slate-400">
              Trending {item.rank}
            </p>

            <h3 className="relative z-10 mt-4 min-h-[54px] text-lg font-black leading-snug text-[#071c35] group-hover:text-[#0b7c73]">
              {item.title}
            </h3>

            <span className="relative z-10 mt-5 inline-flex items-center gap-2 rounded-2xl bg-slate-50 px-4 py-2 text-xs font-extrabold text-[#071c35] transition group-hover:bg-[#071c35] group-hover:text-white">
              View all
              <ArrowRight size={15} />
            </span>

            <div className="absolute -bottom-8 -right-8 h-24 w-24 rounded-full bg-gradient-to-br from-[#005b96]/10 to-[#15976b]/20" />
          </Link>
        ))}
      </div>
    </section>
  );
}

function TrendingJobRoles({ jobs }) {
  const fallbackRoles = [
    { title: "Sales", count: 0 },
    { title: "Marketing", count: 0 },
    { title: "IT", count: 0 },
    { title: "HR", count: 0 },
    { title: "Finance", count: 0 },
    { title: "Healthcare", count: 0 },
    { title: "Education", count: 0 },
    { title: "Back Office", count: 0 },
    { title: "Customer Support", count: 0 },
    { title: "Business Development", count: 0 },
  ];

  const roleMap = (jobs || []).reduce((acc, job) => {
    const role = job.department || job.roleCategory || "Other";

    if (!role) return acc;

    acc[role] = (acc[role] || 0) + 1;

    return acc;
  }, {});

  const dynamicRoles = Object.entries(roleMap).map(([title, count]) => ({
    title,
    count,
  }));

  const roles = dynamicRoles.length > 0 ? dynamicRoles : fallbackRoles;

  const scrollingRoles =
    roles.length > 6 ? [...roles, ...roles] : [...roles, ...roles, ...roles];

  return (
    <section className="relative left-1/2 right-1/2 mt-16 w-screen -translate-x-1/2 overflow-hidden bg-white py-14 shadow-[0_18px_45px_rgba(15,23,42,0.06)]">
      <style>
        {`
          @keyframes scrollRoles {
            0% {
              transform: translateX(0);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .roles-scroll-track {
            width: max-content;
            animation: scrollRoles 28s linear infinite;
          }

          .roles-scroll-track:hover {
            animation-play-state: paused;
          }
        `}
      </style>

      <div className="mb-10 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-blue-50 px-5 py-2 text-sm font-bold text-[#005b96]">
          <BriefcaseBusiness size={17} />
          Trending Roles
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-[#071c35] sm:text-5xl">
          Trending job roles on Multiclout
        </h2>

        <p className="mx-auto mt-4 max-w-3xl text-sm font-medium leading-7 text-slate-500 sm:text-base">
          Explore the most searched and actively hiring job roles from top
          companies across India.
        </p>
      </div>

      <div className="relative overflow-hidden">
        <div className="roles-scroll-track flex gap-5 px-6">
          {scrollingRoles.map((role, index) => (
            <Link
              key={`${role.title}-${index}`}
              to={`/jobs?department=${encodeURIComponent(role.title)}`}
              className="group flex min-w-[280px] items-center justify-between rounded-[28px] border border-slate-200 bg-[#f8fbfd] px-6 py-5 transition hover:-translate-y-1 hover:border-[#15976b]/30 hover:bg-white hover:shadow-2xl"
            >
              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-[2px] text-slate-400">
                  Trending Role
                </p>

                <h3 className="line-clamp-1 text-xl font-extrabold text-[#071c35]">
                  {role.title}
                </h3>

                <p className="mt-2 text-sm font-semibold text-slate-500">
                  {role.count} openings
                </p>
              </div>

              <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#0b7c73] shadow-md transition-all duration-300 group-hover:bg-gradient-to-r group-hover:from-[#005b96] group-hover:to-[#15976b] group-hover:text-white">
                <ArrowRight size={22} />
              </div>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-10 text-center">
        <Link
          to="/jobs"
          className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-10 text-sm font-extrabold text-white shadow-lg transition hover:-translate-y-0.5"
        >
          View all jobs
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

function CompaniesSection({ companies }) {
  const categoryOrder = [
    "IT Services",
    "Pharma",
    "Banking",
    "Finance",
    "E-Commerce",
    "Retail",
    "Food Delivery",
    "Marketing",
    "Healthcare",
    "Education",
  ];

  const groupedCompanies = (companies || []).reduce((acc, company) => {
    const category = company.category || "Other";
    if (!acc[category]) acc[category] = [];
    acc[category].push(company);
    return acc;
  }, {});

  const categories = Object.keys(groupedCompanies).sort((a, b) => {
    const indexA = categoryOrder.indexOf(a);
    const indexB = categoryOrder.indexOf(b);

    if (indexA === -1 && indexB === -1) return a.localeCompare(b);
    if (indexA === -1) return 1;
    if (indexB === -1) return -1;

    return indexA - indexB;
  });

  const fallbackCategories = {
    "IT Services": [
      "TCS",
      "Infosys",
      "Wipro",
      "HCLTech",
      "Tech Mahindra",
      "Cognizant",
      "Capgemini",
      "Accenture",
      "Deloitte",
      "IBM",
    ],
    Pharma: ["Cipla", "Sun Pharma", "Dr Reddy's", "Mankind", "Lupin"],
  };

  const hasCompanies = companies && companies.length > 0;
  const finalCategories = hasCompanies
    ? categories
    : Object.keys(fallbackCategories);

  const [activeCategory, setActiveCategory] = useState(
    finalCategories[0] || "",
  );

  const activeCompanies = hasCompanies
    ? groupedCompanies[activeCategory] || []
    : fallbackCategories[activeCategory] || [];

  return (
    <section className="mt-16 rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.07)] sm:p-9">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-[#0b7c73]">
          <Building2 size={17} />
          Hiring Partners
        </div>

        <h2 className="text-3xl font-extrabold tracking-tight text-[#071c35] sm:text-4xl">
          Companies & Recruiters
        </h2>

        <p className="mx-auto mt-3 max-w-4xl text-sm font-medium leading-8 text-slate-600 sm:text-base">
          MultiClout Services Private Limited is an HR hiring company that hires
          students and candidates for different companies. Whether you are from
          Pharma, Law, Medical, Engineering, Management, Accounts, or Yoga
          background, the company provides hiring opportunities in different
          industries. It also hires candidates for the Insurance Industry,
          Financial Companies, and Banking Industry.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {finalCategories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`rounded-full px-5 py-3 text-sm font-bold transition ${
              activeCategory === category
                ? "bg-gradient-to-r from-[#053052] to-[#0b7c73] text-white shadow-lg"
                : "border border-slate-200 bg-[#f8fbfd] text-slate-600 hover:border-[#0b7c73]/40 hover:text-[#0b7c73]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5 lg:grid-cols-10">
        {hasCompanies
          ? activeCompanies.slice(0, 30).map((company) => (
              <div
                key={company._id}
                title={company.name}
                className="group flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-[#f8fbfd] p-3 transition hover:-translate-y-1 hover:border-[#15976b]/40 hover:bg-white hover:shadow-lg"
              >
                <img
                  src={`${API}${company.logo}`}
                  alt={company.name}
                  className="h-14 w-full object-contain object-center mix-blend-multiply transition duration-300 group-hover:scale-105"
                />
              </div>
            ))
          : activeCompanies.map((name) => (
              <div
                key={name}
                className="flex h-24 items-center justify-center rounded-2xl border border-slate-200 bg-[#f8fbfd] p-3 text-center"
              >
                <span className="text-xs font-bold text-slate-600">{name}</span>
              </div>
            ))}
      </div>

      {activeCompanies.length === 0 && (
        <div className="rounded-3xl bg-slate-50 p-10 text-center ring-1 ring-slate-200">
          <p className="text-sm font-bold text-slate-500">
            No companies added in this category yet.
          </p>
        </div>
      )}
    </section>
  );
}

export default Home;
