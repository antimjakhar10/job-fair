import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Download,
  FileText,
  GraduationCap,
  Phone,
  Search,
  Trash2,
  User,
  X,
} from "lucide-react";
import axios from "axios";
import AdminLayout from "../components/AdminLayout";

const API = import.meta.env.VITE_API_URL || "http://jobs.multiclout.com";

function Admin() {
  const [applications, setApplications] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState(null);

  const fetchApplications = async () => {
    const token = localStorage.getItem("jobfair_admin_token");

    const res = await axios.get(`${API}/api/applications`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setApplications(res.data.data || []);
  };

  const deleteApplication = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmDelete) return;

    const token = localStorage.getItem("jobfair_admin_token");

    await axios.delete(`${API}/api/applications/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchApplications();
  };

  const escapeCsvValue = (value) => {
    if (value === null || value === undefined) return "";
    return `"${String(value).replace(/"/g, '""')}"`;
  };

  const exportApplicationsCSV = () => {
    if (!applications.length) {
      alert("No applications available to export.");
      return;
    }

    const headers = [
      "Name",
      "Mobile",
      "Course",
      "College",
      "Message",
      "CV File",
      "Submitted Date",
    ];

    const rows = applications.map((item) => [
      item.name || "",
      item.mobile || "",
      item.course || "",
      item.collegeName || "",
      item.message || "",
      item.cvFile ? `${API}${item.cvFile}` : "No CV",
      item.createdAt ? new Date(item.createdAt).toLocaleDateString() : "",
    ]);

    const csvContent = [
      headers.map(escapeCsvValue).join(","),
      ...rows.map((row) => row.map(escapeCsvValue).join(",")),
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `cv-applications-${new Date()
      .toISOString()
      .slice(0, 10)}.csv`;

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
        item.course?.toLowerCase().includes(value) ||
        item.collegeName?.toLowerCase().includes(value)
      );
    });
  }, [applications, search]);

  return (
    <AdminLayout
      title="CV Applications"
      subtitle="Manage student CV submissions"
    >
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<FileText size={21} />}
          value={applications.length}
          title="Total Applications"
          color="bg-[#071c35]"
        />

        <StatCard
          icon={<Download size={21} />}
          value={applications.filter((item) => item.cvFile).length}
          title="CV Uploaded"
          color="bg-emerald-600"
        />

        <StatCard
          icon={<User size={21} />}
          value={applications.filter((item) => !item.cvFile).length}
          title="Without CV"
          color="bg-blue-600"
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">
              Student Applications
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filteredApplications.length} of {applications.length}
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center xl:w-auto">
            <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 sm:w-[430px]">
              <Search size={18} className="text-slate-400" />
              <input
                type="text"
                placeholder="Search by name, mobile, course or college..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full bg-transparent text-sm font-medium outline-none"
              />
            </div>

            <button
              onClick={exportApplicationsCSV}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800"
            >
              <Download size={17} />
              Export CSV
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1180px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">Student</th>
                <th className="px-4 py-4 font-bold">Mobile</th>
                <th className="px-4 py-4 font-bold">Course</th>
                <th className="px-4 py-4 font-bold">College</th>
                <th className="px-4 py-4 font-bold">Message</th>
                <th className="px-4 py-4 font-bold">CV</th>
                <th className="px-4 py-4 font-bold">Date</th>
                <th className="px-4 py-4 font-bold">Action</th>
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
                          New Contact
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 font-semibold text-slate-700">
                      <Phone size={15} className="text-emerald-600" />
                      {item.mobile}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                      <GraduationCap size={14} />
                      {item.course}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="inline-flex max-w-[210px] items-center gap-2 rounded-full bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                      <Building2 size={14} />
                      <span className="truncate">
                        {item.collegeName || "-"}
                      </span>
                    </span>
                  </td>

                  <td className="max-w-[260px] px-4 py-4">
  {item.message ? (
    <div>
      <p className="line-clamp-2 font-medium leading-6 text-slate-600">
        {item.message}
      </p>

      {item.message.length > 55 && (
        <button
          type="button"
          onClick={() => setSelectedMessage(item.message)}
          className="mt-1 text-xs font-extrabold text-[#071c35] hover:underline"
        >
          Read more
        </button>
      )}
    </div>
  ) : (
    <span className="font-medium text-slate-500">-</span>
  )}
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
                    <button
                      onClick={() => deleteApplication(item._id)}
                      className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {filteredApplications.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No applications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedMessage && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
    <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="text-xl font-extrabold text-[#071c35]">
          Full Message
        </h3>

        <button
          type="button"
          onClick={() => setSelectedMessage(null)}
          className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 transition hover:bg-red-50 hover:text-red-600"
        >
          <X size={20} />
        </button>
      </div>

      <p className="max-h-[60vh] overflow-y-auto whitespace-pre-wrap rounded-2xl bg-slate-50 p-4 text-sm font-medium leading-7 text-slate-700">
        {selectedMessage}
      </p>
    </div>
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

export default Admin;