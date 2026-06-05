import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useUserAuth } from "../context/UserAuthContext";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  GraduationCap,
  Home,
  IndianRupee,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Upload,
  User,
  X,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa";
import axios from "axios";

const API =
  import.meta.env.VITE_API_URL ||
  (window.location.hostname === "localhost"
    ? "http://localhost:5000"
    : window.location.origin);

const initialApplyForm = {
  name: "",
  mobile: "",
  otp: "",
  email: "",
  course: "",
  collegeName: "",
  experience: "",
  message: "",
  cvFile: null,
};

function JobDetail() {
  const { slug } = useParams();
  const [job, setJob] = useState(null);
  const [showApply, setShowApply] = useState(false);
  const [step, setStep] = useState("mobile");
  const [form, setForm] = useState(initialApplyForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const { userToken } = useUserAuth();

  const fetchJob = async () => {
    try {
      const res = await axios.get(`${API}/api/jobs/${slug}`);
      setJob(res.data?.data || null);
    } catch (error) {
      setJob(null);
    }
  };

  useEffect(() => {
    fetchJob();
  }, [slug]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({ ...prev, [name]: files ? files[0] : value }));
  };

  const sendOtp = async () => {
    if (!form.mobile) {
      alert("Please enter mobile number.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API}/api/job-applications/send-otp`, {
        mobile: form.mobile,
      });

      alert(`OTP sent. Localhost OTP: ${res.data?.devOtp || ""}`);
      setStep("otp");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!form.otp) {
      alert("Please enter OTP.");
      return;
    }

    try {
      setLoading(true);

      await axios.post(`${API}/api/job-applications/verify-otp`, {
        mobile: form.mobile,
        otp: form.otp,
      });

      setStep("details");
    } catch (error) {
      alert(error.response?.data?.message || "Invalid OTP");
    } finally {
      setLoading(false);
    }
  };

  const applyJob = async (e) => {
    e.preventDefault();

    if (!form.name || !form.mobile) {
      alert("Name and mobile are required.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();
      formData.append("jobId", job._id);
      formData.append("name", form.name);
      formData.append("mobile", form.mobile);
      formData.append("email", form.email);
      formData.append("course", form.course);
      formData.append("collegeName", form.collegeName);
      formData.append("experience", form.experience);
      formData.append("message", form.message);

      if (form.cvFile) {
        formData.append("cvFile", form.cvFile);
      }

     await axios.post(`${API}/api/job-applications/apply`, formData, {
  headers: userToken
    ? {
        Authorization: `Bearer ${userToken}`,
      }
    : {},
});

      setSuccess("Applied successfully. Our team will contact you soon.");
      setForm(initialApplyForm);
      setStep("mobile");
      fetchJob();
    } catch (error) {
      alert(error.response?.data?.message || "Failed to apply.");
    } finally {
      setLoading(false);
    }
  };

  if (!job) {
    return (
      <div className="grid min-h-screen place-items-center bg-[#f5f7fb]">
        <p className="font-bold text-slate-500">Loading job...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-950">
      <Header />

      <main className="mx-auto max-w-7xl px-4 py-8">
        <Link
          to="/jobs"
          className="mb-5 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-extrabold text-[#071c35] shadow-sm ring-1 ring-slate-200"
        >
          <ArrowLeft size={17} />
          Back to Jobs
        </Link>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <section className="space-y-6">
            <div className="rounded-[32px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <div className="flex gap-4">
                <img
                  src={
                    job.companyLogo
                      ? `${API}${job.companyLogo}`
                      : "https://placehold.co/90x90?text=Job"
                  }
                  alt={job.companyName}
                  className="h-16 w-16 rounded-2xl object-cover ring-1 ring-slate-200"
                />

                <div className="flex-1">
                  <h1 className="text-3xl font-black text-[#071c35]">
                    {job.title}
                  </h1>
                  <p className="mt-1 text-base font-semibold text-slate-500">
                    {job.companyName}
                  </p>

                  <div className="mt-5 grid gap-3 text-sm font-semibold text-slate-600 md:grid-cols-3">
                    <Info icon={<MapPin size={17} />} text={job.location} />
                    <Info
                      icon={<IndianRupee size={17} />}
                      text={job.salary || "Not disclosed"}
                    />
                    <Info
                      icon={<CalendarDays size={17} />}
                      text={job.datePosted || "Today"}
                    />
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Badge>{job.workMode}</Badge>
                    <Badge>{job.workType}</Badge>
                    <Badge>{job.experience}</Badge>
                    <Badge>{job.workShift}</Badge>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      onClick={() => setShowApply(true)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-6 py-4 text-sm font-extrabold text-white shadow-lg sm:w-auto"
                    >
                      <Send size={17} />
                      Apply for Job
                    </button>

                    <button
                      onClick={() => setShowApply(true)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#0b7c73]/30 bg-white px-6 py-4 text-sm font-extrabold text-[#0b7c73] shadow-sm transition hover:bg-[#0b7c73] hover:text-white sm:w-auto"
                    >
                      <Upload size={17} />
                      Upload CV
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <Card title="Job Highlights">
              <div className="grid gap-4 md:grid-cols-2">
                {(job.highlights || []).map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-2xl bg-blue-50 p-4"
                  >
                    <CheckCircle2 size={18} className="text-blue-700" />
                    <span className="font-bold text-slate-700">{item}</span>
                  </div>
                ))}

                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 p-4">
                  <User size={18} className="text-emerald-700" />
                  <span className="font-bold text-slate-700">
                    {job.applicants || 0} applicants
                  </span>
                </div>
              </div>
            </Card>

            <Card title="Job Role">
              <div className="grid gap-5 md:grid-cols-2">
                <Detail
                  label="Department"
                  value={job.department || "-"}
                  icon={<Building2 />}
                />
                <Detail
                  label="Role / Category"
                  value={job.roleCategory || "-"}
                  icon={<BriefcaseBusiness />}
                />
                <Detail
                  label="Employment Type"
                  value={job.workType || "-"}
                  icon={<BriefcaseBusiness />}
                />
                <Detail
                  label="Shift"
                  value={job.workShift || "-"}
                  icon={<CalendarDays />}
                />
              </div>
            </Card>

            <Card title="Job Requirements">
              <div className="grid gap-5 md:grid-cols-2">
                <Detail
                  label="Experience"
                  value={job.experience || "-"}
                  icon={<BriefcaseBusiness />}
                />
                <Detail
                  label="Education"
                  value={job.education || "-"}
                  icon={<GraduationCap />}
                />
                <Detail
                  label="Gender"
                  value={job.gender || "-"}
                  icon={<User />}
                />
                <Detail
                  label="Skills"
                  value={(job.skills || []).join(", ") || "-"}
                  icon={<CheckCircle2 />}
                />
              </div>
            </Card>

            <Card title="Job Description">
              <p className="whitespace-pre-wrap text-sm font-medium leading-8 text-slate-700">
                {job.description}
              </p>
            </Card>

            <Card title="Benefits">
              <div className="flex flex-wrap gap-2">
                {(job.benefits || []).length > 0 ? (
                  job.benefits.map((item) => <Badge key={item}>{item}</Badge>)
                ) : (
                  <p className="font-medium text-slate-500">
                    No benefits added.
                  </p>
                )}
              </div>
            </Card>

            <Card title="About Company">
              <p className="whitespace-pre-wrap text-sm font-medium leading-8 text-slate-700">
                {job.aboutCompany || "-"}
              </p>

              <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                  Address
                </p>
                <p className="mt-1 font-semibold text-slate-700">
                  {job.companyAddress || "-"}
                </p>
              </div>
            </Card>
          </section>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:h-fit">
            <div className="rounded-[28px] bg-gradient-to-br from-[#071c35] to-[#0b7c73] p-6 text-white shadow-lg">
              <h3 className="text-2xl font-black">Apply in simple steps</h3>
              <div className="mt-5 space-y-3 text-sm font-semibold text-white/90">
                <p>1. Verify mobile number</p>
                <p>2. Fill basic details</p>
                <p>3. Upload CV and submit</p>
              </div>

              <button
                onClick={() => setShowApply(true)}
                className="mt-6 w-full rounded-2xl bg-white px-5 py-4 text-sm font-black text-[#071c35]"
              >
                Apply Now
              </button>
            </div>

            <div className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
              <h3 className="text-xl font-black text-[#071c35]">Need help?</h3>
              <p className="mt-3 text-sm font-medium leading-7 text-slate-600">
                Talk to our career expert for CV, interview and hiring support.
              </p>
              <a
                href="tel:+917206720647"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[#0b7c73]/30 px-5 py-4 text-sm font-extrabold text-[#0b7c73]"
              >
                <Phone size={17} />
                Talk to Expert
              </a>
            </div>

            <div className="rounded-[28px] bg-gradient-to-br from-[#071c35] to-[#0b7c73] p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-black">Social Connections</h3>

                <span className="rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[2px] text-white/70">
                  Follow Us
                </span>
              </div>

              <div className="mt-5 flex items-center justify-center gap-4">
                <SocialCircle
                  href="https://www.instagram.com/"
                  bg="bg-gradient-to-br from-pink-500 via-red-500 to-yellow-400"
                  icon={<FaInstagram size={18} />}
                />

                <SocialCircle
                  href="https://www.facebook.com/"
                  bg="bg-[#1877F2]"
                  icon={<FaFacebookF size={18} />}
                />

                <SocialCircle
                  href="https://www.linkedin.com/"
                  bg="bg-[#0A66C2]"
                  icon={<FaLinkedinIn size={18} />}
                />

                <SocialCircle
                  href="https://www.youtube.com/"
                  bg="bg-[#FF0000]"
                  icon={<FaYoutube size={18} />}
                />
              </div>
            </div>
          </aside>
        </div>
      </main>

      {showApply && (
        <ApplyModal
          job={job}
          step={step}
          setStep={setStep}
          form={form}
          success={success}
          loading={loading}
          handleChange={handleChange}
          sendOtp={sendOtp}
          verifyOtp={verifyOtp}
          applyJob={applyJob}
          onClose={() => {
            setShowApply(false);
            setSuccess("");
          }}
        />
      )}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[82px] max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex flex-col">
          <img
            src="/multiclout-logo.png"
            alt="Multiclout"
            className="h-11 w-auto object-contain"
          />
          
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/jobs"
            className="rounded-full bg-[#071c35] px-5 py-3 text-sm font-extrabold text-white"
          >
            Jobs
          </Link>
          <Link
            to="/"
            className="hidden rounded-full border border-slate-200 px-5 py-3 text-sm font-extrabold text-[#071c35] sm:inline-flex"
          >
            Home
          </Link>
        </div>
      </div>
    </header>
  );
}

function ApplyModal({
  job,
  step,
  form,
  success,
  loading,
  handleChange,
  sendOtp,
  verifyOtp,
  applyJob,
  onClose,
}) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center overflow-y-auto bg-black/50 p-4">
      <div className="relative w-full max-w-2xl rounded-3xl bg-white p-6 shadow-2xl">
        <button
          onClick={onClose}
          className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-slate-100"
        >
          <X size={20} />
        </button>

        <h2 className="pr-12 text-2xl font-black text-[#071c35]">
          Apply for {job.title}
        </h2>
        <p className="mt-1 text-sm font-semibold text-slate-500">
          {job.companyName}
        </p>

        {success && (
          <div className="mt-5 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700">
            {success}
          </div>
        )}

        {step === "mobile" && (
          <div className="mt-6">
            <label className="text-sm font-extrabold text-slate-700">
              Mobile Number
            </label>
            <input
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none"
            />
            <button
              onClick={sendOtp}
              disabled={loading}
              className="mt-4 w-full rounded-2xl bg-[#071c35] px-5 py-4 text-sm font-black text-white"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          </div>
        )}

        {step === "otp" && (
          <div className="mt-6">
            <label className="text-sm font-extrabold text-slate-700">
              Enter OTP
            </label>
            <input
              name="otp"
              value={form.otp}
              onChange={handleChange}
              placeholder="Enter OTP"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none"
            />
            <button
              onClick={verifyOtp}
              disabled={loading}
              className="mt-4 w-full rounded-2xl bg-[#071c35] px-5 py-4 text-sm font-black text-white"
            >
              {loading ? "Verifying..." : "Verify OTP"}
            </button>
          </div>
        )}

        {step === "details" && (
          <form onSubmit={applyJob} className="mt-6 grid gap-4 md:grid-cols-2">
            <Input
              label="Full Name *"
              name="name"
              value={form.name}
              onChange={handleChange}
            />
            <Input
              label="Mobile *"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
            />
            <Input
              label="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
            <Input
              label="Course"
              name="course"
              value={form.course}
              onChange={handleChange}
            />
            <Input
              label="College Name"
              name="collegeName"
              value={form.collegeName}
              onChange={handleChange}
            />
            <Input
              label="Experience"
              name="experience"
              value={form.experience}
              onChange={handleChange}
            />

            <div className="md:col-span-2">
              <label className="text-sm font-extrabold text-slate-700">
                Message
              </label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="3"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
              />
            </div>

            <label className="md:col-span-2 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center">
              <Upload className="mx-auto text-[#071c35]" />
              <span className="mt-2 block text-sm font-bold text-slate-700">
                {form.cvFile ? form.cvFile.name : "Upload CV"}
              </span>
              <input
                type="file"
                name="cvFile"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                hidden
                onChange={handleChange}
              />
            </label>

            <button
              disabled={loading}
              className="md:col-span-2 rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] px-5 py-4 text-sm font-black text-white"
            >
              {loading ? "Submitting..." : "Submit Application"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm font-extrabold text-slate-700">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none"
      />
    </div>
  );
}

function Info({ icon, text }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="text-[#0b7c73]">{icon}</span>
      {text}
    </span>
  );
}

function Detail({ label, value, icon }) {
  return (
    <div className="flex gap-3">
      <div className="mt-1 text-slate-400">{icon}</div>
      <div>
        <p className="text-sm font-bold text-slate-400">{label}</p>
        <p className="mt-1 font-semibold text-slate-800">{value}</p>
      </div>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <section className="rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="mb-5 text-xl font-black text-[#071c35]">{title}</h2>
      {children}
    </section>
  );
}

function SocialCircle({ href, icon, bg }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`grid h-12 w-12 place-items-center rounded-full text-white shadow-md transition duration-300 hover:-translate-y-1 hover:scale-105 ${bg}`}
    >
      {icon}
    </a>
  );
}

function Badge({ children }) {
  return (
    <span className="rounded-xl bg-slate-100 px-3 py-2 text-xs font-extrabold text-slate-600">
      {children}
    </span>
  );
}

export default JobDetail;
