import { NavLink, Link, useNavigate } from "react-router-dom";
import {
  Bell,
  BriefcaseBusiness,
  Home,
  LogOut,
  User,
  UserCircle,
} from "lucide-react";
import { useUserAuth } from "../context/UserAuthContext";

function UserLayout({ title, subtitle, children }) {
  const { logout, unreadCount } = useUserAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const linkClass = ({ isActive }) =>
    `inline-flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
      isActive
        ? "bg-[#071c35] text-white shadow-lg"
        : "bg-white text-slate-600 ring-1 ring-slate-200 hover:text-[#071c35]"
    }`;

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 lg:flex-row lg:items-center lg:justify-between">
          <Link to="/" className="shrink-0">
            <img
              src="/multiclout-logo.png"
              alt="Multiclout"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <div className="flex flex-wrap gap-3">
            <NavLink to="/user/dashboard" className={linkClass}>
              <User size={17} />
              Dashboard
            </NavLink>

            <NavLink to="/user/applications" className={linkClass}>
              <BriefcaseBusiness size={17} />
              Applications
            </NavLink>

            <NavLink to="/user/notifications" className={linkClass}>
              <span className="relative">
                <Bell size={17} />
                {unreadCount > 0 && (
                  <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-red-600 px-1 text-[10px] font-black leading-none text-white">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </span>
              Notifications
            </NavLink>

            <NavLink to="/user/profile" className={linkClass}>
              <UserCircle size={17} />
              Profile
            </NavLink>

            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-2xl bg-red-50 px-4 py-3 text-sm font-extrabold text-red-600 hover:bg-red-600 hover:text-white"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-6">
  <div className="mb-6">
    <h1 className="text-2xl font-black text-[#071c35] sm:text-3xl">
      {title}
    </h1>
    <p className="mt-1 text-sm font-semibold text-slate-500">
      {subtitle}
    </p>
  </div>

  {children}
</main>
    </div>
  );
}

export default UserLayout;
