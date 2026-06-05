import { useEffect, useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Edit,
  ImagePlus,
  MapPin,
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
    ? "http://localhost:5000"
    : window.location.origin);

const initialForm = {
  title: "",
  companyName: "",
  companyType: "Company",
  companyLogo: null,

  location: "",
  salary: "",
  minSalary: "",
  maxSalary: "",

  experience: "Freshers only",
  workMode: "Work from office",
  workType: "Full Time",
  workShift: "Day shift",
  department: "",
  roleCategory: "",

  education: "",
  gender: "Any gender",
  skills: "",

  description: "",
  highlights: "",
  benefits: "",

  aboutCompany: "",
  companyAddress: "",
  datePosted: "Today",
  applicants: 0,

  active: true,
  featured: false,
};

function AdminJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingJob, setEditingJob] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("jobfair_admin_token");

  const fetchJobs = async () => {
    try {
      const res = await axios.get(`${API}/api/jobs/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setJobs(res.data?.data || []);
    } catch (error) {
      console.error("Fetch jobs error:", error);
      setJobs([]);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return jobs;

    return jobs.filter((job) => {
      return (
        job.title?.toLowerCase().includes(value) ||
        job.companyName?.toLowerCase().includes(value) ||
        job.location?.toLowerCase().includes(value) ||
        job.department?.toLowerCase().includes(value)
      );
    });
  }, [jobs, search]);

  const arrayToText = (value) => {
    if (!value) return "";
    if (Array.isArray(value)) return value.join(", ");
    return String(value);
  };

  const openAddForm = () => {
    setEditingJob(null);
    setForm(initialForm);
    setShowForm(true);
  };

  const openEditForm = (job) => {
    setEditingJob(job);
    setForm({
      title: job.title || "",
      companyName: job.companyName || "",
      companyType: job.companyType || "Company",
      companyLogo: null,

      location: job.location || "",
      salary: job.salary || "",
      minSalary: job.minSalary || "",
      maxSalary: job.maxSalary || "",

      experience: job.experience || "Freshers only",
      workMode: job.workMode || "Work from office",
      workType: job.workType || "Full Time",
      workShift: job.workShift || "Day shift",
      department: job.department || "",
      roleCategory: job.roleCategory || "",

      education: job.education || "",
      gender: job.gender || "Any gender",
      skills: arrayToText(job.skills),

      description: job.description || "",
      highlights: arrayToText(job.highlights),
      benefits: arrayToText(job.benefits),

      aboutCompany: job.aboutCompany || "",
      companyAddress: job.companyAddress || "",
      datePosted: job.datePosted || "Today",
      applicants: job.applicants || 0,

      active: job.active !== false,
      featured: job.featured === true,
    });

    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title || !form.companyName || !form.location || !form.description) {
      alert("Please fill Title, Company Name, Location and Description.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        if (key === "companyLogo") return;
        formData.append(key, value ?? "");
      });

      if (form.companyLogo) {
        formData.append("companyLogo", form.companyLogo);
      }

      if (editingJob) {
        await axios.put(`${API}/api/jobs/${editingJob._id}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API}/api/jobs`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }

      setShowForm(false);
      setEditingJob(null);
      setForm(initialForm);
      fetchJobs();
    } catch (error) {
      console.error("Save job error:", error);
      alert(error.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const deleteJob = async (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this job?");
    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/api/jobs/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchJobs();
    } catch (error) {
      console.error("Delete job error:", error);
      alert("Failed to delete job.");
    }
  };

  return (
    <AdminLayout title="Jobs" subtitle="Manage job listings and hiring details">
      <section className="grid gap-4 md:grid-cols-4">
        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          value={jobs.length}
          title="Total Jobs"
          color="bg-[#071c35]"
        />

        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          value={jobs.filter((item) => item.active).length}
          title="Active Jobs"
          color="bg-emerald-600"
        />

        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          value={jobs.filter((item) => item.featured).length}
          title="Featured Jobs"
          color="bg-blue-600"
        />

        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          value={jobs.filter((item) => !item.active).length}
          title="Inactive Jobs"
          color="bg-red-500"
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">Job List</h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filteredJobs.length} of {jobs.length}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center xl:w-auto">
            <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 sm:w-[380px]">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search jobs..."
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
              Add Job
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1250px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">Job</th>
                <th className="px-4 py-4 font-bold">Company</th>
                <th className="px-4 py-4 font-bold">Location</th>
                <th className="px-4 py-4 font-bold">Salary</th>
                <th className="px-4 py-4 font-bold">Type</th>
                <th className="px-4 py-4 font-bold">Status</th>
                <th className="px-4 py-4 font-bold">Date</th>
                <th className="px-4 py-4 font-bold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredJobs.map((job) => (
                <tr
                  key={job._id}
                  className="border-b border-slate-200 bg-white text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div>
                      <h3 className="line-clamp-2 font-extrabold text-slate-900">
                        {job.title}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-slate-400">
                        /jobs/{job.slug}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={
                          job.companyLogo
                            ? `${API}${job.companyLogo}`
                            : "https://placehold.co/80x80?text=Job"
                        }
                        alt={job.companyName}
                        className="h-11 w-11 rounded-2xl object-cover ring-1 ring-slate-200"
                      />
                      <div>
                        <p className="font-bold text-slate-800">
                          {job.companyName}
                        </p>
                        <p className="text-xs font-medium text-slate-400">
                          {job.companyType}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-600">
                      <MapPin size={15} className="text-emerald-600" />
                      {job.location}
                    </span>
                  </td>

                  <td className="px-4 py-4 font-bold text-slate-700">
                    {job.salary || "-"}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <Badge>{job.workMode}</Badge>
                      <Badge>{job.workType}</Badge>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-full px-3 py-2 text-xs font-extrabold ${
                          job.active
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {job.active ? "Active" : "Inactive"}
                      </span>

                      {job.featured && (
                        <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-extrabold text-blue-700">
                          Featured
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-500">
                    <span className="inline-flex items-center gap-2">
                      <CalendarDays size={15} />
                      {new Date(job.createdAt).toLocaleDateString()}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => openEditForm(job)}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Edit size={14} />
                        Edit
                      </button>

                      <button
                        onClick={() => deleteJob(job._id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredJobs.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No jobs found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-extrabold text-[#071c35]">
                  {editingJob ? "Edit Job" : "Add Job"}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-500">
                  Fill all job details properly. These details will show on frontend.
                </p>
              </div>

              <button
                onClick={() => setShowForm(false)}
                className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-red-50 hover:text-red-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <SectionTitle title="Basic Job Details" />

              <Input
                label="Job Title *"
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Example: Sales Executive"
              />

              <Input
                label="Company Name *"
                name="companyName"
                value={form.companyName}
                onChange={handleChange}
                placeholder="Example: Multiclout Services"
              />

              <Select
                label="Company Type"
                name="companyType"
                value={form.companyType}
                onChange={handleChange}
                options={["Company", "Startup", "MNC", "Corporate", "Consultant"]}
              />

              <Input
                label="Location *"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Example: Delhi, Jaipur, Remote"
              />

              <Input
                label="Salary Text"
                name="salary"
                value={form.salary}
                onChange={handleChange}
                placeholder="Example: ₹19,000 - ₹35,000 monthly"
              />

              <Input
                label="Min Salary"
                name="minSalary"
                type="number"
                value={form.minSalary}
                onChange={handleChange}
                placeholder="19000"
              />

              <Input
                label="Max Salary"
                name="maxSalary"
                type="number"
                value={form.maxSalary}
                onChange={handleChange}
                placeholder="35000"
              />

              <Input
                label="Date Posted"
                name="datePosted"
                value={form.datePosted}
                onChange={handleChange}
                placeholder="Today / 2 days ago"
              />

              <SectionTitle title="Filters & Job Role" />

              <Select
                label="Experience"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                options={[
                  "Freshers only",
                  "0-1 Years",
                  "1-3 Years",
                  "3-5 Years",
                  "5+ Years",
                ]}
              />

              <Select
                label="Work Mode"
                name="workMode"
                value={form.workMode}
                onChange={handleChange}
                options={[
                  "Work from office",
                  "Work from home",
                  "Work from field",
                  "Hybrid",
                  "Remote",
                ]}
              />

              <Select
                label="Work Type"
                name="workType"
                value={form.workType}
                onChange={handleChange}
                options={["Full Time", "Part Time", "Internship", "Contract"]}
              />

              <Select
                label="Work Shift"
                name="workShift"
                value={form.workShift}
                onChange={handleChange}
                options={["Day shift", "Night shift", "Rotational shift"]}
              />

              <Input
                label="Department"
                name="department"
                value={form.department}
                onChange={handleChange}
                placeholder="Example: Sales, Marketing, IT, HR"
              />

              <Input
                label="Role Category"
                name="roleCategory"
                value={form.roleCategory}
                onChange={handleChange}
                placeholder="Example: Field Sales"
              />

              <Input
                label="Education"
                name="education"
                value={form.education}
                onChange={handleChange}
                placeholder="Example: Any Graduate / BCA / MBA"
              />

              <Select
                label="Gender"
                name="gender"
                value={form.gender}
                onChange={handleChange}
                options={["Any gender", "Male", "Female"]}
              />

              <Input
                label="Skills"
                name="skills"
                value={form.skills}
                onChange={handleChange}
                placeholder="Comma separated: Sales, Communication, MS Excel"
              />

              <Input
                label="Applicants Count"
                name="applicants"
                type="number"
                value={form.applicants}
                onChange={handleChange}
                placeholder="0"
              />

              <SectionTitle title="Description & Company Info" />

              <Textarea
                label="Job Description *"
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={6}
                placeholder="Write full job description..."
              />

              <Textarea
                label="Highlights"
                name="highlights"
                value={form.highlights}
                onChange={handleChange}
                rows={3}
                placeholder="Comma separated: Urgently hiring, Fast HR reply"
              />

              <Textarea
                label="Benefits"
                name="benefits"
                value={form.benefits}
                onChange={handleChange}
                rows={3}
                placeholder="Comma separated: Incentives, Training, Growth"
              />

              <Textarea
                label="About Company"
                name="aboutCompany"
                value={form.aboutCompany}
                onChange={handleChange}
                rows={4}
                placeholder="Write about company..."
              />

              <Textarea
                label="Company Address"
                name="companyAddress"
                value={form.companyAddress}
                onChange={handleChange}
                rows={3}
                placeholder="Company address..."
              />

              <div>
                <label className="mb-2 block text-sm font-extrabold text-slate-700">
                  Company Logo
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 px-4 py-8 text-center transition hover:border-[#071c35]">
                  <ImagePlus size={34} className="text-[#071c35]" />
                  <span className="mt-2 text-sm font-bold text-slate-700">
                    {form.companyLogo
                      ? form.companyLogo.name
                      : "Click to upload company logo"}
                  </span>
                  <input
                    type="file"
                    name="companyLogo"
                    accept="image/*"
                    hidden
                    onChange={handleChange}
                  />
                </label>
              </div>

              <div className="md:col-span-2 grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="active"
                    checked={form.active}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-bold text-slate-700">
                    Active Job
                  </span>
                </label>

                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="h-4 w-4"
                  />
                  <span className="text-sm font-bold text-slate-700">
                    Featured Job
                  </span>
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="md:col-span-2 w-full rounded-2xl bg-[#071c35] px-5 py-4 text-sm font-extrabold text-white transition hover:bg-slate-800 disabled:opacity-60"
              >
                {loading ? "Saving..." : editingJob ? "Update Job" : "Create Job"}
              </button>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}

function SectionTitle({ title }) {
  return (
    <div className="md:col-span-2 mt-2 rounded-2xl bg-[#071c35] px-4 py-3">
      <h4 className="text-sm font-extrabold text-white">{title}</h4>
    </div>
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

function Select({ label, options, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-extrabold text-slate-700">
        {label}
      </label>
      <select
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium outline-none focus:border-[#071c35]"
      >
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-extrabold text-slate-700">
        {label}
      </label>
      <textarea
        {...props}
        className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium leading-7 outline-none focus:border-[#071c35]"
      />
    </div>
  );
}

function Badge({ children }) {
  return (
    <span className="rounded-full bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-600">
      {children}
    </span>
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

export default AdminJobs;