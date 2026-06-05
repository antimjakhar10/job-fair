import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  Mail,
  Phone,
  Search,
  Send,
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

const emptyNotification = {
  userId: "",
  title: "",
  message: "",
};

function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [showNotify, setShowNotify] = useState(false);
  const [notification, setNotification] = useState(emptyNotification);
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("jobfair_admin_token");

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/api/notifications/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setUsers(res.data?.data || []);
    } catch (error) {
      console.error("Fetch users error:", error);
      setUsers([]);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) return users;

    return users.filter((item) => {
      return (
        item.name?.toLowerCase().includes(value) ||
        item.mobile?.toLowerCase().includes(value) ||
        item.email?.toLowerCase().includes(value) ||
        item.course?.toLowerCase().includes(value) ||
        item.collegeName?.toLowerCase().includes(value)
      );
    });
  }, [users, search]);

  const openNotify = (user) => {
    setNotification({
      userId: user._id,
      title: "Job Fair Update",
      message: "",
    });
    setShowNotify(true);
  };

  const sendNotification = async (e) => {
    e.preventDefault();

    if (!notification.title || !notification.message) {
      alert("Title and message are required.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(
        `${API}/api/notifications/admin/send`,
        {
          userId: notification.userId,
          title: notification.title,
          message: notification.message,
          type: "general",
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      alert("Notification sent successfully.");
      setShowNotify(false);
      setNotification(emptyNotification);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send notification.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout
      title="Registered Users"
      subtitle="Manage user accounts and send notifications"
    >
      <section className="grid gap-4 md:grid-cols-3">
        <StatCard title="Total Users" value={users.length} />
        <StatCard
          title="Active Users"
          value={users.filter((item) => item.isActive).length}
        />
        <StatCard
          title="CV Uploaded"
          value={users.filter((item) => item.cvFile).length}
        />
      </section>

      <section className="mt-6 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
        <div className="mb-5 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#071c35]">
              User List
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-500">
              Showing {filteredUsers.length} of {users.length}
            </p>
          </div>

          <div className="flex w-full items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 xl:max-w-md">
            <Search size={18} className="text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, mobile, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-transparent text-sm font-medium outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full min-w-[1050px] border-collapse">
            <thead>
              <tr className="bg-[#071c35] text-left text-sm text-white">
                <th className="px-4 py-4 font-bold">User</th>
                <th className="px-4 py-4 font-bold">Contact</th>
                <th className="px-4 py-4 font-bold">Education</th>
                <th className="px-4 py-4 font-bold">Experience</th>
                <th className="px-4 py-4 font-bold">Status</th>
                <th className="px-4 py-4 font-bold">Joined</th>
                <th className="px-4 py-4 font-bold">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((item) => (
                <tr
                  key={item._id}
                  className="border-b border-slate-200 bg-white text-sm transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="grid h-10 w-10 place-items-center rounded-2xl bg-slate-100 text-sm font-extrabold uppercase text-[#071c35]">
                        {item.name?.charAt(0) || <User size={17} />}
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {item.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-400">
                          Registered User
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
                    <p className="font-semibold text-slate-700">
                      {item.course || "-"}
                    </p>
                    <p className="mt-1 max-w-[180px] truncate text-xs font-semibold text-slate-500">
                      {item.collegeName || "-"}
                    </p>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-600">
                    {item.experience || "-"}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-2 text-xs font-bold ${
                        item.isActive
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {item.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>

                  <td className="px-4 py-4 font-semibold text-slate-500">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-4 py-4">
                    <button
                      onClick={() => openNotify(item)}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#071c35] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#0b7c73]"
                    >
                      <Bell size={14} />
                      Send Notification
                    </button>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-14 text-center font-semibold text-slate-500"
                  >
                    No users found.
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
              onClick={() => setShowNotify(false)}
              className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-slate-100"
            >
              <X size={20} />
            </button>

            <h2 className="pr-12 text-2xl font-black text-[#071c35]">
              Send Notification
            </h2>
            <p className="mt-1 text-sm font-semibold text-slate-500">
              This message will appear in user notification panel.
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
                placeholder="Write message for user..."
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </div>

            <button
              disabled={loading}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-black text-white"
            >
              <Send size={17} />
              {loading ? "Sending..." : "Send Notification"}
            </button>
          </form>
        </div>
      )}
    </AdminLayout>
  );
}

function StatCard({ title, value }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="mb-3 grid h-11 w-11 place-items-center rounded-2xl bg-[#071c35] text-white">
        <User size={21} />
      </div>
      <h3 className="text-3xl font-extrabold">{value}</h3>
      <p className="mt-1 text-sm font-semibold text-slate-500">{title}</p>
    </div>
  );
}

export default AdminUsers;