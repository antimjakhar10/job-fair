const mongoose = require("mongoose");

const jobApplicationSchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },
    user: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
  default: null,
},

    name: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, default: "" },
    course: { type: String, default: "" },
    collegeName: { type: String, default: "" },
    experience: { type: String, default: "" },
    message: { type: String, default: "" },
    cvFile: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobApplication", jobApplicationSchema);