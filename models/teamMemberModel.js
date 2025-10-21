const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Name field is required"],
    trim: true,
  },
  slug: {
    type: String,
    required: [true, "Slug is required"],
    unique: true, 
    lowercase: true, 
  },
  email: {
    type: String,
    unique: true,
    required: [true, "Email is required"],
    lowercase: true,
    trim: true,
    match: [/.+@.+\..+/, "Please enter a valid email address"],
  },
  phone: {
    type: String,
    unique: true,
    required: [true, "Phone number is required"],
    match: [/^\d{10,15}$/, "Please enter a valid phone number"], 
  },
  department: {
    type: String,
    enum: ["developer", "designer"],
    required: [true, "Department is required"],
  },
  status: {
    type: String,
    enum: ["active", "inactive", "pending"],
    default: "active",
  },
  avatar: {
    type: String,
    default: "https://example.com/default-avatar.png"
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const TeamMember = mongoose.model("TeamMember", teamMemberSchema);

module.exports = TeamMember;
