const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true },

    companyName: { type: String, required: true, trim: true },
    companyLogo: { type: String, default: "" },
    companyType: { type: String, default: "Company" },

    location: { type: String, required: true },
    salary: { type: String, default: "" },
    minSalary: { type: Number, default: 0 },
    maxSalary: { type: Number, default: 0 },

    experience: { type: String, default: "Freshers only" },
    workMode: { type: String, default: "Work from office" },
    workType: { type: String, default: "Full Time" },
    workShift: { type: String, default: "Day shift" },
    department: { type: String, default: "" },
    roleCategory: { type: String, default: "" },

    education: { type: String, default: "" },
    gender: { type: String, default: "Any gender" },
    skills: [{ type: String }],

    description: { type: String, required: true },
    highlights: [{ type: String }],
    benefits: [{ type: String }],

    aboutCompany: { type: String, default: "" },
    companyAddress: { type: String, default: "" },

    datePosted: { type: String, default: "Today" },
    applicants: { type: Number, default: 0 },

    active: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Job", jobSchema);