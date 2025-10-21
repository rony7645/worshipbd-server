const mongoose = require("mongoose");

const BlogSchemas = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      required: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "blogs-category",
      },
    ],
    featuredImg: {
      type: String,
    },
  },
  { timestamps: true }
);

const Blogs = mongoose.model("blog", BlogSchemas);

module.exports = Blogs;
