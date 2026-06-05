import { useState } from "react";
import axios from "axios";
import { Camera, GraduationCap, Send } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://jobs.multiclout.com";

const emptyEducation = [
  {
    qualification: "10th",
    boardUniversity: "",
    yearOfPassing: "",
    percentageCgpa: "",
  },
  {
    qualification: "12th",
    boardUniversity: "",
    yearOfPassing: "",
    percentageCgpa: "",
  },
  {
    qualification: "Graduation (UG)",
    boardUniversity: "",
    yearOfPassing: "",
    percentageCgpa: "",
  },
  {
    qualification: "Post Graduation (PG)",
    boardUniversity: "",
    yearOfPassing: "",
    percentageCgpa: "",
  },
  {
    qualification: "Other",
    boardUniversity: "",
    yearOfPassing: "",
    percentageCgpa: "",
  },
];

function RegistrationForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    fullName: "",
    guardianName: "",
    dob: "",
    gender: "",
    mobile: "",
    email: "",
    aadharNumber: "",
    panNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    courseName: "",
    modeOfTraining: "",
    preferredBatchTime: "",
    educationApplicable: [],
    educationDetails: emptyEducation,
    currentlyWorking: "",
    companyName: "",
    designation: "",
    workExperience: "",
    passportPhoto: null,
    declarationAccepted: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "file" ? files[0] : type === "checkbox" ? checked : value,
    }));
  };

  const toggleEducation = (value) => {
    setForm((prev) => {
      const exists = prev.educationApplicable.includes(value);

      return {
        ...prev,
        educationApplicable: exists
          ? prev.educationApplicable.filter((item) => item !== value)
          : [...prev.educationApplicable, value],
      };
    });
  };

  const handleEducationChange = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.educationDetails];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, educationDetails: updated };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");

    try {
      const formData = new FormData();

      Object.keys(form).forEach((key) => {
        if (key === "educationApplicable" || key === "educationDetails") {
          formData.append(key, JSON.stringify(form[key]));
        } else if (key === "passportPhoto") {
          if (form.passportPhoto) {
            formData.append("passportPhoto", form.passportPhoto);
          }
        } else {
          formData.append(key, form[key]);
        }
      });

      await axios.post(`${API}/api/course-enquiries`, formData);

      setSuccess("Registration form submitted successfully.");

      setForm({
        fullName: "",
        guardianName: "",
        dob: "",
        gender: "",
        mobile: "",
        email: "",
        aadharNumber: "",
        panNumber: "",
        address: "",
        city: "",
        state: "",
        pincode: "",
        courseName: "",
        modeOfTraining: "",
        preferredBatchTime: "",
        educationApplicable: [],
        educationDetails: emptyEducation,
        currentlyWorking: "",
        companyName: "",
        designation: "",
        workExperience: "",
        passportPhoto: null,
        declarationAccepted: false,
      });
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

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
              <p className="text-xs font-semibold text-slate-500">
                Course Registration
              </p>
            </div>
          </a>

          <a
            href="/"
            className="rounded-full border border-[#0b7c73]/20 px-5 py-3 text-sm font-bold text-[#0b7c73] transition hover:bg-[#0b7c73] hover:text-white"
          >
            Back to Home
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-10">
        <section className="relative mb-8 overflow-hidden rounded-[36px] bg-gradient-to-r from-[#042c4b] via-[#075f73] to-[#0b8f70] p-9 text-center text-white shadow-[0_24px_70px_rgba(7,28,53,0.22)]">
  <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-white/10" />
  <div className="absolute -bottom-20 right-10 h-48 w-48 rounded-full bg-white/10" />

  <h2 className="relative text-3xl font-extrabold sm:text-5xl">
    Registration Form
  </h2>
  <p className="relative mt-3 text-sm font-medium text-white/85 sm:text-base">
    Please fill in the details below to register for the course.
  </p>
</section>

        {success && (
          <div className="mb-6 rounded-2xl bg-emerald-50 px-5 py-4 text-center font-bold text-emerald-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-7">
          <FormSection title="1. Personal Details">
            <div className="md:col-span-2 grid gap-6 lg:grid-cols-[1fr_230px]">
              {/* LEFT SIDE FORM */}
              <div className="grid gap-4 md:grid-cols-2">
                <Input
                  label="Full Name (As per ID Proof) *"
                  name="fullName"
                  value={form.fullName}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="PAN Card Number"
                  name="panNumber"
                  value={form.panNumber}
                  onChange={handleChange}
                />

                <Input
                  label="Father's / Guardian Name"
                  name="guardianName"
                  value={form.guardianName}
                  onChange={handleChange}
                />

                <Input
                  label="Address"
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                />

                <Input
                  label="Date of Birth"
                  name="dob"
                  type="date"
                  value={form.dob}
                  onChange={handleChange}
                />

                <Input
                  label="City"
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                />

                <Select
                  label="Gender"
                  name="gender"
                  value={form.gender}
                  onChange={handleChange}
                  options={["Male", "Female", "Other"]}
                />

                <Input
                  label="State"
                  name="state"
                  value={form.state}
                  onChange={handleChange}
                />

                <Input
                  label="Mobile Number *"
                  name="mobile"
                  value={form.mobile}
                  onChange={handleChange}
                  required
                />

                <Input
                  label="Pincode"
                  name="pincode"
                  value={form.pincode}
                  onChange={handleChange}
                />

                <Input
                  label="Email ID"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />

                <Input
                  label="Aadhar Card Number"
                  name="aadharNumber"
                  value={form.aadharNumber}
                  onChange={handleChange}
                />
              </div>

              {/* RIGHT SIDE PHOTO BOX */}
              <div className="flex justify-center lg:justify-end">
                <label className="group flex h-[220px] w-[190px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-[#0b3f76]/45 bg-white text-center transition hover:border-[#0b7c73] hover:bg-[#f7fbff]">
                  <input
                    type="file"
                    name="passportPhoto"
                    onChange={handleChange}
                    accept=".jpg,.jpeg,.png,.webp"
                    className="hidden"
                  />

                  {form.passportPhoto ? (
                    <img
                      src={URL.createObjectURL(form.passportPhoto)}
                      alt="Passport Preview"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <>
                      <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-[#005b96] to-[#15976b] text-white shadow-lg transition group-hover:scale-105">
                        <Camera size={24} />
                      </div>

                      <span className="text-sm font-bold leading-6 text-[#071c35]">
                        Paste / Upload
                        <br />
                        Passport Size
                        <br />
                        Photo
                      </span>

                      <span className="mt-3 text-xs font-medium text-slate-500">
                        JPG, PNG, WEBP
                      </span>
                    </>
                  )}
                </label>
              </div>
            </div>
          </FormSection>

          <FormSection title="2. Course Details">
            <Input
              label="Course Name *"
              name="courseName"
              value={form.courseName}
              onChange={handleChange}
              required
              className="md:col-span-2"
            />

            <RadioGroup
              label="Mode of Training"
              name="modeOfTraining"
              value={form.modeOfTraining}
              options={["Online", "Offline", "Hybrid"]}
              onChange={handleChange}
            />

            <RadioGroup
              label="Preferred Batch Time"
              name="preferredBatchTime"
              value={form.preferredBatchTime}
              options={["Morning", "Afternoon", "Evening", "Weekend"]}
              onChange={handleChange}
            />
          </FormSection>

          <FormSection title="3. Educational Details">
            <div className="md:col-span-2 flex flex-wrap gap-3">
              {[
                "10th",
                "12th",
                "Graduation (UG)",
                "Post Graduation (PG)",
                "Other",
              ].map((item) => (
                <label
                  key={item}
                  className="flex items-center gap-2 rounded-full bg-slate-50 px-4 py-2 text-sm font-semibold"
                >
                  <input
                    type="checkbox"
                    checked={form.educationApplicable.includes(item)}
                    onChange={() => toggleEducation(item)}
                  />
                  {item}
                </label>
              ))}
            </div>

            <div className="md:col-span-2 overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full min-w-[800px]">
                <thead className="bg-[#053052] text-white">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm">
                      Qualification
                    </th>
                    <th className="px-4 py-3 text-left text-sm">
                      Board / University
                    </th>
                    <th className="px-4 py-3 text-left text-sm">
                      Year of Passing
                    </th>
                    <th className="px-4 py-3 text-left text-sm">
                      Percentage / CGPA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {form.educationDetails.map((row, index) => (
                    <tr
                      key={row.qualification}
                      className="border-b border-slate-200"
                    >
                      <td className="px-4 py-3 text-sm font-semibold">
                        {row.qualification}
                      </td>
                      <td className="px-4 py-3">
                        <TableInput
                          value={row.boardUniversity}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "boardUniversity",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                      <td className="px-4 py-3">
                        <TableInput
                          value={row.yearOfPassing}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "yearOfPassing",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                      <td className="px-4 py-3">
                        <TableInput
                          value={row.percentageCgpa}
                          onChange={(e) =>
                            handleEducationChange(
                              index,
                              "percentageCgpa",
                              e.target.value,
                            )
                          }
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FormSection>

          <FormSection title="4. Work Experience Details">
            <RadioGroup
              label="Are you currently working?"
              name="currentlyWorking"
              value={form.currentlyWorking}
              options={["Yes", "No"]}
              onChange={handleChange}
            />
            <Input
              label="Company Name"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
            />
            <Input
              label="Designation"
              name="designation"
              value={form.designation}
              onChange={handleChange}
            />
            <Input
              label="Work Experience"
              name="workExperience"
              value={form.workExperience}
              onChange={handleChange}
              placeholder="Example: 1 Year"
            />
          </FormSection>

          <FormSection title="5. Documents Required">
            <div className="md:col-span-2 rounded-2xl bg-slate-50 p-5 text-sm font-medium leading-7 text-slate-700">
              <p>• Aadhar Card Copy</p>
              <p>• PAN Card Copy</p>
              <p>• Passport Size Photographs</p>
              <p>• Educational Documents / Marksheet / DMC Copy</p>
              <p>• 10th, 12th, UG / PG semester documents if applicable</p>
            </div>
          </FormSection>

          <FormSection title="6. Declaration">
            <label className="md:col-span-2 flex items-start gap-3 rounded-2xl bg-slate-50 p-5 text-sm font-semibold leading-7 text-slate-700">
              <input
                type="checkbox"
                name="declarationAccepted"
                checked={form.declarationAccepted}
                onChange={handleChange}
                required
                className="mt-1"
              />
              I hereby declare that all the information provided by me is true
              and correct to the best of my knowledge.
            </label>
          </FormSection>

          <button
            type="submit"
            disabled={loading}
            className="min-h-14 w-full rounded-2xl bg-gradient-to-r from-[#005b96] to-[#15976b] text-lg font-bold text-white shadow-lg transition hover:opacity-95 disabled:opacity-70"
          >
            <span className="inline-flex items-center gap-2">
              <Send size={20} />
              {loading ? "Submitting..." : "Submit Registration Form"}
            </span>
          </button>
        </form>
      </main>
    </div>
  );
}

function FormSection({ title, children }) {
  return (
    <section className="relative overflow-hidden rounded-[30px] border border-[#0b7c73]/20 bg-white p-6 shadow-[0_18px_45px_rgba(15,23,42,0.08)]">
      <div className="absolute right-0 top-0 h-24 w-24 rounded-bl-full bg-emerald-50" />

      <h3 className="relative mb-6 inline-flex rounded-2xl bg-gradient-to-r from-[#053052] to-[#0b7c73] px-5 py-2.5 text-lg font-bold text-white shadow-md">
        {title}
      </h3>

      <div className="relative grid gap-4 md:grid-cols-2">{children}</div>
    </section>
  );
}

function Input({
  label,
  name,
  value,
  onChange,
  type = "text",
  required,
  className = "",
  placeholder = "",
}) {
  return (
    <label className={`block text-sm font-semibold text-[#071c35] ${className}`}>
      {label}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#f8fbfd] px-4 py-3.5 font-medium text-slate-800 outline-none transition focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
      />
    </label>
  );
}

function Select({ label, name, value, onChange, options }) {
  return (
    <label className="block text-sm font-semibold text-[#071c35]">
      {label}
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-[#f8fbfd] px-4 py-3.5 font-medium outline-none transition focus:border-[#15976b] focus:bg-white focus:ring-4 focus:ring-emerald-100"
      >
        <option value="">Select</option>
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </label>
  );
}

function RadioGroup({ label, name, value, options, onChange }) {
  return (
    <div>
      <p className="mb-3 text-sm font-semibold text-[#071c35]">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map((item) => (
          <label
            key={item}
            className={`flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition ${
              value === item
                ? "border-[#15976b] bg-emerald-50 text-[#0b7c73]"
                : "border-slate-200 bg-[#f8fbfd] text-slate-600"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={item}
              checked={value === item}
              onChange={onChange}
            />
            {item}
          </label>
        ))}
      </div>
    </div>
  );
}

function TableInput({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={onChange}
      className="w-full rounded-xl border border-slate-200 bg-[#f8fbfd] px-3 py-2 text-sm outline-none focus:border-[#15976b] focus:bg-white"
    />
  );
}

export default RegistrationForm;
