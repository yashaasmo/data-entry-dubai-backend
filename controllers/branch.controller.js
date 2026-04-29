const Branch = require('../models/branch.controller');
const User = require("../models/user.model");

// ➤ Create branch
exports.createBranch = async (req, res) => {
  try {
    const { name } = req.body;
    const branch = new Branch({ name });
    await branch.save();
    res.status(201).json({ success: true, message: 'Branch created', data: branch });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ➤ Get all branches
exports.getAllBranches = async (req, res) => {
  try {
    const branches = await Branch.find();
    res.status(200).json({ success: true, data: branches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ➤ Get single branch by ID
exports.getBranchById = async (req, res) => {
  try {
    const branch = await Branch.findById(req.params.id);
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    res.status(200).json({ success: true, data: branch });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ➤ Update branch by ID
exports.updateBranch = async (req, res) => {
  try {
    const { name } = req.body;
    const branch = await Branch.findByIdAndUpdate(
      req.params.id,
      { name },
      { new: true }
    );
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    res.status(200).json({ success: true, message: 'Branch updated', data: branch });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ➤ Delete branch by ID
exports.deleteBranch = async (req, res) => {
  try {
    const branch = await Branch.findByIdAndDelete(req.params.id);
    if (!branch) {
      return res.status(404).json({ success: false, message: 'Branch not found' });
    }
    res.status(200).json({ success: true, message: 'Branch deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};



exports.getBranchWiseUserCount = async (req, res) => {
  try {
    const result = await User.aggregate([
      {
        $group: {
          _id: {
            $cond: [
              { $or: [{ $eq: ["$branchName", null] }, { $eq: ["$branchName", ""] }] },
              "Unknown Branch",
              "$branchName"
            ]
          },
          totalUsers: { $sum: 1 }
        }
      },
      {
        $sort: { _id: 1 } // sort by branch name
      }
    ]);

    res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};