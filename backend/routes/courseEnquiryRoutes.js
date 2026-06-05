const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  createCourseEnquiry,
  getCourseEnquiries,
  deleteCourseEnquiry,
} = require("../controllers/courseEnquiryController");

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
  const allowedTypes = /jpeg|jpg|png|webp/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  const mime =
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/webp";

  if (ext && mime) cb(null, true);
  else cb(new Error("Only image files are allowed"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 3 * 1024 * 1024,
  },
});

router.post("/", upload.single("passportPhoto"), createCourseEnquiry);
router.get("/", protectAdmin, getCourseEnquiries);
router.delete("/:id", protectAdmin, deleteCourseEnquiry);

module.exports = router;