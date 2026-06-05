import { useEffect, useState } from "react";
import { BriefcaseBusiness, CalendarDays, MapPin } from "lucide-react";
import axios from "axios";
import UserLayout from "../components/UserLayout";
import { useUserAuth } from "../context/UserAuthContext";

function UserApplications() {
  const { userToken, API } = useUserAuth();
  const [applications, setApplications] = useState([]);

  const fetchApplications = async () => {
    try {
      const res = await axios.get(`${API}/api/users/my-applications`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      setApplications(res.data?.data || []);
    } catch (error) {
      setApplications([]);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  return (
    <UserLayout
      title="My Applications"
      subtitle="Track all jobs you have applied for"
    >
      <div className="space-y-4">
        {applications.map((item) => (
          <div
            key={item._id}
            className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-black text-[#071c35]">
                  {item.job?.title || "Job removed"}
                </h2>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {item.job?.companyName || "-"}
                </p>
              </div>

              <span className="rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-700">
                Applied
              </span>
            </div>

            <div className="mt-4 grid gap-3 text-sm font-semibold text-slate-600 md:grid-cols-3">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-[#0b7c73]" />
                {item.job?.location || "-"}
              </span>

              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness size={16} className="text-[#0b7c73]" />
                {item.experience || "-"}
              </span>

              <span className="inline-flex items-center gap-2">
                <CalendarDays size={16} className="text-[#0b7c73]" />
                {new Date(item.createdAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}

        {applications.length === 0 && (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm ring-1 ring-slate-200">
            <p className="font-bold text-slate-500">
              No applications found.
            </p>
          </div>
        )}
      </div>
    </UserLayout>
  );
}

export default UserApplications;