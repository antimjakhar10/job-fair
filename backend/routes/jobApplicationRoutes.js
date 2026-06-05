const express = require("express");
const multer = require("multer");
const path = require("path");

const { protectAdmin, protectUser } = require("../middleware/authMiddleware");
const jobApplicationController = require("../controllers/jobApplicationController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const name = path
      .basename(file.originalname, ext)
      .replace(/\s+/g, "-")
      .replace(/[^a-zA-Z0-9-_]/g, "");

    cb(null, `${Date.now()}-${name}${ext}`);
  },
});

const upload = multer({ storage });

router.post("/send-otp", jobApplicationController.sendJobOtp);
router.post("/verify-otp", jobApplicationController.verifyJobOtp);

router.post(
  "/apply",
  protectUser,
  upload.single("cvFile"),
  jobApplicationController.applyForJob
);

router.get("/", protectAdmin, jobApplicationController.getJobApplications);
router.delete("/:id", protectAdmin, jobApplicationController.deleteJobApplication);

module.exports = router;