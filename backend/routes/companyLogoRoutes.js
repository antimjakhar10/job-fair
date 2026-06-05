const express = require("express");
const multer = require("multer");
const path = require("path");

const {
  createCompanyLogo,
  getCompanyLogos,
  getAllCompanyLogos,
  updateCompanyLogo,
  deleteCompanyLogo,
} = require("../controllers/companyLogoController");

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
  const allowedTypes = /jpeg|jpg|png|webp|svg/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());

  const mime =
    file.mimetype === "image/jpeg" ||
    file.mimetype === "image/jpg" ||
    file.mimetype === "image/png" ||
    file.mimetype === "image/webp" ||
    file.mimetype === "image/svg+xml";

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

router.get("/", getCompanyLogos);
router.get("/admin", protectAdmin, getAllCompanyLogos);
router.post("/", protectAdmin, upload.single("logo"), createCompanyLogo);
router.put("/:id", protectAdmin, upload.single("logo"), updateCompanyLogo);
router.delete("/:id", protectAdmin, deleteCompanyLogo);

module.exports = router;