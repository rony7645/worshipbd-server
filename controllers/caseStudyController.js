const CaseStudy = require("../models/caseStudyModel");
const path = require("path");
const fs = require("fs");

const getAllCaseStudies = async (req, res) => {
  try {
    const caseStudies = await CaseStudy.find().populate("categories");
    res.status(200).json(caseStudies);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong !" });
  }
};

const getOneCaseStudy = async (req, res) => {
  try {
    const caseStudy = await CaseStudy.findOne({ slug: req.params.slug });
    res.status(200).json(caseStudy);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong !" });
  }
};

const createCaseStudy = async (req, res) => {
  try {
    const {
      title,
      slug: baseSlug,
      description,
      categories,
      featuredImg,
      status,
    } = req.body;

    // slug uniqe auto
    let slug = baseSlug;
    const existingSlugs = await CaseStudy.find({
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

    let newCaseStudy = await CaseStudy.create({
      title,
      slug,
      description,
      categories,
      featuredImg,
      status,
    });

    let fileName;
    if (req.file) {
      const uploadDir = path.join(__dirname, "..", "uploads/case-studies");
      fileName =
        Date.now() +
        "-" +
        req.file.originalname.toLowerCase().replace(/\s+/g, "-");
      const uploadPath = path.join(uploadDir, fileName);
      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
      fs.writeFileSync(uploadPath, req.file.buffer);
    }

    newCaseStudy.featuredImg = `${req.protocol}://${req.get(
      "host"
    )}/uploads/case-studies/${fileName}`;

    await newCaseStudy.save();
    res.status(201).json(newCaseStudy);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateCaseStudy = async (req, res) => {
  try {
  } catch (error) {
    res.status(500).json({ error: "Something went wrong !" });
  }
};

const deleteCaseStudy = async (req, res) => {
  try {
    const deletedCase = await CaseStudy.findById(req.params.id);

    if (req.file) {
      if (deleteCaseStudy.featuredImg) {
        const oldFile = path
          .join(__dirname, "..", "uploads/case-studies/")
          .deleteCaseStudy.featuredImg.split("uploads/case-stuies/")[1];
        fs.unlinkSync(oldFile);
      }
    }

    await deletedCase.deleteOne();
    res.status(200).json({ message: "Success" });
  } catch (error) {
    res.status(500).json({ error: "Something went wrong !" });
  }
};

module.exports = {
  getAllCaseStudies,
  getOneCaseStudy,
  createCaseStudy,
  updateCaseStudy,
  deleteCaseStudy,
};
