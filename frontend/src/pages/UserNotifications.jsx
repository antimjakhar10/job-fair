import { useEffect, useState } from "react";
import { Bell, CheckCircle2 } from "lucide-react";
import axios from "axios";
import UserLayout from "../components/UserLayout";
import { useUserAuth } from "../context/UserAuthContext";

function UserNotifications() {
  const { userToken, API, fetchUnreadNotifications } = useUserAuth();
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${API}/api/notifications/my`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      setNotifications(res.data?.data || []);
    } catch (error) {
      setNotifications([]);
    }
  };

  useEffect(() => {
    fetchNotifications();
    
  }, []);

  const markRead = async (id) => {
    try {
      await axios.put(
  `${API}/api/notifications/my/${id}/read`,
  {},
  {
    headers: { Authorization: `Bearer ${userToken}` },
  }
);

fetchNotifications();
fetchUnreadNotifications();
    } catch (error) {
      alert("Failed to update notification.");
    }
  };

  return (
    <UserLayout
      title="Notifications"
      subtitle="View updates sent by admin or company team"
    >
      <div className="space-y-4">
        {notifications.map((item) => (
          <div
            key={item._id}
            className={`rounded-3xl bg-white p-5 shadow-sm ring-1 ${
              item.isRead ? "ring-slate-200" : "ring-[#0b7c73]/40"
            }`}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="flex gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#071c35] text-white">
                  <Bell size={18} />
                </div>

                <div>
                  <h2 className="text-lg font-black text-[#071c35]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm font-semibold leading-7 text-slate-600">
                    {item.message}
                  </p>
                  <p className="mt-2 text-xs font-bold text-slate-400">
                    {new Date(item.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {!item.isRead && (
                <button
                  onClick={() => markRead(item._id)}
                  className="inline-flex items-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-xs font-extrabold text-emerald-700"
                >
                  <CheckCircle2 size={15} />
                  Mark as Read
                </button>
              )}
            </div>
          </div>
        ))}

        {notifications.length === 0 && (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200">
            <p className="font-bold text-slate-500">
              No notifications yet.
            </p>
          </div>
        )}
      </div>
    </UserLayout>
  );
}

export default UserNotifications;