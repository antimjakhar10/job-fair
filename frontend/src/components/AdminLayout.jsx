import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileText,
  LogOut,
  LayoutDashboard,
  UserCheck,
  Users,
} from "lucide-react";

function AdminLayout({ title, subtitle, children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const isDashboardPage = location.pathname === "/admin/dashboard";

  const logout = () => {
    localStorage.removeItem("jobfair_admin_token");
    localStorage.removeItem("jobfair_admin");
    navigate("/admin-login");
  };

  const linkClass = ({ isActive }) =>
    `inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold transition ${
      isActive
        ? "bg-[#071c35] text-white shadow-lg"
        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#071c35]"
    }`;

  return (
    <div className="min-h-screen bg-[#f3f7fb] text-slate-950">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="px-5 py-4 lg:px-8">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <Link to="/admin/dashboard" className="shrink-0">
              <img
                src="/multiclout-logo.png"
                alt="Multiclout"
                className="h-14 w-auto object-contain"
              />
            </Link>

            <div className="flex flex-wrap items-center justify-end gap-3">
              {!isDashboardPage && (
                <>
                  <NavLink
  to="/admin/dashboard"
  className={({ isActive }) =>
    `inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-sm font-bold transition ${
      isActive
        ? "bg-[#071c35] text-white shadow-lg"
        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#071c35]"
    }`
  }
  title="Dashboard"
>
  <LayoutDashboard size={18} />
</NavLink>

                  <NavLink to="/admin/cv-applications" className={linkClass}>
                    <FileText size={17} />
                    CV Applications
                  </NavLink>

                  <NavLink to="/admin/course-enquiries" className={linkClass}>
                    <ClipboardList size={17} />
                    Course Enquiries
                  </NavLink>

                  <NavLink to="/admin/company-logos" className={linkClass}>
                    <Building2 size={17} />
                    Company Logos
                  </NavLink>

                  <NavLink to="/admin/blogs" className={linkClass}>
                    <FileText size={17} />
                    Blogs
                  </NavLink>

                  <NavLink to="/admin/jobs" className={linkClass}>
                    <BriefcaseBusiness size={17} />
                    Jobs
                  </NavLink>

                  <NavLink to="/admin/job-applications" className={linkClass}>
                    <UserCheck size={17} />
                    Job Applies
                  </NavLink>

                  <NavLink to="/admin/users" className={linkClass}>
                    <Users size={17} />
                    Users
                  </NavLink>
                </>
              )}

              <button
                onClick={logout}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
              >
                <LogOut size={17} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="px-5 py-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-[#071c35] sm:text-3xl">
            {title}
          </h1>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {subtitle}
          </p>
        </div>

        {children}
      </main>
    </div>
  );
}

export default AdminLayout;