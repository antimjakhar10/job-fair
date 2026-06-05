const Job = require("../models/Job");

const slugify = (text = "") =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");

const makeUniqueSlug = async (title, currentId = null) => {
  const baseSlug = slugify(title) || `job-${Date.now()}`;
  let slug = baseSlug;
  let count = 1;

  while (true) {
    const existing = await Job.findOne({ slug });

    if (!existing || String(existing._id) === String(currentId)) {
      return slug;
    }

    slug = `${baseSlug}-${count}`;
    count++;
  }
};

const parseArray = (value) => {
  if (!value) return [];

  if (Array.isArray(value)) return value;

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed)) return parsed;
  } catch (error) {}

  return String(value)
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
};

exports.createJob = async (req, res) => {
  try {
    const body = req.body;

    const slug = await makeUniqueSlug(body.title);

    const job = await Job.create({
      title: body.title,
      slug,

      companyName: body.companyName,
      companyLogo: req.file ? `/uploads/${req.file.filename}` : "",
      companyType: body.companyType || "Company",

      location: body.location,
      salary: body.salary || "",
      minSalary: Number(body.minSalary || 0),
      maxSalary: Number(body.maxSalary || 0),

      experience: body.experience || "Freshers only",
      workMode: body.workMode || "Work from office",
      workType: body.workType || "Full Time",
      workShift: body.workShift || "Day shift",
      department: body.department || "",
      roleCategory: body.roleCategory || "",

      education: body.education || "",
      gender: body.gender || "Any gender",
      skills: parseArray(body.skills),

      description: body.description,
      highlights: parseArray(body.highlights),
      benefits: parseArray(body.benefits),

      aboutCompany: body.aboutCompany || "",
      companyAddress: body.companyAddress || "",
      datePosted: body.datePosted || "Today",
      applicants: Number(body.applicants || 0),

      active: body.active === "false" ? false : true,
      featured: body.featured === "true",
    });

    res.status(201).json({ success: true, data: job });
  } catch (error) {
    console.error("Create job error:", error);
    res.status(500).json({ success: false, message: "Failed to create job" });
  }
};

exports.getJobs = async (req, res) => {
  try {
    const {
      search,
      department,
      workMode,
      workType,
      workShift,
      experience,
      companyType,
      sort,
    } = req.query;

    const filter = { active: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { companyName: { $regex: search, $options: "i" } },
        { location: { $regex: search, $options: "i" } },
        { department: { $regex: search, $options: "i" } },
      ];
    }

    if (department) filter.department = department;
    if (workMode) filter.workMode = workMode;
    if (workType) filter.workType = workType;
    if (workShift) filter.workShift = workShift;
    if (experience) filter.experience = experience;
    if (companyType) filter.companyType = companyType;

    let sortOption = { createdAt: -1 };

    if (sort === "salaryHigh") sortOption = { maxSalary: -1 };
    if (sort === "salaryLow") sortOption = { minSalary: 1 };
    if (sort === "old") sortOption = { createdAt: 1 };

    const jobs = await Job.find(filter).sort(sortOption);

    res.json({ success: true, data: jobs });
  } catch (error) {
    console.error("Get jobs error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch jobs" });
  }
};

exports.getAdminJobs = async (req, res) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json({ success: true, data: jobs });
  } catch (error) {
    console.error("Get admin jobs error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch jobs" });
  }
};

exports.getSingleJob = async (req, res) => {
  try {
    const job = await Job.findOne({ slug: req.params.slug });

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    res.json({ success: true, data: job });
  } catch (error) {
    console.error("Get single job error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch job" });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const body = req.body;

    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ success: false, message: "Job not found" });
    }

    job.title = body.title;
    job.slug = await makeUniqueSlug(body.title, job._id);

    job.companyName = body.companyName;
    job.companyType = body.companyType || "Company";

    if (req.file) {
      job.companyLogo = `/uploads/${req.file.filename}`;
    }

    job.location = body.location;
    job.salary = body.salary || "";
    job.minSalary = Number(body.minSalary || 0);
    job.maxSalary = Number(body.maxSalary || 0);

    job.experience = body.experience || "Freshers only";
    job.workMode = body.workMode || "Work from office";
    job.workType = body.workType || "Full Time";
    job.workShift = body.workShift || "Day shift";
    job.department = body.department || "";
    job.roleCategory = body.roleCategory || "";

    job.education = body.education || "";
    job.gender = body.gender || "Any gender";
    job.skills = parseArray(body.skills);

    job.description = body.description;
    job.highlights = parseArray(body.highlights);
    job.benefits = parseArray(body.benefits);

    job.aboutCompany = body.aboutCompany || "";
    job.companyAddress = body.companyAddress || "";
    job.datePosted = body.datePosted || "Today";
    job.applicants = Number(body.applicants || 0);

    job.active = body.active === "false" ? false : true;
    job.featured = body.featured === "true";

    await job.save();

    res.json({ success: true, data: job });
  } catch (error) {
    console.error("Update job error:", error);
    res.status(500).json({ success: false, message: "Failed to update job" });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Job deleted" });
  } catch (error) {
    console.error("Delete job error:", error);
    res.status(500).json({ success: false, message: "Failed to delete job" });
  }
};