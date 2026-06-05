import { Bell, BriefcaseBusiness, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useUserAuth } from "../context/UserAuthContext";
import UserLayout from "../components/UserLayout";

function UserDashboard() {
  const { user } = useUserAuth();

  return (
    <UserLayout
      title={`Welcome, ${user?.name || "User"}`}
      subtitle="Manage your profile, applications and notifications"
    >
      <section className="grid gap-4 md:grid-cols-3">
        <Card
          to="/user/profile"
          icon={<User />}
          title="Profile"
          value={user?.mobile || "-"}
        />

        <Card
          to="/user/applications"
          icon={<BriefcaseBusiness />}
          title="Applications"
          value="View applied jobs"
        />

        <Card
          to="/user/notifications"
          icon={<Bell />}
          title="Notifications"
          value="Check updates"
        />
      </section>
    </UserLayout>
  );
}

function Card({ icon, title, value, to }) {
  return (
    <Link
      to={to}
      className="block rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#071c35] text-white">
        {icon}
      </div>
      <h3 className="text-xl font-black text-[#071c35]">{title}</h3>
      <p className="mt-2 text-sm font-semibold text-slate-500">{value}</p>
    </Link>
  );
}

export default UserDashboard;