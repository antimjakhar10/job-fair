const Blog = require("../models/Blog");

const slugify = (text = "") => {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
};

const makeUniqueSlug = async (title, currentId = null) => {
  const baseSlug = slugify(title);
  let slug = baseSlug || `blog-${Date.now()}`;
  let count = 1;

  while (true) {
    const existing = await Blog.findOne({ slug });

    if (!existing || String(existing._id) === String(currentId)) {
      return slug;
    }

    slug = `${baseSlug}-${count}`;
    count++;
  }
};

exports.createBlog = async (req, res) => {
  try {
    const { title, shortDescription, description, active } = req.body;

    const slug = await makeUniqueSlug(title);

    const blog = await Blog.create({
      title,
      slug,
      shortDescription,
      description,
      active: active === "false" ? false : true,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    console.error("Create blog error:", error);
    res.status(500).json({ success: false, message: "Failed to create blog" });
  }
};

exports.getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ active: true }).sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    console.error("Get blogs error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch blogs" });
  }
};

exports.getAdminBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    console.error("Get admin blogs error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch blogs" });
  }
};

exports.getSingleBlog = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    res.json({ success: true, data: blog });
  } catch (error) {
    console.error("Get single blog error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch blog" });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const { title, shortDescription, description, active } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({
        success: false,
        message: "Blog not found",
      });
    }

    blog.title = title;
    blog.shortDescription = shortDescription;
    blog.description = description;
    blog.active = active === "false" ? false : true;
    blog.slug = await makeUniqueSlug(title, blog._id);

    if (req.file) {
      blog.image = `/uploads/${req.file.filename}`;
    }

    await blog.save();

    res.json({ success: true, data: blog });
  } catch (error) {
    console.error("Update blog error:", error);
    res.status(500).json({ success: false, message: "Failed to update blog" });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Blog deleted" });
  } catch (error) {
    console.error("Delete blog error:", error);
    res.status(500).json({ success: false, message: "Failed to delete blog" });
  }
};