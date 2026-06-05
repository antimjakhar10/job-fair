const express = require("express");
const multer = require("multer");
const path = require("path");

const { requireUser } = require("../middleware/authMiddleware");
const userController = require("../controllers/userController");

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

router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);

router.get("/me", requireUser, userController.getMyProfile);
router.put(
  "/me",
  requireUser,
  upload.fields([
    { name: "profileImage", maxCount: 1 },
    { name: "cvFile", maxCount: 1 },
  ]),
  userController.updateMyProfile
);

router.get("/my-applications", requireUser, userController.getMyApplications);

module.exports = router;