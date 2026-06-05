import { GraduationCap, ArrowLeft } from "lucide-react";

function TermsAndConditions() {
  const sections = [
    {
      title: "1. Acceptance of Terms",
      content:
        "By accessing and using CareerConnect Job Fair platform, you agree to follow all the terms and conditions mentioned on this website.",
    },
    {
      title: "2. Student Registration",
      content:
        "Students must provide genuine and accurate information while submitting forms, college details, contact information, and resumes.",
    },
    {
      title: "3. CV & Data Submission",
      content:
        "By uploading your CV, you allow CareerConnect and recruiters to review your details for hiring, interview, internship, and career guidance purposes.",
    },
    {
      title: "4. Hiring Process",
      content:
        "CareerConnect does not guarantee job placement. Selection depends on recruiter requirements, eligibility, interview performance, and company policies.",
    },
    {
      title: "5. User Responsibilities",
      content:
        "Users must maintain professional behavior during interviews, calls, messages, and communication with recruiters or our support team.",
    },
    {
      title: "6. Privacy & Information Usage",
      content:
        "Submitted information may be shared with hiring companies only for recruitment and career guidance purposes.",
    },
    {
      title: "7. External Recruiters",
      content:
        "CareerConnect is not responsible for third-party company hiring decisions, salary offers, policies, or interview processes.",
    },
    {
      title: "8. Website Updates",
      content:
        "We may update, improve, or modify website features and policies anytime for better user experience.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f6fbff] text-slate-950">
      <header className="h-[86px] bg-white shadow-[0_4px_18px_rgba(15,23,42,0.08)]">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-5">
          <a href="/" className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#005b96] to-[#15976b] text-white shadow-lg">
              <GraduationCap size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-[#053052]">
                CareerConnect
              </h1>
             
            </div>
          </a>

          <a
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[#0b7c73]/20 px-5 py-3 text-sm font-bold text-[#0b7c73] transition hover:bg-[#0b7c73] hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-5 py-14 text-center">
        <div className="inline-flex rounded-full bg-[#15976b]/10 px-5 py-2 text-sm font-bold text-[#15976b]">
          CareerConnect Policies
        </div>

        <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-[#071c35] sm:text-5xl">
          Terms & Conditions
        </h2>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
          Please read these terms carefully before using our platform,
          submitting your application, or participating in job fair activities.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 pb-14">
        <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-[0_18px_45px_rgba(15,23,42,0.07)] sm:p-8">
          <div className="grid gap-5">
            {sections.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-[#fbfdff] p-6 transition hover:border-[#15976b]/40 hover:bg-white"
              >
                <h3 className="text-lg font-bold text-[#071c35]">
                  {item.title}
                </h3>
                <p className="mt-3 text-[15px] font-medium leading-8 text-slate-600">
                  {item.content}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="px-5 py-6 text-center">
          <p className="text-sm font-medium text-slate-500">
            © 2026 CareerConnect. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default TermsAndConditions;