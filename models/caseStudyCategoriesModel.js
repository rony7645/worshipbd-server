const mongoose = require("mongoose");

const caseStudyCategoriesSchemas = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

const CaseStudiesCategories = mongoose.model(
  "case-studies-category",
  caseStudyCategoriesSchemas
);

module.exports = CaseStudiesCategories;
