const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  createApplication,
  getApplications,
  deleteApplication,
} = require("../controllers/applicationController");

const { protectAdmin } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },

  filename: (req, file, cb) => {
    const uniqueName =
      Date.now() +
      "-" +
      Math.round(Math.random() * 1e9) +
      path.extname(file.originalname);

    cb(null, uniqueName);
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp|pdf/;

  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  const mime =
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/webp" ||
    file.mimetype === "application/pdf";

  if (ext && mime) cb(null, true);
  else cb(new Error("Only image and PDF files are allowed"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

router.post("/", upload.single("cvFile"), createApplication);
router.get("/", protectAdmin, getApplications);
router.delete("/:id", protectAdmin, deleteApplication);

module.exports = router;