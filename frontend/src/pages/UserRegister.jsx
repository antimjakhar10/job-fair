import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import axios from "axios";
import { useUserAuth } from "../context/UserAuthContext";

function UserRegister() {
  const { login, API } = useUserAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    mobile: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const updateForm = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitRegister = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(`${API}/api/users/register`, {
        name: `User ${form.mobile}`,
        mobile: form.mobile,
        password: form.password,
      });

      login(res.data.token, res.data.data);
      navigate("/user/profile");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-[#f5f7fb] px-4 py-8">
      <form
        onSubmit={submitRegister}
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
          Create Account
        </h1>

        <p className="mt-2 text-center text-sm font-semibold text-slate-500">
          Register with mobile number and password. You can update your profile
          details later.
        </p>

        <div className="mt-6 grid gap-4">
          <Input
            label="Mobile Number *"
            name="mobile"
            value={form.mobile}
            onChange={updateForm}
          />

          <Input
            label="Password *"
            type="password"
            name="password"
            value={form.password}
            onChange={updateForm}
          />
        </div>

        <button
          disabled={loading}
          className="mt-6 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-black text-white"
        >
          {loading ? "Creating account..." : "Register"}
        </button>

        <p className="mt-5 text-center text-sm font-semibold text-slate-500">
          Already registered?{" "}
          <Link to="/user-login" className="text-[#0b7c73]">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm font-extrabold text-slate-700">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold outline-none"
      />
    </div>
  );
}

export default UserRegister;