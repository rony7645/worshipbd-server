const express = require("express");
const {
  getAllTeamMember,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} = require("../controllers/teamMemberController");
const router = express.Router();
const multer = require("multer");



const upload = multer({ storage: multer.memoryStorage() });

router.get("/", getAllTeamMember);
router.post("/", upload.single("avatar"), createTeamMember);
router.patch("/:slug",upload.single("avatar"), updateTeamMember);
router.delete("/:slug", deleteTeamMember);

module.exports = router;
