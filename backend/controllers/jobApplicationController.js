const Job = require("../models/Job");
const JobApplication = require("../models/JobApplication");

const otpStore = new Map();

exports.sendJobOtp = async (req, res) => {
  try {
    const { mobile } = req.body;

    if (!mobile) {
      return res.status(400).json({
        success: false,
        message: "Mobile number is required",
      });
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    otpStore.set(mobile, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
    });

    console.log(`JOB APPLY OTP for ${mobile}: ${otp}`);

    res.json({
      success: true,
      message: "OTP sent successfully",
      devOtp: otp,
    });
  } catch (error) {
    console.error("Send job OTP error:", error);
    res.status(500).json({ success: false, message: "Failed to send OTP" });
  }
};

exports.verifyJobOtp = async (req, res) => {
  try {
    const { mobile, otp } = req.body;

    const saved = otpStore.get(mobile);

    if (!saved) {
      return res.status(400).json({
        success: false,
        message: "OTP not found. Please send again.",
      });
    }

    if (Date.now() > saved.expiresAt) {
      otpStore.delete(mobile);
      return res.status(400).json({
        success: false,
        message: "OTP expired. Please send again.",
      });
    }

    if (saved.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    otpStore.delete(mobile);

    res.json({
      success: true,
      message: "OTP verified successfully",
    });
  } catch (error) {
    console.error("Verify job OTP error:", error);
    res.status(500).json({ success: false, message: "Failed to verify OTP" });
  }
};

exports.applyForJob = async (req, res) => {
  try {
    const { jobId, name, mobile, email, course, collegeName, experience, message } =
      req.body;

    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const application = await JobApplication.create({
  job: jobId,
  user: req.user?.id || null,
  name,
  mobile,
  email,
  course,
  collegeName,
  experience,
  message,
  cvFile: req.file ? `/uploads/${req.file.filename}` : "",
});

    job.applicants = Number(job.applicants || 0) + 1;
    await job.save();

    res.status(201).json({
      success: true,
      message: "Applied successfully",
      data: application,
    });
  } catch (error) {
    console.error("Apply job error:", error);
    res.status(500).json({ success: false, message: "Failed to apply job" });
  }
};

exports.getJobApplications = async (req, res) => {
  try {
    const applications = await JobApplication.find()
  .populate("job", "title companyName location slug")
  .populate("user", "name mobile email")
  .sort({ createdAt: -1 });

    res.json({ success: true, data: applications });
  } catch (error) {
    console.error("Get job applications error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};

exports.deleteJobApplication = async (req, res) => {
  try {
    await JobApplication.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Application deleted" });
  } catch (error) {
    console.error("Delete job application error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to delete application",
    });
  }
};