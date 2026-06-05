const CourseEnquiry = require("../models/CourseEnquiry");

exports.createCourseEnquiry = async (req, res) => {
  try {
    const {
      fullName,
      guardianName,
      dob,
      gender,
      mobile,
      email,
      aadharNumber,
      panNumber,
      address,
      city,
      state,
      pincode,
      courseName,
      modeOfTraining,
      preferredBatchTime,
      educationApplicable,
      educationDetails,
      currentlyWorking,
      companyName,
      designation,
      workExperience,
      declarationAccepted,
    } = req.body;

    if (!fullName || !mobile || !courseName) {
      return res.status(400).json({
        success: false,
        message: "Full name, mobile number and course name are required",
      });
    }

    const passportPhoto = req.file ? `/uploads/${req.file.filename}` : "";

    const enquiry = await CourseEnquiry.create({
      fullName,
      guardianName,
      dob,
      gender,
      mobile,
      email,
      aadharNumber,
      panNumber,
      address,
      city,
      state,
      pincode,
      courseName,
      modeOfTraining,
      preferredBatchTime,
      educationApplicable: educationApplicable
        ? JSON.parse(educationApplicable)
        : [],
      educationDetails: educationDetails ? JSON.parse(educationDetails) : [],
      currentlyWorking,
      companyName,
      designation,
      workExperience,
      passportPhoto,
      declarationAccepted: declarationAccepted === "true",
    });

    res.status(201).json({
      success: true,
      message: "Registration form submitted successfully",
      data: enquiry,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.getCourseEnquiries = async (req, res) => {
  try {
    const enquiries = await CourseEnquiry.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      data: enquiries,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.deleteCourseEnquiry = async (req, res) => {
  try {
    await CourseEnquiry.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};