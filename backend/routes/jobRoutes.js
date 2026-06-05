const express = require("express");
const multer = require("multer");
const path = require("path");

const { protectAdmin } = require("../middleware/authMiddleware");
const jobController = require("../controllers/jobController");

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

router.get("/", jobController.getJobs);
router.get("/admin/all", protectAdmin, jobController.getAdminJobs);
router.get("/:slug", jobController.getSingleJob);

router.post(
  "/",
  protectAdmin,
  upload.single("companyLogo"),
  jobController.createJob
);

router.put(
  "/:id",
  protectAdmin,
  upload.single("companyLogo"),
  jobController.updateJob
);

router.delete("/:id", protectAdmin, jobController.deleteJob);

module.exports = router;