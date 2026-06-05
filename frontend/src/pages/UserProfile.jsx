import { useEffect, useState } from "react";
import { Save, Upload, User } from "lucide-react";
import axios from "axios";
import UserLayout from "../components/UserLayout";
import { useUserAuth } from "../context/UserAuthContext";

function UserProfile() {
  const { user, userToken, API, fetchUser } = useUserAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    collegeName: "",
    experience: "",
    profileImage: null,
    cvFile: null,
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || "",
        email: user.email || "",
        course: user.course || "",
        collegeName: user.collegeName || "",
        experience: user.experience || "",
        profileImage: null,
        cvFile: null,
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("email", form.email);
      formData.append("course", form.course);
      formData.append("collegeName", form.collegeName);
      formData.append("experience", form.experience);

      if (form.profileImage) formData.append("profileImage", form.profileImage);
      if (form.cvFile) formData.append("cvFile", form.cvFile);

      await axios.put(`${API}/api/users/me`, formData, {
        headers: {
          Authorization: `Bearer ${userToken}`,
          "Content-Type": "multipart/form-data",
        },
      });

      await fetchUser();
      alert("Profile updated successfully.");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <UserLayout
      title="My Profile"
      subtitle="Update your personal details, CV and education information"
    >
      <form
        onSubmit={updateProfile}
        className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
      >
        <div className="mb-6 flex items-center gap-4">
          <div className="grid h-16 w-16 place-items-center overflow-hidden rounded-3xl bg-slate-100 text-[#071c35]">
            {user?.profileImage ? (
              <img
                src={`${API}${user.profileImage}`}
                alt={user.name}
                className="h-full w-full object-cover"
              />
            ) : (
              <User size={28} />
            )}
          </div>

          <div>
            <h2 className="text-xl font-black text-[#071c35]">
              {user?.name}
            </h2>
            <p className="text-sm font-semibold text-slate-500">
              {user?.mobile}
            </p>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} />
          <Input label="Email" name="email" value={form.email} onChange={handleChange} />
          <Input label="Course" name="course" value={form.course} onChange={handleChange} />
          <Input label="College Name" name="collegeName" value={form.collegeName} onChange={handleChange} />
          <Input label="Experience" name="experience" value={form.experience} onChange={handleChange} />

          <FileInput
            label="Profile Image"
            name="profileImage"
            onChange={handleChange}
            file={form.profileImage}
          />

          <FileInput
            label="Upload / Update CV"
            name="cvFile"
            onChange={handleChange}
            file={form.cvFile}
          />
        </div>

        {user?.cvFile && (
          <a
            href={`${API}${user.cvFile}`}
            target="_blank"
            rel="noreferrer"
            className="mt-5 inline-flex rounded-2xl bg-slate-100 px-5 py-3 text-sm font-extrabold text-[#071c35]"
          >
            View Current CV
          </a>
        )}

        <button
          disabled={loading}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-6 py-4 text-sm font-black text-white"
        >
          <Save size={17} />
          {loading ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </UserLayout>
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

function FileInput({ label, name, onChange, file }) {
  return (
    <label className="rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 text-center">
      <Upload className="mx-auto text-[#071c35]" />
      <span className="mt-2 block text-sm font-bold text-slate-700">
        {file ? file.name : label}
      </span>
      <input type="file" name={name} hidden onChange={onChange} />
    </label>
  );
}

export default UserProfile;