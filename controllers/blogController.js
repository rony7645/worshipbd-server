const Blogs = require("../models/blogModel");
const fs = require("fs");
const path = require("path");

// get all blogs
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blogs.find().populate("categories");
    res.status(200).json(blogs);
  } catch (error) {
    res.status(500).json({ Error: "Something went wrong!" });
  }
};

// get one blog
const getOneBlogs = async (req, res) => {
  try {
    const blog = await Blogs.findOne({ slug: req.params.slug });
    res.status(200).json(blog);
  } catch (error) {
    res.status(500).json({ Error: "Something went wrong!" });
  }
};

// create blog
const createBlogs = async (req, res) => {
  try {
    const {
      title,
      slug: baseSlug,
      description,
      status,
      categories,
      featuredImg,
    } = req.body;

    // slug uniqe auto
    let slug = baseSlug;
    const existingSlugs = await Blogs.find({
      slug: { $regex: `^${baseSlug}(-\\d+)?$`, $options: "i" },
    }).select("slug");

    if (existingSlugs.length > 0) {
      const numbers = existingSlugs.map((item) => {
        const match = item.slug.match(/-(\d+)$/);
        return match ? parseInt(match[1]) : 0;
      });
      const maxNumber = Math.max(...numbers);
      slug = `${baseSlug}-${maxNumber + 1}`;
    }

    let newBlog = await Blogs.create({
      title,
      slug,
      description,
      status,
      categories,
      featuredImg,
    });

    let fileName;
    if (req.file) {
      const uploadDir = path.join(__dirname, "..", "uploads/blogs");
      fileName =
        Date.now() +
        "-" +
        req.file.originalname.toLowerCase().replace(/\s+/g, "-");
      uploadPath = path.join(uploadDir, fileName);
      fs.writeFileSync(uploadPath, req.file.buffer);
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);
    }

    newBlog.featuredImg = `${req.protocol}://${req.get(
      "host"
    )}/uploads/blogs/${fileName}`;

    await newBlog.save();
    res.status(201).json(newBlog);
  } catch (error) {
    res.status(500).json(error);
  }
};

// update blog
const updateBlogs = async (req, res) => {
  try {
    const {
      title,
      slug: baseSlug,
      description,
      status,
      categories,
      featuredImg,
    } = req.body;
    const updateBlog = await Blogs.findById(req.params.id);

    let isModifed = false;

    if (title && updateBlog.title !== title) {
      updateBlog.title = title;
      isModifed = true;
    }

    if (slug && updateBlog.slug !== slug) {
      updateBlog.slug = slug;
      isModifed = true;
    }

    if (description && updateBlog.description !== description) {
      updateBlog.description = description;
      isModifed = true;
    }

    if (status && updateBlog.status !== status) {
      updateBlog.status = status;
      isModifed = true;
    }

    if (categories && updateBlog.categories !== categories) {
      updateBlog.categories = categories;
      isModifed = true;
    }

    if (req.file) {
      if (updateBlog.featuredImg) {
        const oldFile = path
          .join(__dirname, "..", "uploads/blogs")
          .updateBlog.featuredImg.split("/uploads/blogs/")[1];
        if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);

        const fileName =
          Date.now() +
          "-" +
          req.file.originalname.toLowerCase().replace(/\s+/g, "-");

        const uploadDir = path.join(__dirname, "..", "uploads/blogs", fileName);
        fs.writeFileSync(uploadDir, req.file.buffer);

        updateBlog.featuredImg = `${req.protocol}://${req.get(
          "host"
        )}/uploads/blogs/${fileName}`;
        isModifed = true;
      }
    }
  } catch (error) {
    res.status(500).json({ Error: "Something went wrong!" });
  }
};

// delete blog
const deleteBlogs = async (req, res) => {
  try {
    const deleteBlog = await Blogs.findById(req.params.id);
    if (deleteBlog.featuredImg) {
      const oldFile = deleteBlog.featuredImg.split("/uploads/blogs/")[1];
      const uploadedPath = path.join(__dirname, "..", "uploads/blogs", oldFile);
      if (fs.existsSync(uploadedPath)) fs.unlinkSync(uploadedPath);
    }
    await deleteBlog.deleteOne();
    res.status(200).json({ message: "Delete Success" });
  } catch (error) {
    res.status(500).json({ Error: "Something went wrong!" });
  }
};

module.exports = {
  getAllBlogs,
  getOneBlogs,
  createBlogs,
  updateBlogs,
  deleteBlogs,
};
