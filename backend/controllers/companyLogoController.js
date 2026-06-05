const CompanyLogo = require("../models/CompanyLogo");

exports.createCompanyLogo = async (req, res) => {
  try {
    const { name, category, order, active } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Company name is required",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Company logo is required",
      });
    }

    const company = await CompanyLogo.create({
      name,
      category,
      order: Number(order) || 0,
      active: active === "false" ? false : true,
      logo: `/uploads/${req.file.filename}`,
    });

    res.status(201).json({
      success: true,
      message: "Company logo added successfully",
      data: company,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.getCompanyLogos = async (req, res) => {
  try {
    const logos = await CompanyLogo.find({ active: true }).sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: logos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.getAllCompanyLogos = async (req, res) => {
  try {
    const logos = await CompanyLogo.find().sort({
      order: 1,
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: logos,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.updateCompanyLogo = async (req, res) => {
  try {
    const { name, category, order, active } = req.body;

    const company = await CompanyLogo.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company logo not found",
      });
    }

    company.name = name || company.name;
    company.category = category || "";
    company.order = Number(order) || 0;
    company.active = active === "false" ? false : true;

    if (req.file) {
      company.logo = `/uploads/${req.file.filename}`;
    }

    await company.save();

    res.status(200).json({
      success: true,
      message: "Company logo updated successfully",
      data: company,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};

exports.deleteCompanyLogo = async (req, res) => {
  try {
    const company = await CompanyLogo.findById(req.params.id);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company logo not found",
      });
    }

    await CompanyLogo.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Company logo deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error",
      error: error.message,
    });
  }
};