const mongoose = require("mongoose");

const courseEnquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    guardianName: { type: String, trim: true },
    dob: { type: String, trim: true },
    gender: { type: String, trim: true },

    mobile: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    aadharNumber: { type: String, trim: true },
    panNumber: { type: String, trim: true },

    address: { type: String, trim: true },
    city: { type: String, trim: true },
    state: { type: String, trim: true },
    pincode: { type: String, trim: true },

    courseName: { type: String, required: true, trim: true },
    modeOfTraining: { type: String, trim: true },
    preferredBatchTime: { type: String, trim: true },

    educationApplicable: [{ type: String }],
    educationDetails: [
      {
        qualification: String,
        boardUniversity: String,
        yearOfPassing: String,
        percentageCgpa: String,
      },
    ],

    currentlyWorking: { type: String, trim: true },
    companyName: { type: String, trim: true },
    designation: { type: String, trim: true },
    workExperience: { type: String, trim: true },

    passportPhoto: {
      type: String,
      default: "",
    },

    declarationAccepted: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model("CourseEnquiry", courseEnquirySchema);