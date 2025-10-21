const BlogsCategories = require("../models/blogCategoriesModel");
const Blogs = require("../models/blogModel");

const getAllCategories = async (req, res) => {
  try {
    const blogCategories = await BlogsCategories.find();
    res.status(200).json(blogCategories);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

const getOneCategory = async (req, res) => {
  try {
    const category = await BlogsCategories.findOne({slug: req.params.slug});
    const seletBlog = await Blogs.find({categories: category._id}).populate("categories")
    res.status(200).json(seletBlog);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

const createCategory = async (req, res) => {
  const { title, slug } = req.body;
  try {
    const newCategory = await new BlogsCategories({ title, slug }).save();
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

const updateCategory = async (req, res) => {
  try {
    const { title } = req.body;
    let dbCategory = await BlogsCategories.findById(req.params.id);
    let isModified = false;
    if (title && dbCategory.title !== title) {
      dbCategory.title = title;
      isModified = true;
    }
    if (isModified) {
      await dbCategory.save();
      res.status(200).json(dbCategory);
    }
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const deleteCategory = await BlogsCategories.findOneAndDelete({
      _id: req.params.id,
    });
    res.status(200).json(deleteCategory);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

module.exports = {
  getAllCategories,
  getOneCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};
