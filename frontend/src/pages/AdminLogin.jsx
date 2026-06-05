import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BriefcaseBusiness, LockKeyhole, Mail } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://jobs.multiclout.com";

function AdminLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(`${API}/api/admin/login`, form);
      localStorage.setItem("jobfair_admin_token", res.data.token);
      localStorage.setItem("jobfair_admin", JSON.stringify(res.data.admin));
      navigate("/admin/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#f6fbff] px-4">
      <div className="w-full max-w-md rounded-[28px] bg-white p-7 shadow-[0_20px_55px_rgba(15,23,42,0.10)] ring-1 ring-slate-200 sm:p-8">
        <div className="mx-auto mb-5 grid h-15 w-15 place-items-center rounded-2xl bg-gradient-to-br from-[#005b96] to-[#15976b] text-white">
          <BriefcaseBusiness size={28} />
        </div>

        <div className="mb-7 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[#071c35]">
            Admin Login
          </h1>
          <p className="mt-2 text-sm font-medium text-slate-500">
            Login to manage student applications
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <label className="block text-sm font-semibold text-slate-800">
            Email Address
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#15976b] focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
              <Mail size={18} className="text-slate-400" />
              <input
                type="email"
                name="email"
                placeholder="admin@jobfair.com"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-transparent font-medium outline-none"
              />
            </div>
          </label>

          <label className="block text-sm font-semibold text-slate-800">
            Password
            <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-[#15976b] focus-within:bg-white focus-within:ring-4 focus-within:ring-emerald-100">
              <LockKeyhole size={18} className="text-slate-400" />
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                value={form.password}
                onChange={handleChange}
                required
                className="w-full bg-transparent font-medium outline-none"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="min-h-14 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] font-bold text-white transition hover:opacity-95 disabled:opacity-70"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;