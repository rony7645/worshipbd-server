const mongoose = require("mongoose");

const caseStudySchemas = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    categories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "case-studies-category",
      },
    ],
    featuredImg: {
      type: String,
    },
    status: {
      type: String,
      enum: ["active", "inactive"],
    },
  },
  { timestamps: true }
);

const CaseStudy = mongoose.model("casestudy", caseStudySchemas);

module.exports = CaseStudy;
