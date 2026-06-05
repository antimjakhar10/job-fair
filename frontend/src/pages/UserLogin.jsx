import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, Phone } from "lucide-react";
import axios from "axios";
import { useUserAuth } from "../context/UserAuthContext";

function UserLogin() {
  const { login, API } = useUserAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    mobile: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const submitLogin = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(`${API}/api/users/login`, form);

      login(res.data.token, res.data.data);
      navigate("/user/dashboard");
    } catch (error) {
      alert(error.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#f5f7fb] px-4">
      <form
        onSubmit={submitLogin}
        className="w-full max-w-md rounded-[30px] bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <Link to="/" className="mx-auto block w-fit">
          <img
            src="/multiclout-logo.png"
            alt="Multiclout"
            className="h-14 object-contain"
          />
        </Link>

        <h1 className="mt-5 text-center text-3xl font-black text-[#071c35]">
          User Login
        </h1>

        <div className="mt-6 space-y-4">
          <Input
            icon={<Phone size={18} />}
            name="mobile"
            placeholder="Mobile number"
            value={form.mobile}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, mobile: e.target.value }))
            }
          />

          <Input
            icon={<Lock size={18} />}
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, password: e.target.value }))
            }
          />
        </div>

        <button
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-black text-white"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-5 text-center text-sm font-semibold text-slate-500">
          New user?{" "}
          <Link to="/user-register" className="text-[#0b7c73]">
            Register here
          </Link>
        </p>
      </form>
    </div>
  );
}

function Input({ icon, ...props }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
      <span className="text-[#0b7c73]">{icon}</span>
      <input
        {...props}
        className="w-full bg-transparent text-sm font-semibold outline-none"
      />
    </div>
  );
}

export default UserLogin;