const express = require("express");
const {
  getAllCaseStudies,
  getOneCaseStudy,
  createCaseStudy,
  deleteCaseStudy,
} = require("../controllers/caseStudyController");
const slugMaker = require("../middleware/slugMaker");
const route = express.Router();
const multer = require("multer");
const {
  getAllCaseStudiesCategories,
  getSpecificCategoryCase,
  createCaseStudyCategory,
  updateCaseStudyCategory,
  deleteCaseStudyCategory,
} = require("../controllers/caseStudiesCategoriesController");
const upload = multer({ storage: multer.memoryStorage() });

// Case studies categories routes
route.get("/categories", getAllCaseStudiesCategories);
route.get("/categories/:slug", getSpecificCategoryCase);
route.post("/categories/", slugMaker, createCaseStudyCategory);
route.patch("/categories/:id", updateCaseStudyCategory);
route.delete("/categories/:id", deleteCaseStudyCategory);

//Case studies routes
route.get("/", getAllCaseStudies);
route.get("/:slug", getOneCaseStudy);
route.post("/", upload.single("featuredImg"), slugMaker, createCaseStudy);
route.patch("/:id", upload.single("featuredImg"), createCaseStudy);
route.delete("/:id", deleteCaseStudy);

module.exports = route;
