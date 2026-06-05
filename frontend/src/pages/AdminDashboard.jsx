import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Building2,
  ClipboardList,
  FileText,
  UserCheck,
  Users,
  ArrowRight,
} from "lucide-react";
import AdminLayout from "../components/AdminLayout";

function AdminDashboard() {
  const cards = [
    {
      title: "CV Applications",
      text: "View student CV submissions and export data.",
      link: "/admin/cv-applications",
      icon: FileText,
    },
    {
      title: "Course Enquiries",
      text: "Manage course registration form enquiries.",
      link: "/admin/course-enquiries",
      icon: ClipboardList,
    },
    {
      title: "Company Logos",
      text: "Add, edit and manage hiring partner logos.",
      link: "/admin/company-logos",
      icon: Building2,
    },
    {
      title: "Blogs",
      text: "Create and manage career blog posts.",
      link: "/admin/blogs",
      icon: FileText,
    },
    {
      title: "Jobs",
      text: "Add, edit and manage job listings.",
      link: "/admin/jobs",
      icon: BriefcaseBusiness,
    },
    {
      title: "Job Applications",
      text: "Review candidates who applied for jobs.",
      link: "/admin/job-applications",
      icon: UserCheck,
    },
    {
      title: "Users",
      text: "View registered users and send notifications.",
      link: "/admin/users",
      icon: Users,
    },
  ];

  return (
    <AdminLayout
      title="Admin Dashboard"
      subtitle="Manage all job fair modules from one place"
    >
      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <Link
              key={card.title}
              to={card.link}
              className="group rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-5 flex items-start justify-between gap-4">
                <div className="grid h-13 w-13 place-items-center rounded-2xl bg-[#071c35] p-3 text-white">
                  <Icon size={24} />
                </div>

                <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-[#071c35] transition group-hover:bg-[#071c35] group-hover:text-white">
                  <ArrowRight size={18} />
                </span>
              </div>

              <h2 className="text-xl font-black text-[#071c35]">
                {card.title}
              </h2>

              <p className="mt-2 text-sm font-semibold leading-6 text-slate-500">
                {card.text}
              </p>
            </Link>
          );
        })}
      </section>
    </AdminLayout>
  );
}

export default AdminDashboard;