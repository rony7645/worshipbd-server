const mongoose = require("mongoose");

const categorySchemas = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

const BlogsCategories = mongoose.model("blogs-category", categorySchemas);

module.exports = BlogsCategories;
