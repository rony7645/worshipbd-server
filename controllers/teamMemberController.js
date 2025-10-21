const path = require("path");
const TeamMember = require("../models/teamMemberModel");
const fs = require("fs");

// show all team member
const getAllTeamMember = async (req, res) => {
  const { email, phone, slug } = req.query;
  const filters = [];

  if (email) {
    filters.push({ email });
  }

  if (phone) {
    filters.push({ phone });
  }

  if (slug) {
    filters.push({ slug });
  }

  try {
    const dbTeamMembers = await TeamMember.find({ $or: filters });

    res.status(200).json(dbTeamMembers);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong !" });
  }
};

//create team member
const createTeamMember = async (req, res) => {
  const { title, email, phone, department, status } = req.body;

  const slugify = (text) => {
    return text
      .toString()
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^\w\-]+/g, "")
      .replace(/\-\-+/g, "-")
      .replace(/^-+/, "")
      .replace(/-+$/, "");
  };

  const baseSlug = slugify(title);
  let slug = baseSlug;

  try {
    // Find all slugs that start with baseSlug
    const existingSlugs = await TeamMember.find({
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

    const teamMemberData = {
      title,
      slug,
      email,
      phone,
      department,
      status,
    };

    let createdTeamMember;
    try {
      createdTeamMember = await TeamMember.create(teamMemberData);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }

    let fileName;
    if (req.file) {
      const uploadDir = path.join(__dirname, "..", "uploads");

      fileName =
        Date.now() +
        "-" +
        req.file.originalname.toLowerCase().replace(/\s+/g, "-");
      const uploadPath = path.join(uploadDir, fileName);
      fs.writeFileSync(uploadPath, req.file.buffer);
    }

    createdTeamMember.avatar = `${req.protocol}://${req.get(
      "host"
    )}/uploads/${fileName}`;

    await createdTeamMember.save();
    res.status(201).json(createdTeamMember);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//update team member
const updateTeamMember = async (req, res) => {
  const { title, email, phone, department, status } = req.body;
  try {
    const member = await TeamMember.findOne({ slug: req.params.slug });
    let isModifed = false;

    if (title && member.title !== title) {
      member.title = title;
      isModifed = true;
    }
    if (email && member.email !== email) {
      member.email = email;
      isModifed = true;
    }
    if (phone && member.phone !== phone) {
      member.phone = phone;
      isModifed = true;
    }
    if (department && member.department !== department) {
      member.department = department;
      isModifed = true;
    }
    if (status && member.status !== status) {
      member.status = status;
      isModifed = true;
    }

    if (req.file) {
      if (member.avatar) {
        const oldPath = path.join(
          __dirname,
          "..",
          "uploads",
          member.avatar.split("/uploads/")[1]
        );
        if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);

        const fileName =
          Date.now() +
          "-" +
          req.file.originalname.toLowerCase().replace(/\s+/g, "-");
        const uploadPath = path.join(__dirname, "..", "uploads", fileName);
        fs.writeFileSync(uploadPath, req.file.buffer);

        member.avatar = `${req.protocol}://${req.get(
          "host"
        )}/uploads/${fileName}`;
        
        isModifed = true;
      }
    }

    if (isModifed) {
      await member.save();
      res.status(200).json(member);
    }
    res.status(200).json({ message: "No changes found" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//delete team member
const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findOne({ slug: req.params.slug });
    if (member.avatar) {
      const fileName = member.avatar.split("/uploads/")[1];
      const uploadedPath = path.join(__dirname, "..", "uploads", fileName);
      if (fs.existsSync(uploadedPath)) fs.unlinkSync(uploadedPath);
    }

    await TeamMember.findOneAndDelete({ slug: req.params.slug });
    res.status(200).json({ message: "Delete Success" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllTeamMember,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
};
