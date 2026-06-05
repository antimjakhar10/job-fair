const Notification = require("../models/Notification");
const User = require("../models/User");
const JobApplication = require("../models/JobApplication");

exports.getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user.id })
      .populate("job", "title companyName slug")
      .populate("application")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: notifications,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch notifications",
    });
  }
};

exports.markNotificationRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      { isRead: true },
      { new: true }
    );

    res.json({
      success: true,
      data: notification,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update notification",
    });
  }
};

exports.getAdminUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });

    res.json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch users",
    });
  }
};

exports.sendNotificationToUser = async (req, res) => {
  try {
    const { userId, title, message, type, jobId, applicationId } = req.body;

    if (!userId || !title || !message) {
      return res.status(400).json({
        success: false,
        message: "User, title and message are required",
      });
    }

    const notification = await Notification.create({
      user: userId,
      title,
      message,
      type: type || "general",
      job: jobId || null,
      application: applicationId || null,
    });

    res.status(201).json({
      success: true,
      message: "Notification sent",
      data: notification,
    });
  } catch (error) {
    console.error("Send notification error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send notification",
    });
  }
};

exports.sendNotificationFromApplication = async (req, res) => {
  try {
    const { title, message } = req.body;

    const application = await JobApplication.findById(req.params.id).populate(
      "job",
      "title"
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    if (!application.user) {
      return res.status(400).json({
        success: false,
        message: "This application is not linked with any registered user",
      });
    }

    const notification = await Notification.create({
      user: application.user,
      title: title || "Job application update",
      message,
      type: "job_application",
      job: application.job?._id || null,
      application: application._id,
    });

    res.status(201).json({
      success: true,
      message: "Notification sent to applicant",
      data: notification,
    });
  } catch (error) {
    console.error("Application notification error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send notification",
    });
  }
};