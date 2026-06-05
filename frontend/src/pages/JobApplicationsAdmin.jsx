import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  BriefcaseBusiness,
  Download,
  FileText,
  GraduationCap,
  Mail,
  Phone,
  Search,
  Send,
  Trash2,
  User,
  X,
} from "lucide-react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : window.location.origin);

function JobApplicationsAdmin() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [showNotify, setShowNotify] = useState(false);
const [selectedApplication, setSelectedApplication] = useState(null);
const [notification, setNotification] = useState({
  title: "",
  message: "",
});
const [notifyLoading, setNotifyLoading] = useState(false);

  const token = localStorage.getItem("jobfair_admin_token");

  const fetchApplications = async () => {
    try {
      const res = await axios.get(`${API}/api/job-applications`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setApplications(res.data?.data || []);
    } catch (error) {
      console.error("Fetch job applications error:", error);
      setApplications([]);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const filteredApplications = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return applications;

    return applications.filter((item) => {
      return (
        item.name?.toLowerCase().includes(value) ||
        item.mobile?.toLowerCase().includes(value) ||
        item.email?.toLowerCase().includes(value) ||
        item.job?.title?.toLowerCase().includes(value) ||
        item.job?.companyName?.toLowerCase().includes(value)
      );
    });
  }, [applications, search]);

  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this job application?"
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API}/api/job-applications/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      fetchApplications();
    } catch (error) {
      alert("Failed to delete application.");
    }
  };

  const openNotify = (item) => {
  if (!item.user?._id) {
    alert(
  "This application is not linked to a registered user account. The candidate must register and apply while logged in to receive notifications."
);
    return;
  }

  setSelectedApplication(item);
  setNotification({
    title: "Job Application Update",
    message: "",
  });
  setShowNotify(true);
};

const sendNotification = async (e) => {
  e.preventDefault();

  if (!selectedApplication?._id) return;

  if (!notification.title || !notification.message) {
    alert("Title and message are required.");
    return;
  }

  try {
    setNotifyLoading(true);

    await axios.post(
      `${API}/api/notifications/admin/application/${selectedApplication._id}/send`,
      notification,
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    alert("Notification sent successfully.");
    setShowNotify(false);
    setSelectedApplication(null);
    setNotification({ title: "", message: "" });
  } catch (error) {
    alert(error.response?.data?.message || "Failed to send notification.");
  } finally {
    setNotifyLoading(false);
  }
};

  return (
    <AdminLayout
      title="Job Applications"
      subtitle="Manage candidates who applied for jobs"
    >
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<User size={21} />}
          value={applications.length}
          title="Total Applies"
          color="bg-[#071c35]"
        />

        <StatCard
          icon={<FileText size={21} />}
          value={applications.filter((item) => item.cvFile).length}
          title="CV Uploaded"
          color="bg-emerald-600"
        />

        <StatCard
          icon={<BriefcaseBusiness size={21} />}
          value={
            new Set(applications.map((item) => item.job?._id).filter(Boolean))
              .size
          }
          title="Jobs Applied"
          color="bg-blue-600"
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">
              Candidate Applications
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filteredApplications.length} of {applications.length}
            </p>
          </div>

          <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 xl:max-w-md">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, mobile, job or company..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm font-medium outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1250px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">Candidate</th>
                <th className="px-4 py-4 font-bold">Contact</th>
                <th className="px-4 py-4 font-bold">Applied Job</th>
                <th className="px-4 py-4 font-bold">Education</th>
                <th className="px-4 py-4 font-bold">Experience</th>
                <th className="px-4 py-4 font-bold">Message</th>
                <th className="px-4 py-4 font-bold">CV</th>
                <th className="px-4 py-4 font-bold">Date</th>
                <th className="px-4 py-4 font-bold">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredApplications.map((item) => (
                <tr
                  key={item._id}
                  className="border-b border-slate-200 bg-white text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-slate-100 text-sm font-extrabold uppercase text-[#071c35]">
                        {item.name?.charAt(0)}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-400">
                          Job Applicant
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="space-y-2">
                      <span className="flex items-center gap-2 font-semibold text-slate-700">
                        <Phone size={15} className="text-emerald-600" />
                        {item.mobile}
                      </span>

                      {item.email && (
                        <span className="flex items-center gap-2 font-semibold text-slate-500">
                          <Mail size={15} className="text-blue-600" />
                          {item.email}
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div>
                      <p className="line-clamp-2 font-extrabold text-[#071c35]">
                        {item.job?.title || "-"}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-500">
                        {item.job?.companyName || "-"}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                      <GraduationCap size={14} />
                      {item.course || "-"}
                    </span>

                    {item.collegeName && (
                      <p className="mt-2 max-w-[180px] truncate text-xs font-semibold text-slate-500">
                        {item.collegeName}
                      </p>
                    )}
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-600">
                    {item.experience || "-"}
                  </td>

                  <td className="max-w-[260px] px-4 py-4">
                    <p className="line-clamp-2 font-medium leading-6 text-slate-600">
                      {item.message || "-"}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    {item.cvFile ? (
                      <a
                        href={`${API}${item.cvFile}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-[#071c35] px-4 py-2 text-xs font-bold text-white transition hover:bg-slate-800"
                      >
                        <Download size={15} />
                        View CV
                      </a>
                    ) : (
                      <span className="rounded-xl bg-slate-100 px-4 py-2 text-xs font-bold text-slate-500">
                        No CV
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-4">
  <div className="flex flex-wrap gap-2">
    <button
      onClick={() => openNotify(item)}
      className="inline-flex items-center gap-2 rounded-xl bg-[#071c35] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0b7c73]"
    >
      <Bell size={14} />
      Notify
    </button>

    <button
      onClick={() => deleteApplication(item._id)}
      className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
    >
      <Trash2 size={14} />
      Delete
    </button>
  </div>
</td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No job applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      {showNotify && (
  <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4">
    <form
      onSubmit={sendNotification}
      className="relative w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl"
    >
      <button
        type="button"
        onClick={() => {
          setShowNotify(false);
          setSelectedApplication(null);
        }}
        className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-slate-100"
      >
        <X size={20} />
      </button>

      <h2 className="pr-12 text-2xl font-black text-[#071c35]">
        Send Application Notification
      </h2>

      <p className="mt-1 text-sm font-semibold text-slate-500">
        To: {selectedApplication?.name}{" "}
        {selectedApplication?.job?.title
          ? `for ${selectedApplication.job.title}`
          : ""}
      </p>

      <div className="mt-5">
        <label className="text-sm font-extrabold text-slate-700">
          Title
        </label>
        <input
          value={notification.title}
          onChange={(e) =>
            setNotification((prev) => ({
              ...prev,
              title: e.target.value,
            }))
          }
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
      </div>

      <div className="mt-4">
        <label className="text-sm font-extrabold text-slate-700">
          Message
        </label>
        <textarea
          rows="4"
          value={notification.message}
          onChange={(e) =>
            setNotification((prev) => ({
              ...prev,
              message: e.target.value,
            }))
          }
          placeholder="Write message for applicant..."
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
        />
      </div>

      <button
        disabled={notifyLoading}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-black text-white"
      >
        <Send size={17} />
        {notifyLoading ? "Sending..." : "Send Notification"}
      </button>
    </form>
  </div>
)}
    </AdminLayout>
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

export default JobApplicationsAdmin;