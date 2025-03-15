const Patient = require("../models/project.model");
const NewPatient = require("../models/newPatient.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");

exports.addPatientDetails = async (req, res) => {
  try {
    const { 
      main_id, patientID, visitID, patientName, dob, age, sex, contactNumber, maritalStatus, occupation,
      nationality, language, address, emergencyContactName, patientCategory, treatment,
      imagingTests, allergies, medicineID, insurancePolicyNumber, paymentProcedure,
      paymentTransactionID, servicePackageNo, specialistInstructions, doctorName
    } = req.body;

    const userId = req.user.id;

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Check if patientID already exists
    const existingPatient = await NewPatient.findOne({ patientID });
    if (existingPatient) {
      return res.status(400).json({ message: "Patient already exists with this ID" });
    }

    const newPatient = new NewPatient({
      main_id,
      userId,
      patientID,
      visitID,
      patientName,
      dob,
      age,
      sex,
      contactNumber,
      maritalStatus,
      occupation,
      nationality,
      language,
      address,
      emergencyContactName,
      patientCategory,
      treatment,
      imagingTests,
      allergies,
      medicineID,
      insurancePolicyNumber,
      paymentProcedure,
      paymentTransactionID,
      servicePackageNo,
      specialistInstructions,
      doctorName
    });

    await newPatient.save();
    res.status(201).json({ message: "Patient details added successfully", patient: newPatient });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ message: "Duplicate entry: Patient already exists with this ID" });
    }
    console.log('Error:', error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};



exports.getOwnPateintDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    const owndetails = await NewPatient.find({userId})
    res.status(200).json({ message: "Fetched Successfully...", owndetails});
  }
  catch (error) {
    console.log("error..", error)
    res.status(500).json({ message: "Internal Server Error", error: error.message });

  }
}

exports.getAllPatients = async (req, res) => {
  try {
    let { page, limit, fullName } = req.query;

    page = parseInt(page) || 1; // Default page 1
    limit = parseInt(limit) || 10; // Default limit 10
    const skip = (page - 1) * limit;

    // Build filter object for search
    let filter = {};
    if (fullName) {
      // Find users matching fullName and get their userIds
      const users = await User.find({ fullName: { $regex: fullName, $options: "i" } }, "_id");
      const userIds = users.map(user => user._id);
      filter.userId = { $in: userIds };
    }

    // Get new patient data with user details
    const newData = await NewPatient.find(filter)
      .skip(skip)
      .limit(limit)
      .lean();

    // Fetch fullName for each userId
    const userIds = [...new Set(newData.map(patient => patient.userId.toString()))];
    const users = await User.find({ _id: { $in: userIds } }, "_id fullName");
    const userMap = users.reduce((acc, user) => {
      acc[user._id] = user.fullName;
      return acc;
    }, {});

    // Append fullName to each patient record
    newData.forEach(patient => {
      patient.fullName = userMap[patient.userId] || "Unknown";
    });

    // Get old data using main_id matching with Patient schema
    const oldDataPromises = newData.map(async (patient) => {
      if (mongoose.Types.ObjectId.isValid(patient.main_id)) {
        return await Patient.findById(patient.main_id) || null;
      }
      return null;
    });

    const oldData = await Promise.all(oldDataPromises);

    // Get total count for pagination
    const totalPatients = await NewPatient.countDocuments(filter);
    const totalPages = Math.ceil(totalPatients / limit);

    res.status(200).json({
      message: "Patients fetched successfully",
      page,
      totalPages,
      totalPatients,
      newData,
      oldData
    });

  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

exports.getUserTasks = async (req, res) => {
  try {
    let { page = 1, limit = 10, fullName } = req.query;

    // Convert to integers with default values
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;

    // Initialize filter
    let filter = {};

    if (fullName) {
      // Find users matching the fullName search
      const usersFound = await User.find(
        { fullName: { $regex: fullName, $options: "i" } },
        "_id"
      );
      const userIds = usersFound.map((user) => user._id);

      // If no users match, return an empty dataset
      if (userIds.length === 0) {
        return res.status(200).json({
          message: "No tasks found",
          totalTasks: 0,
          totalPages: 1,
          currentPage: page,
          data: [],
        });
      }

      filter.userId = { $in: userIds };
    }

    // Fetch total count before pagination
    const totalTasks = await NewPatient.countDocuments(filter);
    const totalPages = Math.ceil(totalTasks / limit);

    // Fetch paginated results
    const newData = await NewPatient.find(filter)
      .skip(skip)
      .limit(limit)
      .lean();

    // Fetch full names from User collection
    const uniqueUserIds = [...new Set(newData.map((p) => p.userId.toString()))];
    const users = await User.find({ _id: { $in: uniqueUserIds } }, "_id fullName");

    const userMap = users.reduce((acc, user) => {
      acc[user._id] = user.fullName;
      return acc;
    }, {});

    newData.forEach((p) => {
      p.fullName = userMap[p.userId] || "Unknown";
    });

    // Fetch associated old data from Patient using main_id
    const tasksArray = await Promise.all(
      newData.map(async (patient) => {
        let oldData = null;
        if (mongoose.Types.ObjectId.isValid(patient.main_id)) {
          oldData = await Patient.findById(patient.main_id);
        }
        return {
          newData: patient,
          oldData: oldData,
        };
      })
    );

    // Group tasks by userId
    const groupedTasks = tasksArray.reduce((acc, task) => {
      const userId = task.newData.userId.toString();
      if (!acc[userId]) {
        acc[userId] = {
          userId,
          fullName: task.newData.fullName,
          tasks: [],
        };
      }
      acc[userId].tasks.push(task);
      return acc;
    }, {});

    // Convert grouped tasks to array
    const groupedTasksArray = Object.values(groupedTasks);

    res.status(200).json({
      message: "Patient tasks fetched successfully",
      totalTasks,
      totalPages,
      currentPage: page,
      data: groupedTasksArray,
    });
  } catch (error) {
    console.error("Error fetching patient tasks:", error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

exports.getUserTasks = async (req, res) => {
  try {
    let { page, limit, fullName } = req.query;

    // Convert to integers with default values
    page = parseInt(page) || 1;
    limit = parseInt(limit) || 10;
    const skip = (page - 1) * limit;

    // Initialize filter
    let filter = {};

    if (fullName) {
      // Find users matching the fullName search
      const usersFound = await User.find(
        { fullName: { $regex: fullName, $options: "i" } },
        "_id"
      );
      const userIds = usersFound.map((user) => user._id);

      // If no users match, return an empty dataset
      if (userIds.length === 0) {
        return res.status(200).json({
          message: "No tasks found",
          page,
          totalPages: 1,
          totalPatients: 0,
          data: [],
        });
      }

      filter.userId = { $in: userIds };
    }

    // Fetch paginated results
    const newData = await NewPatient.find(filter)
      .skip(skip)
      .limit(limit)
      .lean();

    // Fetch full names from User collection
    const uniqueUserIds = [...new Set(newData.map((p) => p.userId.toString()))];
    const users = await User.find({ _id: { $in: uniqueUserIds } }, "_id fullName");

    const userMap = users.reduce((acc, user) => {
      acc[user._id] = user.fullName;
      return acc;
    }, {});

    newData.forEach((p) => {
      p.fullName = userMap[p.userId] || "Unknown";
    });

    // Fetch associated old data from Patient using main_id
    const tasksArray = await Promise.all(
      newData.map(async (patient) => {
        let oldData = null;
        if (mongoose.Types.ObjectId.isValid(patient.main_id)) {
          oldData = await Patient.findById(patient.main_id);
        }
        return {
          newData: patient,
          oldData: oldData,
        };
      })
    );

    // Group tasks by userId
    const groupedTasks = tasksArray.reduce((acc, task) => {
      const userId = task.newData.userId.toString();
      if (!acc[userId]) {
        acc[userId] = {
          userId,
          fullName: task.newData.fullName,
          tasks: [],
        };
      }
      acc[userId].tasks.push(task);
      return acc;
    }, {});

    // Convert grouped tasks to array
    const groupedTasksArray = Object.values(groupedTasks);

    // Fix total count based on the filtered search
    const totalPatients = await NewPatient.countDocuments(filter);
    const totalPages = Math.ceil(totalPatients / limit);

    res.status(200).json({
      message: "Patient tasks fetched successfully",
      page,
      totalPages,
      totalPatients,
      data: groupedTasksArray,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


exports.getTasksByUser = async (req, res) => {
  try {
    const { userId } = req.params;

    // Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    // Fetch the user to get fullName
    const user = await User.findById(userId, "fullName");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get all new patient records for this user
    const newData = await NewPatient.find({ userId }).lean();

    // Append fullName to each newData record
    newData.forEach((patient) => {
      patient.fullName = user.fullName;
    });

    // For each NewPatient record, fetch the corresponding old data from Patient using main_id
    const tasksArray = await Promise.all(
      newData.map(async (patient) => {
        let oldData = null;
        if (mongoose.Types.ObjectId.isValid(patient.main_id)) {
          oldData = await Patient.findById(patient.main_id);
        }
        return {
          newData: patient,
          oldData: oldData,
        };
      })
    );

    res.status(200).json({
      message: "Tasks fetched successfully",
      data: {
        userId,
        fullName: user.fullName,
        tasks: tasksArray,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message,
    });
  }
};
