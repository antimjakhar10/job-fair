const jwt = require("jsonwebtoken");
const User = require("../models/User");
const JobApplication = require("../models/JobApplication");

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      role: "user",
    },
    process.env.JWT_SECRET,
    { expiresIn: "30d" }
  );
};

exports.registerUser = async (req, res) => {
  try {
    const { name, mobile, email, password, course, collegeName, experience } =
      req.body;

    if (!name || !mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, mobile and password are required",
      });
    }

    const exists = await User.findOne({ mobile });

    if (exists) {
      return res.status(400).json({
        success: false,
        message: "User already registered with this mobile",
      });
    }

    const user = await User.create({
      name,
      mobile,
      email,
      password,
      course,
      collegeName,
      experience,
    });

    res.status(201).json({
      success: true,
      message: "Registration successful",
      token: generateToken(user),
      data: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        course: user.course,
        collegeName: user.collegeName,
        experience: user.experience,
        profileImage: user.profileImage,
        cvFile: user.cvFile,
      },
    });
  } catch (error) {
    console.error("Register user error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to register user",
    });
  }
};

exports.loginUser = async (req, res) => {
  try {
    const { mobile, password } = req.body;

    if (!mobile || !password) {
      return res.status(400).json({
        success: false,
        message: "Mobile and password are required",
      });
    }

    const user = await User.findOne({ mobile });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid mobile or password",
      });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Your account is inactive. Please contact admin.",
      });
    }

    res.json({
      success: true,
      message: "Login successful",
      token: generateToken(user),
      data: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        course: user.course,
        collegeName: user.collegeName,
        experience: user.experience,
        profileImage: user.profileImage,
        cvFile: user.cvFile,
      },
    });
  } catch (error) {
    console.error("Login user error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to login user",
    });
  }
};

exports.getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
};

exports.updateMyProfile = async (req, res) => {
  try {
    const { name, email, course, collegeName, experience } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.name = name || user.name;
    user.email = email ?? user.email;
    user.course = course ?? user.course;
    user.collegeName = collegeName ?? user.collegeName;
    user.experience = experience ?? user.experience;

    if (req.files?.profileImage?.[0]) {
      user.profileImage = `/uploads/${req.files.profileImage[0].filename}`;
    }

    if (req.files?.cvFile?.[0]) {
      user.cvFile = `/uploads/${req.files.cvFile[0].filename}`;
    }

    await user.save();

    res.json({
      success: true,
      message: "Profile updated",
      data: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        email: user.email,
        course: user.course,
        collegeName: user.collegeName,
        experience: user.experience,
        profileImage: user.profileImage,
        cvFile: user.cvFile,
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
    });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await JobApplication.find({ user: req.user.id })
      .populate("job", "title companyName location slug")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: applications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch applications",
    });
  }
};