import { useEffect, useMemo, useState } from "react";
import {
  Download,
  Eye,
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

function CourseEnquiries() {
  const [enquiries, setEnquiries] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);

  const fetchEnquiries = async () => {
    const token = localStorage.getItem("jobfair_admin_token");

    const res = await axios.get(`${API}/api/course-enquiries`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    setEnquiries(res.data.data || []);
  };

  const deleteEnquiry = async (id) => {
    const confirmDelete = window.confirm("Delete this enquiry?");
    if (!confirmDelete) return;

    const token = localStorage.getItem("jobfair_admin_token");

    await axios.delete(`${API}/api/course-enquiries/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    fetchEnquiries();
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const filtered = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return enquiries;

    return enquiries.filter((item) => {
      return (
        item.fullName?.toLowerCase().includes(value) ||
        item.mobile?.toLowerCase().includes(value) ||
        item.courseName?.toLowerCase().includes(value) ||
        item.city?.toLowerCase().includes(value)
      );
    });
  }, [enquiries, search]);

  return (
    <AdminLayout
      title="Course Enquiries"
      subtitle="Manage full course registration form submissions"
    >
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard
          icon={<User size={21} />}
          title="Total Enquiries"
          value={enquiries.length}
          color="bg-[#071c35]"
        />

        <StatCard
          icon={<Download size={21} />}
          title="Photos Uploaded"
          value={enquiries.filter((item) => item.passportPhoto).length}
          color="bg-emerald-600"
        />

        <StatCard
          icon={<GraduationCap size={21} />}
          title="Unique Courses"
          value={new Set(enquiries.map((item) => item.courseName)).size}
          color="bg-blue-600"
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">
              Registration Enquiries
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filtered.length} of {enquiries.length}
            </p>
          </div>

          <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 lg:max-w-lg">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, mobile, course or city..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm font-medium outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1350px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">Student</th>
                <th className="px-4 py-4 font-bold">Mobile</th>
                <th className="px-4 py-4 font-bold">Course</th>
                <th className="px-4 py-4 font-bold">Mode</th>
                <th className="px-4 py-4 font-bold">Batch</th>
                <th className="px-4 py-4 font-bold">City</th>
                <th className="px-4 py-4 font-bold">Photo</th>
                <th className="px-4 py-4 font-bold">Date</th>
                <th className="px-4 py-4 font-bold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => (
                <tr
                  key={item._id}
                  className="border-b border-slate-200 bg-white text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div>
                      <h3 className="font-bold text-slate-900">
                        {item.fullName}
                      </h3>
                      <p className="text-xs font-medium text-slate-400">
                        {item.email || "No email"}
                      </p>
                    </div>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-700">
                    <span className="inline-flex items-center gap-2">
                      <Phone size={15} className="text-emerald-600" />
                      {item.mobile}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-2 text-xs font-bold text-blue-700">
                      {item.courseName}
                    </span>
                  </td>

                  <td className="px-4 py-4 font-medium text-slate-600">
                    {item.modeOfTraining || "-"}
                  </td>

                  <td className="px-4 py-4 font-medium text-slate-600">
                    {item.preferredBatchTime || "-"}
                  </td>

                  <td className="px-4 py-4 font-medium text-slate-600">
                    {item.city || "-"}
                  </td>

                  <td className="px-4 py-4">
                    {item.passportPhoto ? (
                      <a
                        href={`${API}${item.passportPhoto}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={`${API}${item.passportPhoto}`}
                          alt={item.fullName}
                          className="h-12 w-12 rounded-xl object-cover ring-1 ring-slate-200"
                        />
                      </a>
                    ) : (
                      <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-bold text-slate-500">
                        No Photo
                      </span>
                    )}
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedEnquiry(item)}
                        className="inline-flex items-center gap-2 rounded-xl bg-blue-50 px-4 py-2 text-xs font-bold text-blue-700 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={14} />
                        View
                      </button>

                      <button
                        onClick={() => deleteEnquiry(item._id)}
                        className="inline-flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 size={14} />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {selectedEnquiry && (
        <DetailsModal
          item={selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
        />
      )}
    </AdminLayout>
  );
}

function DetailsModal({ item, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="max-h-[92vh] w-full max-w-6xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h2 className="text-2xl font-extrabold text-[#071c35]">
              {item.fullName}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Full registration details
            </p>
          </div>

          <button
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
          >
            <X size={20} />
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-[180px_1fr]">
          <div>
            {item.passportPhoto ? (
              <img
                src={`${API}${item.passportPhoto}`}
                alt={item.fullName}
                className="h-52 w-40 rounded-2xl object-cover ring-1 ring-slate-200"
              />
            ) : (
              <div className="grid h-52 w-40 place-items-center rounded-2xl bg-slate-100 text-center text-sm font-bold text-slate-500">
                No Photo
              </div>
            )}
          </div>

          <div className="space-y-6">
            <DetailSection title="Personal Details">
              <Detail label="Full Name" value={item.fullName} />
              <Detail label="Guardian Name" value={item.guardianName} />
              <Detail label="Date of Birth" value={item.dob} />
              <Detail label="Gender" value={item.gender} />
              <Detail label="Mobile" value={item.mobile} />
              <Detail label="Email" value={item.email} />
              <Detail label="Aadhar Number" value={item.aadharNumber} />
              <Detail label="PAN Number" value={item.panNumber} />
              <Detail label="Address" value={item.address} wide />
              <Detail label="City" value={item.city} />
              <Detail label="State" value={item.state} />
              <Detail label="Pincode" value={item.pincode} />
            </DetailSection>

            <DetailSection title="Course Details">
              <Detail label="Course Name" value={item.courseName} />
              <Detail label="Mode of Training" value={item.modeOfTraining} />
              <Detail label="Batch Time" value={item.preferredBatchTime} />
            </DetailSection>

            <DetailSection title="Work Experience">
              <Detail label="Currently Working" value={item.currentlyWorking} />
              <Detail label="Company Name" value={item.companyName} />
              <Detail label="Designation" value={item.designation} />
              <Detail label="Work Experience" value={item.workExperience} />
            </DetailSection>

            <DetailSection title="Educational Details">
              <div className="md:col-span-2 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full min-w-[760px]">
                  <thead className="bg-[#071c35] text-white">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm">
                        Qualification
                      </th>
                      <th className="px-4 py-3 text-left text-sm">
                        Board / University
                      </th>
                      <th className="px-4 py-3 text-left text-sm">
                        Year
                      </th>
                      <th className="px-4 py-3 text-left text-sm">
                        Percentage / CGPA
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {(item.educationDetails || []).map((edu, index) => (
                      <tr key={index} className="border-b border-slate-200">
                        <td className="px-4 py-3 text-sm font-semibold">
                          {edu.qualification || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {edu.boardUniversity || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {edu.yearOfPassing || "-"}
                        </td>
                        <td className="px-4 py-3 text-sm">
                          {edu.percentageCgpa || "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </DetailSection>

            <DetailSection title="Declaration">
              <Detail
                label="Declaration Accepted"
                value={item.declarationAccepted ? "Yes" : "No"}
              />
              <Detail
                label="Submitted Date"
                value={new Date(item.createdAt).toLocaleString()}
              />
            </DetailSection>
          </div>
        </div>
      </div>
    </div>
  );
}

function DetailSection({ title, children }) {
  return (
    <section className="rounded-3xl bg-slate-50 p-5 ring-1 ring-slate-200">
      <h3 className="mb-4 text-lg font-extrabold text-[#071c35]">{title}</h3>
      <div className="grid gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

function Detail({ label, value, wide }) {
  return (
    <div className={wide ? "md:col-span-2" : ""}>
      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
        {label}
      </p>
      <p className="mt-1 rounded-2xl bg-white px-4 py-3 text-sm font-semibold text-slate-700 ring-1 ring-slate-200">
        {value || "-"}
      </p>
    </div>
  );
}

function StatCard({ icon, title, value, color }) {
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

export default CourseEnquiries;