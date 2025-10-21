const CaseStudiesCategories = require("../models/caseStudyCategoriesModel");
const CaseStudy = require("../models/caseStudyModel");

// get all categories
const getAllCaseStudiesCategories = async (req, res) => {
  try {
    const allCategories = await CaseStudiesCategories.find();
    res.status(200).json(allCategories);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

// get all casestudies under specifiq category
const getSpecificCategoryCase = async (req, res) => {
  try {
    const categroy = await CaseStudiesCategories.findOne({
      slug: req.params.slug,
    });
    const findCaseStudies = await CaseStudy.find({ categories: categroy.id })
    res.status(200).json(findCaseStudies);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

// create category
const createCaseStudyCategory = async (req, res) => {
  try {
    const { title, slug } = req.body;
    const newCategory = await new CaseStudiesCategories({ title, slug }).save();
    res.status(201).json(newCategory);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

// update category
const updateCaseStudyCategory = async (req, res) => {
  try {
    let updateCategory = await CaseStudiesCategories.findOne({
      _id: req.params.id,
    });
    let isModifed = false;
    if (req.body.title && updateCategory.title !== req.body.title) {
      updateCategory.title = req.body.title;
      isModifed = true;
    }
    if (isModifed) {
      await updateCategory.save();
    }
    res.status(200).json(updateCategory);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

// delete category
const deleteCaseStudyCategory = async (req, res) => {
  try {
    const deleteCategory = await CaseStudiesCategories.findByIdAndDelete(
      req.params.id
    );
    res.status(200).json(deleteCategory);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong!" });
  }
};

module.exports = {
  getAllCaseStudiesCategories,
  getSpecificCategoryCase,
  createCaseStudyCategory,
  updateCaseStudyCategory,
  deleteCaseStudyCategory,
};
