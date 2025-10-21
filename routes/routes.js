const express = require("express");
const routes = express.Router();
const teamMemberRoute = require("./teamMemberRoute");
const blogRoute = require("./blogRoute");
const caseStudyRoute = require("./caseStudyRoute");

routes.use("/team-members", teamMemberRoute);
routes.use("/blogs", blogRoute);
routes.use("/case-studies", caseStudyRoute);

module.exports = routes;
