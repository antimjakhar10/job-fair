const express = require("express");
const multer = require("multer");
const path = require("path");

const { protectAdmin } = require("../middleware/authMiddleware");
const blogController = require("../controllers/blogController");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads");
  },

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

router.get("/", blogController.getBlogs);
router.get("/admin/all", protectAdmin, blogController.getAdminBlogs);
router.get("/:slug", blogController.getSingleBlog);

router.post(
  "/",
  protectAdmin,
  upload.single("image"),
  blogController.createBlog
);

router.put(
  "/:id",
  protectAdmin,
  upload.single("image"),
  blogController.updateBlog
);

router.delete("/:id", protectAdmin, blogController.deleteBlog);

module.exports = router;