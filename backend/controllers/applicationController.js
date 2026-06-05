const Application = require("../models/Application");

exports.createApplication = async (req, res) => {
  try {
    const { name, mobile, course, collegeName, message } = req.body;

    if (!name || !mobile || !course || !collegeName) {
      return res.status(400).json({
        success: false,
        message: "Name, mobile, course and college name are required",
      });
    }

    const cleanMobile = String(mobile).trim();

    const existingApplication = await Application.findOne({
      mobile: cleanMobile,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        message:
          "An application has already been submitted with this mobile number.",
      });
    }

    const cvFile = req.file ? `/uploads/${req.file.filename}` : "";

    const application = await Application.create({
      name,
      mobile: cleanMobile,
      course,
      collegeName,
      message,
      cvFile,
    });

    res.status(201).json({
      success: true,
      message: "Application submitted successfully",
      data: application,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    await Application.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Application deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};