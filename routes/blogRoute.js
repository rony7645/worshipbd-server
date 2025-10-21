const express = require("express");
const multer = require("multer");
const upload = multer({ storage: multer.memoryStorage() });
const {
  getAllBlogs,
  getOneBlogs,
  createBlogs,
  updateBlogs,
  deleteBlogs,
} = require("../controllers/blogController");
const slugMaker = require("../middleware/slugMaker");
const {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getOneCategory,
} = require("../controllers/blogCategoriesController");
const route = express.Router();

// Blog Categories route
route.get("/categories", getAllCategories);
route.get("/categories/:slug", getOneCategory);
route.post("/categories", slugMaker, createCategory);
route.patch("/categories/:id", updateCategory);
route.delete("/categories/:id", deleteCategory);

// Blogs route
route.get("/", getAllBlogs);
route.get("/:slug", getOneBlogs);
route.post("/", upload.single("featuredImg"), slugMaker, createBlogs);
route.patch("/:id", upload.single("featuredImg"), updateBlogs);
route.delete("/:id", deleteBlogs);

module.exports = route;
