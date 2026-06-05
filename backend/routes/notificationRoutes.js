const express = require("express");

const {
  requireUser,
  protectAdmin,
} = require("../middleware/authMiddleware");

const notificationController = require("../controllers/notificationController");

const router = express.Router();

router.get("/my", requireUser, notificationController.getMyNotifications);
router.put(
  "/my/:id/read",
  requireUser,
  notificationController.markNotificationRead
);

router.get("/admin/users", protectAdmin, notificationController.getAdminUsers);
router.post(
  "/admin/send",
  protectAdmin,
  notificationController.sendNotificationToUser
);
router.post(
  "/admin/application/:id/send",
  protectAdmin,
  notificationController.sendNotificationFromApplication
);

module.exports = router;