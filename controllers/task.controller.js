const Patient = require("../models/project.model");
const NewPatient = require("../models/newPatient.model");
const User = require("../models/user.model");
const mongoose = require("mongoose");

const cleanAndParseNumber = (value) => {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value === 'number') return value;
  if (typeof value === 'string') {
    const cleaned = value.replace(/[$,\s]/g, '');
    if (cleaned === '') return null;
    const num = parseFloat(cleaned);
    return isNaN(num) ? null : num;
  }
  return null;
};


// exports.addPatientDetails = async (req, res) => {
//   console.log("\n--- Add Patient Details API ---");

//   try {
//     console.log("Received request body:", req.body);
//     const { oldPatientData } = req.body;

//     if (!oldPatientData) {
//       return res.status(400).json({
//         success: false,
//         message: "Original patient data is required"
//       });
//     }

//     const originalPatientID = oldPatientData?.patientID;
//     if (!originalPatientID) {
//       return res.status(400).json({
//         success: false,
//         message: "Original Patient ID is required in oldPatientData"
//       });
//     }

//     const User_ID = req.user.id;
//     const user = await User.findById(User_ID).select('_id status role');
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }
//     if (user.status !== 'Active') {
//       return res.status(403).json({ success: false, message: "User is not active" });
//     }

//     const newSystemId = `PAT-${Date.now()}`;

//     const excludedFields = ["_id", "__v", "createdAt", "updatedAt", "Patient_ID"];
//     const {
//       errors,
//       totalErrorCount,
//       mismatchCount,
//       whitespaceCount,
//       blankCount
//     } = analyzeData(oldPatientData, req.body, excludedFields);

//     const newPatientTask = new NewPatient({
//       Main_ID: originalPatientID,
//       User_ID,
//       Patient_ID: newSystemId,

//       Visit_ID: req.body.visitid || '',
//       Patient_Name: req.body.patientname || '',
//       DOB: req.body.dob || '',
//       Age: req.body.age || '',
//       Sex: req.body.sex || '',
//       Contact_Number: req.body.contactnumber || '',
//       Marital_Status: req.body.maritalstatus || '',
//       Occupation: req.body.occupation || '',
//       Nationality: req.body.nationality || '',
//       Language: req.body.language || '',
//       Address: req.body.address || '',
//       Emergency_Contact_Name: req.body.emergencycontactname || '',
//       Patient_Category: req.body.patientcategory || '',
//       Treatment: req.body.treatment || '',
//       Imaging_Tests: req.body.imagingtests || '',
//       Allergies: req.body.allergies || '',
//       Medicine_ID: req.body.medicineid || '',
//       Insurance_Policy_Number: req.body.insurancepolicynumber || '',
//       Payment_Procedure: req.body.paymentprocedure || '',
//       Payment_Transaction_ID: req.body.paymenttransactionid || '',
//       Service_Package_No: req.body.servicepackageno || '',
//       Specialist_Instructions: req.body.specialistinstructions || '',
//       Doctor_Name: req.body.doctorname || '',
//       Consent: req.body.consent || '',

//       Hospital_Bill: cleanAndParseNumber(req.body.hospitalbill),
//       Patient_Medicine_Bill: cleanAndParseNumber(req.body.patientmedicinebill),
//       Total_Insurance_Payout: cleanAndParseNumber(req.body.totalinsurancepayout),
//       Total_Insurance_Payout_Words: req.body.totalinsurancepayoutwords || '',

//       Original_Patient_Data: oldPatientData,
//       Analysis_Results: {
//         errors,
//         errorCount: totalErrorCount,
//         mismatchCount,
//         whitespaceCount,
//         blankCount,
//         completed: true
//       }
//     });

//     const savedTask = await newPatientTask.save();

//     await User.findByIdAndUpdate(User_ID, {
//       $push: {
//         updateHistory: {
//           updatedFields: {
//             action: 'created_patient_record',
//             patientId: savedTask.Patient_ID,
//             originalPatientId: originalPatientID
//           },
//           updatedBy: User_ID
//         }
//       }
//     });

//     res.status(201).json({
//       success: true,
//       message: "Patient task created successfully",
//       data: {
//         taskId: savedTask.Patient_ID,
//         originalPatientId: originalPatientID,
//         createdAt: savedTask.createdAt,
//         newData: savedTask.toObject(),
//         oldData: oldPatientData,
//         analysis: savedTask.Analysis_Results
//       }
//     });

//   } catch (error) {
//     console.error("Error in addPatientDetails:", error);
//     res.status(500).json({
//       success: false,
//       message: "Internal Server Error",
//       error: error.message
//     });
//   }
// };


// Assume User, NewPatient models and analyzeData function are already imported/defined.

// exports.addPatientDetails = async (req, res) => {
//   console.log("\n--- Add Patient Details API ---");

//   try {
//     console.log("Received request body:", req.body);
//     const { oldPatientData } = req.body;

//     if (!oldPatientData) {
//       return res.status(400).json({ success: false, message: "Original patient data is required" });
//     }

//     const originalPatientID = oldPatientData?.patientID;
//     if (!originalPatientID) {
//       return res.status(400).json({ success: false, message: "Original Patient ID is required in oldPatientData" });
//     }

//     const User_ID = req.user.id;
//     const user = await User.findById(User_ID).select('_id status role');
//     if (!user) {
//       return res.status(404).json({ success: false, message: "User not found" });
//     }
//     if (user.status !== 'Active') {
//       return res.status(403).json({ success: false, message: "User is not active" });
//     }

//     // ======================== FIX IS HERE: Patient ID is now OPTIONAL ========================
//     let patientIdToSave; // Yeh variable final ID ko store karega.

//     // Step 1: Check karein ki user ne form mein ID daali hai ya nahi.
//     // .trim() se extra spaces hat jaayenge.
//     if (req.body.patientid && req.body.patientid.trim() !== '') {
//       // AGAR USER NE ID DAALI HAI: Uss ID ko use karo.
//       patientIdToSave = req.body.patientid;
//       console.log(`Using Patient ID provided by user: ${patientIdToSave}`);
//     } else {
//       // AGAR USER NE ID KHAALI CHHODI HAI: Ek nayi ID generate karo.
//       patientIdToSave = `PAT-${Date.now()}`;
//       console.log(`Patient ID field was empty, generated a new ID: ${patientIdToSave}`);
//     }
//     // ===================== END OF FIX ======================

//     // Analysis logic waisa hi rahega.
//     const newDataForAnalysis = {};
//     for (const key in oldPatientData) {
//       const newKey = key.toLowerCase();
//       if (req.body.hasOwnProperty(newKey)) {
//         newDataForAnalysis[key] = req.body[newKey];
//       } else {
//         newDataForAnalysis[key] = oldPatientData[key] === null ? null : "";
//       }
//     }
//     const excludedFields = ["_id", "__v", "createdAt", "updatedAt", "Patient_ID"];
//     const { errors, totalErrorCount, mismatchCount, whitespaceCount, blankCount } = analyzeData(oldPatientData, newDataForAnalysis, excludedFields);

//     const newPatientTask = new NewPatient({
//       Main_ID: originalPatientID,
//       User_ID,
//       // Hamesha `patientIdToSave` variable ka istemal hoga, jismein ya to user ki ID hogi ya generated ID.
//       Patient_ID: patientIdToSave,

//       Visit_ID: req.body.visitid || '',
//       Patient_Name: req.body.patientname || '',
//       DOB: req.body.dob || '',
//       Age: req.body.age || '',
//       Sex: req.body.sex || '',
//       Contact_Number: req.body.contactnumber || '',
//       Marital_Status: req.body.maritalstatus || '',
//       Occupation: req.body.occupation || '',
//       Nationality: req.body.nationality || '',
//       Language: req.body.language || '',
//       Address: req.body.address || '',
//       Emergency_Contact_Name: req.body.emergencycontactname || '',
//       Patient_Category: req.body.patientcategory || '',
//       Treatment: req.body.treatment || '',
//       Imaging_Tests: req.body.imagingtests || '',
//       Allergies: req.body.allergies || '',
//       Medicine_ID: req.body.medicineid || '',
//       Insurance_Policy_Number: req.body.insurancepolicynumber || '',
//       Payment_Procedure: req.body.paymentprocedure || '',
//       Payment_Transaction_ID: req.body.paymenttransactionid || '',
//       Service_Package_No: req.body.servicepackageno || '',
//       Specialist_Instructions: req.body.specialistinstructions || '',
//       Doctor_Name: req.body.doctorname || '',
//       Consent: req.body.consent || '',

//       Hospital_Bill: cleanAndParseNumber(req.body.hospitalbill),
//       Patient_Medicine_Bill: cleanAndParseNumber(req.body.patientmedicinebill),
//       Total_Insurance_Payout: cleanAndParseNumber(req.body.totalinsurancepayout),
//       Total_Insurance_Payout_Words: req.body.totalinsurancepayoutwords || '',

//       Original_Patient_Data: oldPatientData,
//       Analysis_Results: { errors, errorCount: totalErrorCount, mismatchCount, whitespaceCount, blankCount, completed: true }
//     });

//     const savedTask = await newPatientTask.save();

//     await User.findByIdAndUpdate(User_ID, {
//       $push: {
//         updateHistory: {
//           updatedFields: { action: 'created_patient_record', patientId: savedTask.Patient_ID, originalPatientId: originalPatientID },
//           updatedBy: User_ID
//         }
//       }
//     });

//     res.status(201).json({
//       success: true,
//       message: "Patient task created successfully",
//       data: {
//         taskId: savedTask.Patient_ID,
//         originalPatientId: originalPatientID,
//         createdAt: savedTask.createdAt,
//         newData: savedTask.toObject(),
//         oldData: oldPatientData,
//         analysis: savedTask.Analysis_Results
//       }
//     });

//   } catch (error) {
//     console.error("Error in addPatientDetails:", error);
//     res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
//   }
// };













exports.addPatientDetails = async (req, res) => {
  console.log("\n--- Add Patient Details API ---");

  try {
    console.log("Received request body:", req.body);
    const { oldPatientData } = req.body;

    if (!oldPatientData) {
      return res.status(400).json({ success: false, message: "Original patient data is required" });
    }

    const originalPatientID = oldPatientData?.patientID;
    if (!originalPatientID) {
      return res.status(400).json({ success: false, message: "Original Patient ID is required in oldPatientData" });
    }

    const User_ID = req.user.id;
    const user = await User.findById(User_ID).select('_id status role');
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    if (user.status !== 'Active') {
      return res.status(403).json({ success: false, message: "User is not active" });
    }

    // ================== Patient_ID logic as per your requirement ===================
    let patientIdToSave;

    if (req.body.hasOwnProperty('patientid')) {
      // Jo bhi user ne bheja hai (empty bhi ho to chalega), wahi save hoga
      patientIdToSave = req.body.patientid;
      console.log(`Patient ID provided by user: "${patientIdToSave}"`);
    } else {
      // Agar field hi nahi bheji, toh auto generate karo
      patientIdToSave = `PAT-${Date.now()}`;
      console.log(`Patient ID not provided — generated new ID: ${patientIdToSave}`);
    }
    // ==============================================================================

    // Prepare data for analysis
    const newDataForAnalysis = {};
    for (const key in oldPatientData) {
      const newKey = key.toLowerCase();
      if (req.body.hasOwnProperty(newKey)) {
        newDataForAnalysis[key] = req.body[newKey];
      } else {
        newDataForAnalysis[key] = oldPatientData[key] === null ? null : "";
      }
    }

    const excludedFields = ["_id", "__v", "createdAt", "updatedAt", "Patient_ID"];
    const { errors, totalErrorCount, mismatchCount, whitespaceCount, blankCount } = analyzeData(
      oldPatientData,
      newDataForAnalysis,
      excludedFields
    );

    const newPatientTask = new NewPatient({
      Main_ID: originalPatientID,
      User_ID,
      Patient_ID: patientIdToSave,

      Visit_ID: req.body.visitid || '',
      Patient_Name: req.body.patientname || '',
      DOB: req.body.dob || '',
      Age: req.body.age || '',
      Sex: req.body.sex || '',
      Contact_Number: req.body.contactnumber || '',
      Marital_Status: req.body.maritalstatus || '',
      Occupation: req.body.occupation || '',
      Nationality: req.body.nationality || '',
      Language: req.body.language || '',
      Address: req.body.address || '',
      Emergency_Contact_Name: req.body.emergencycontactname || '',
      Patient_Category: req.body.patientcategory || '',
      Treatment: req.body.treatment || '',
      Imaging_Tests: req.body.imagingtests || '',
      Allergies: req.body.allergies || '',
      Medicine_ID: req.body.medicineid || '',
      Insurance_Policy_Number: req.body.insurancepolicynumber || '',
      Payment_Procedure: req.body.paymentprocedure || '',
      Payment_Transaction_ID: req.body.paymenttransactionid || '',
      Service_Package_No: req.body.servicepackageno || '',
      Specialist_Instructions: req.body.specialistinstructions || '',
      Doctor_Name: req.body.doctorname || '',
      Consent: req.body.consent || '',

      Hospital_Bill: cleanAndParseNumber(req.body.hospitalbill),
      Patient_Medicine_Bill: cleanAndParseNumber(req.body.patientmedicinebill),
      Total_Insurance_Payout: cleanAndParseNumber(req.body.totalinsurancepayout),
      Total_Insurance_Payout_Words: req.body.totalinsurancepayoutwords || '',

      Original_Patient_Data: oldPatientData,
      Analysis_Results: {
        errors,
        errorCount: totalErrorCount,
        mismatchCount,
        whitespaceCount,
        blankCount,
        completed: true
      }
    });

    const savedTask = await newPatientTask.save();

    await User.findByIdAndUpdate(User_ID, {
      $push: {
        updateHistory: {
          updatedFields: {
            action: 'created_patient_record',
            patientId: savedTask.Patient_ID,
            originalPatientId: originalPatientID
          },
          updatedBy: User_ID
        }
      }
    });

    res.status(201).json({
      success: true,
      message: "Patient task created successfully",
      data: {
        taskId: savedTask.Patient_ID,
        originalPatientId: originalPatientID,
        createdAt: savedTask.createdAt,
        newData: savedTask.toObject(),
        oldData: oldPatientData,
        analysis: savedTask.Analysis_Results
      }
    });

  } catch (error) {
    console.error("Error in addPatientDetails:", error);
    res.status(500).json({ success: false, message: "Internal Server Error", error: error.message });
  }
};

const GeneratedFileNames = require('../models/GeneratedFileNames'); // यह पहले से ही आपके context में है
exports.checkGeneratedFileNameExists = async (req, res) => {
  try {
    const { fileName } = req.query; // क्वेरी पैरामीटर से फ़ाइल का नाम प्राप्त करें
    if (!fileName) {
      return res.status(400).json({ success: false, message: "File name is required." });
    }

    // GeneratedFileNames कलेक्शन में फ़ाइल नाम की जाँच करें
    const exists = await GeneratedFileNames.exists({ fileName: fileName });

    res.status(200).json({ success: true, exists: !!exists }); // !!exists boolean में बदल देगा
  } catch (error) {
    console.error("Error checking file name existence:", error);
    res.status(500).json({ success: false, message: "Internal Server Error." });
  }
};

// // exports.checkGeneratedFileNameExists = async (req, res) => {
// //   try {
// //     const { fileName } = req.query; // क्वेरी पैरामीटर से फ़ाइल का नाम प्राप्त करें

// //     // ✅ DEBUG LOG: बैकएंड को मिला सटीक फ़ाइल नाम देखें
// //     console.log("Backend: Received fileName for existence check:", fileName);

// //     if (!fileName) {
// //       return res.status(400).json({ success: false, message: "File name is required." });
// //     }

// //     const exists = await GeneratedFileNames.exists({ fileName: fileName });

// //     // ✅ DEBUG LOG: डेटाबेस में अस्तित्व का परिणाम देखें
// //     console.log(`Backend: File name "${fileName}" exists in DB:`, !!exists);

// //     res.status(200).json({ success: true, exists: !!exists });
// //   } catch (error) {
// //     console.error("Error checking file name existence:", error);
// //     res.status(500).json({ success: false, message: "Internal Server Error." });
// //   }

// };
















exports.getOwnPateintDetails = async (req, res) => {
  try {
    const userId = req.user.id;
    // Pagination parameters
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    if (!userId) {
      return res.status(401).json({ message: "Authentication error, user not found." });
    }

    // Sirf limit aur skip ka use karein lazy loading ke liye
    const owndetails = await NewPatient.find({ User_ID: userId })
      .sort({ createdAt: -1 }) // Naya data upar dikhane ke liye
      .skip(skip)
      .limit(limit);

    const totalCount = await NewPatient.countDocuments({ User_ID: userId });
        const totalPages = Math.ceil(totalCount / limit); // ✅ ADD THIS


    res.status(200).json({ 
      message: "Patient details fetched successfully", 
      owndetails,
       totalCount,     // optional but useful
      totalPages, 
      currentPage: page,
      hasMore: skip + owndetails.length < totalCount // Check karein ki aur data hai ya nahi
    });

  } catch (error) {
    console.error("Error fetching patient details:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


// exports.getOwnPateintDetails = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     // Check karein ki user ID mil bhi rahi hai ya nahi
//     if (!userId) {
//       return res.status(401).json({ message: "Authentication error, user not found." });
//     }

//     // Yahan 'User_ID' ka istemal karein, jo aapke database schema se match karta hai
//     const owndetails = await NewPatient.find({ User_ID: userId });

//     // Yeh check add karna achha hai
//     if (!owndetails || owndetails.length === 0) {
//       return res.status(404).json({ message: "No patient details found for this user.", owndetails: [] });
//     }

//     res.status(200).json({ message: "Patient details fetched successfully", owndetails });

//   } catch (error) {
//     console.error("Error fetching patient details:", error);
//     res.status(500).json({ message: "Internal Server Error", error: error.message });
//   }
// };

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
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;

    // 1. Filter condition for User
    // let matchQuery = {};
    // if (fullName) {
    //   matchQuery.fullName = { $regex: fullName, $options: "i" };
    // }

   let matchQuery = {};

if (fullName) {
  const search = fullName.trim();

  matchQuery.$or = [
    { fullName: { $regex: search, $options: "i" } },
    { email: { $regex: search, $options: "i" } },
    { phoneStr: { $regex: search, $options: "i" } } // 👈 use this
  ];
}

    // 2. Optimized Aggregation Pipeline
    // Ye pipeline database level par hi counting aur grouping kar degi
    const aggregateData = await User.aggregate([
       {
    $addFields: {
      phoneStr: { $toString: "$phone" } // 👈 number → string
    }
  },
      { $match: matchQuery }, // Filter users
      { $sort: { createdAt: -1 } }, // Latest users first
      { $facet: {
        metadata: [{ $count: "total" }],
        data: [
          { $skip: skip },
          { $limit: limit },
          {
            $lookup: {
              from: "newpatients", // Aapke collection ka naam (plural lowercase usually)
              localField: "_id",
              foreignField: "User_ID",
              as: "taskInfo"
            }
          },
          {
            $project: {
              userId: "$_id",
              fullName: 1,
              email: 1,
              phone: 1,
              startDate: "$startTime",
              endDate: "$endTime",
              // Hum poora data nahi mangwa rahe, sirf count!
              projectCount: { $size: "$taskInfo" } 
            }
          }
        ]
      }}
    ]);

    const totalUsers = aggregateData[0].metadata[0]?.total || 0;
    const usersData = aggregateData[0].data;

    res.status(200).json({
      message: "Patient tasks fetched successfully",
      totalUsers: totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
      data: usersData, 
    });

  } catch (error) {
    console.error("Error fetching patient tasks:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// exports.getUserTasks = async (req, res) => {
//   try {
//     let { page = 1, limit = 10, fullName } = req.query;

//     page = parseInt(page);
//     limit = parseInt(limit);
//     const skip = (page - 1) * limit;

//     // 1. Build filter for Users based on fullName
//     let userFilter = {};
//     if (fullName) {
//       userFilter.fullName = { $regex: fullName, $options: "i" };
//     }

//     // 2. Count total users matching the filter
//     const totalUsers = await User.countDocuments(userFilter);
//     const totalPages = Math.ceil(totalUsers / limit);

//     // 3. Fetch paginated users (applying skip and limit to Users)
//     const usersOnCurrentPage = await User.find(userFilter, "_id fullName  startTime endTime email phone")
//       .skip(skip)
//       .limit(limit)
//       .lean();

//     if (usersOnCurrentPage.length === 0) {
//       return res.status(200).json({
//         message: "No users found matching criteria",
//         totalUsers: 0,
//         totalPages: 1,
//         currentPage: page,
//         data: [],
//       });
//     }

//     const userIdsOnCurrentPage = usersOnCurrentPage.map((user) => user._id);

//     // 4. Fetch ALL tasks for these specific users (NO pagination on tasks here)
//     const allPatientTasksForUsers = await NewPatient.find(
//       { User_ID: { $in: userIdsOnCurrentPage } }
//     ).lean();

//     // 5. Create a map for user details for efficient lookup and to store their tasks
//     const userMap = usersOnCurrentPage.reduce((acc, user) => {
//       acc[user._id.toString()] = {
//         userId: user._id.toString(), // Ensure userId is a string for consistency
//         fullName: user.fullName,
//          startDate: user.startTime,   // <-- yaha fix
//     endDate: user.endTime,       // <-- yaha fix
//         email: user.email,
//         phone: user.phone,
//         tasks: [], // Initialize tasks array for each user
//       };
//       return acc;
//     }, {});

//     // 6. Collect all Main_IDs to fetch oldData in bulk (more efficient than individual fetches)
//     const mainIdsToFetch = allPatientTasksForUsers
//       .filter(p => p.Main_ID && mongoose.Types.ObjectId.isValid(p.Main_ID))
//       .map(p => p.Main_ID);

//     let oldDataMap = {};
//     if (mainIdsToFetch.length > 0) {
//       const oldPatients = await Patient.find({ _id: { $in: mainIdsToFetch } }).lean();
//       oldDataMap = oldPatients.reduce((acc, oldP) => {
//         acc[oldP._id.toString()] = oldP;
//         return acc;
//       }, {});
//     }

//     // 7. Group tasks under their respective users and append oldData
//     allPatientTasksForUsers.forEach(patientTask => {
//       const userIdStr = patientTask.User_ID?.toString();
//       if (userIdStr && userMap[userIdStr]) {
//         const taskWithOldData = {
//           newData: patientTask,
//           oldData: patientTask.Main_ID && mongoose.Types.ObjectId.isValid(patientTask.Main_ID)
//             ? oldDataMap[patientTask.Main_ID.toString()] || null
//             : null,
//         };
//         userMap[userIdStr].tasks.push(taskWithOldData);
//       }
//     });

//     const groupedTasksArray = Object.values(userMap); // This now contains users with ALL their tasks

//     // Optional: Sort tasks within each user group by createdAt descending
//     groupedTasksArray.forEach(userGroup => {
//       userGroup.tasks.sort((a, b) =>
//         new Date(b.newData?.createdAt || 0) - new Date(a.newData?.createdAt || 0)
//       );
//     });

//     // Optional: Sort user groups by the latest task createdAt descending (similar to your frontend logic)
//     groupedTasksArray.sort((a, b) => {
//       const latestA = new Date(a.tasks[0]?.newData?.createdAt || 0);
//       const latestB = new Date(b.tasks[0]?.newData?.createdAt || 0);
//       return latestB - latestA;
//     });

//     res.status(200).json({
//       message: "Patient tasks fetched successfully",
//       totalUsers: totalUsers, // Total count of users (for pagination info)
//       totalPages: totalPages,
//       currentPage: page,
//       data: groupedTasksArray, // Array of users, each with all their tasks
//     });

//   } catch (error) {
//     console.error("Error fetching patient tasks:", error);
//     res.status(500).json({
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };


// exports.getUserTasks = async (req, res) => {
//   try {
//     let { page = 1, limit = 10, fullName } = req.query;

//     page = parseInt(page);
//     limit = parseInt(limit);
//     const skip = (page - 1) * limit;

//     let filter = {};

//     // Filter by user fullName if provided
//     if (fullName) {
//       const usersFound = await User.find(
//         { fullName: { $regex: fullName, $options: "i" } },
//         "_id"
//       );

//       const userIds = usersFound.map((user) => user._id);

//       if (userIds.length === 0) {
//         return res.status(200).json({
//           message: "No tasks found",
//           totalTasks: 0,
//           totalPages: 1,
//           currentPage: page,
//           data: [],
//         });
//       }

//       filter.User_ID = { $in: userIds };
//     }

//     const totalTasks = await NewPatient.countDocuments(filter);
//     const totalPages = Math.ceil(totalTasks / limit);

//     const newData = await NewPatient.find(filter)
//       .skip(skip)
//       .limit(limit)
//       .lean();

//     const uniqueUserIds = [
//       ...new Set(newData.map((p) => p.User_ID && p.User_ID.toString()).filter(Boolean))
//     ];

//     if (uniqueUserIds.length === 0) {
//       return res.status(200).json({
//         message: "Patient tasks fetched successfully (no assigned users)",
//         totalTasks,
//         totalPages,
//         currentPage: page,
//         data: [],
//       });
//     }

//     // Fetch user details including email and phone
//     const users = await User.find(
//       { _id: { $in: uniqueUserIds } },
//       "_id fullName startDate endDate email phone"
//     );

//     const userMap = users.reduce((acc, user) => {
//       acc[user._id] = {
//         fullName: user.fullName,
//         startDate: user.startDate,
//         endDate: user.endDate,
//         email: user.email,
//         phone: user.phone,
//       };
//       return acc;
//     }, {});

//     // Append user info into each patient task
//     newData.forEach((p) => {
//       if (p.User_ID) {
//         const userInfo = userMap[p.User_ID] || {};
//         p.fullName = userInfo.fullName || "Unknown";
//         p.startDate = userInfo.startDate || "Unknown";
//         p.endDate = userInfo.endDate || "Unknown";
//         p.email = userInfo.email || "Unknown";
//         p.phone = userInfo.phone || "Unknown";
//       }
//     });

//     // Fetch oldData for each task if Main_ID is a valid ObjectId
//     const tasksArray = await Promise.all(
//       newData.map(async (patient) => {
//         let oldData = null;
//         if (
//           patient.Main_ID &&
//           mongoose.Types.ObjectId.isValid(patient.Main_ID)
//         ) {
//           oldData = await Patient.findById(patient.Main_ID);
//         }
//         return {
//           newData: patient,
//           oldData: oldData,
//         };
//       })
//     );

//     // Group tasks by user
//     const groupedTasks = tasksArray.reduce((acc, task) => {
//       if (!task.newData.User_ID) return acc;

//       const userId = task.newData.User_ID.toString();

//       if (!acc[userId]) {
//         acc[userId] = {
//           userId,
//           fullName: task.newData.fullName,
//           startDate: task.newData.startDate,
//           endDate: task.newData.endDate,
//           email: task.newData.email,
//           phone: task.newData.phone,
//           tasks: [],
//         };
//       }

//       acc[userId].tasks.push(task);
//       return acc;
//     }, {});

//     const groupedTasksArray = Object.values(groupedTasks);

//     res.status(200).json({
//       message: "Patient tasks fetched successfully",
//       totalTasks,
//       totalPages,
//       currentPage: page,
//       data: groupedTasksArray,
//     });

//   } catch (error) {
//     console.error("Error fetching patient tasks:", error);
//     res.status(500).json({
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };
// exports.getTasksByUser = async (req, res) => {
//   try {
//     const { userId } = req.params;

//     // Validate userId
//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({ message: "Invalid userId" });
//     }

//     // Fetch the user to get fullName
//     const user = await User.findById(userId, "fullName startDate endDate");
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // Get all new patient records for this user
//     const newData = await NewPatient.find({ userId }).lean();

//     // Append fullName to each newData record
//     newData.forEach((patient) => {
//       patient.fullName = user.fullName,
//       patient.startDate = user.startDate,
//       patient.endDate = user.endDate;
//     });

//     // For each NewPatient record, fetch the corresponding old data from Patient using main_id
//     const tasksArray = await Promise.all(
//       newData.map(async (patient) => {
//         let oldData = null;
//         if (mongoose.Types.ObjectId.isValid(patient.main_id)) {
//           oldData = await Patient.findById(patient.main_id);
//         }
//         return {
//           newData: patient,
//           oldData: oldData,
//         };
//       })
//     );

//     res.status(200).json({
//       message: "Tasks fetched successfully",
//       data: {
//         userId,
//         fullName: user.fullName,
//         startDate: user.startDate,
//         endDate: user.endDate,
//         tasks: tasksArray,
//       },
//     });
//   } catch (error) {
//     res.status(500).json({
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };


const analyzeData = (oldData, newData, excludedFields) => {
  const errors = {};
  let mismatchCount = 0;
  let whitespaceCount = 0;
  let blankCount = 0;

  const normalizeKey = (key) => key.toLowerCase();

  const normalizedExcluded = excludedFields.map(normalizeKey);

  const ignoreFieldsEvenIfBlank = [
    "user_id",
    "main_id",
    "visit_id",
    "txtfilename", // <<< NEW: इसे यहां जोड़ें
    "txtfileid"    // <<< NEW: इसे यहां जोड़ें
  ];

  const allKeysSet = new Set([
    ...Object.keys(oldData || {}).map(normalizeKey),
    ...Object.keys(newData || {}).map(normalizeKey),
  ]);

  allKeysSet.forEach((key) => {
    if (
      normalizedExcluded.includes(key) ||
      ignoreFieldsEvenIfBlank.includes(key)
    ) return;

    const oldKey = Object.keys(oldData || {}).find(k => normalizeKey(k) === key);
    const newKey = Object.keys(newData || {}).find(k => normalizeKey(k) === key);

    const oldValue = oldKey ? String(oldData[oldKey] || "") : "";
    const newValue = newKey ? String(newData[newKey] || "") : "";

    if (newValue === "") {
      errors[key] = "blank";
      blankCount++;
      return;
    }

    if (newValue.trim() !== newValue) {
      errors[key] = "whitespace";
      whitespaceCount++;
    }

    if (newValue.trim() !== oldValue && !errors[key]) {
      errors[key] = "mismatch";
      mismatchCount++;
    }
  });

  const totalErrorCount = mismatchCount + whitespaceCount + blankCount;

  return {
    errors,
    totalErrorCount,
    mismatchCount,
    whitespaceCount,
    blankCount
  };
};
// taskController.js
exports.getTasksByUser = async (req, res) => {
  try {
    const { userId } = req.params;
    let { page = 1, limit = 10 } = req.query; // Pagination params
    
    page = parseInt(page);
    limit = parseInt(limit);
    const skip = (page - 1) * limit;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    const user = await User.findById(userId, "fullName phone email projectName branchName startTime endTime remark startDate endDate");
    if (!user) return res.status(404).json({ message: "User not found" });

    // 1. Total tasks count (Check karne ke liye ki aur data hai ya nahi)
    const totalTasks = await NewPatient.countDocuments({ User_ID: userId });

    // 2. Sirf current page ke tasks fetch karein
    const newDataList = await NewPatient.find({ User_ID: userId })
     .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const excludedFields = ["Original_Patient_Data", "Analysis_Results"]; // Jo list mein nahi chahiye skip kar sakte hain agar performance aur badhani ho

    const tasksArray = await Promise.all(
      newDataList.map(async (newData) => {
        let oldData = await NewPatient.findOne({
          Patient_ID: newData.Main_ID,
          User_ID: { $exists: false }
        }).lean();

        // Aapka analysis logic yahan aayega...
        // ... (existing analyzeData logic)

        return {
          newData: { ...newData, fullName: user.fullName },
          oldData: oldData,
          // ... error counts
        };
      })
    );

    res.status(200).json({
      message: "Tasks fetched successfully",
      data: {
        user,
        tasks: tasksArray,
        hasMore: skip + newDataList.length < totalTasks, // Frontend ko batane ke liye ki aur data hai
        totalTasks
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};

// exports.getTasksByUser = async (req, res) => {
//   try {
//     const { userId } = req.params;

//     if (!mongoose.Types.ObjectId.isValid(userId)) {
//       return res.status(400).json({ message: "Invalid userId" });
//     }

//     // const user = await User.findById(userId, "fullName startDate endDate");
//     // const user = await User.findById(userId).lean();
//     const user = await User.findById(userId, "fullName phone email projectName branchName startTime endTime remark startDate endDate");

//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // 1. Fetch all the "task" documents created by this user.
//     // These are the documents that have a User_ID.
//     const newDataList = await NewPatient.find({ User_ID: userId }).lean();

//     if (newDataList.length === 0) {
//       // ... return no tasks found ...
//     }

//     const excludedFields = [ /* ... your excluded fields ... */];

//     // 2. For each "task" document, find its corresponding "source" document.
//     const tasksArray = await Promise.all(
//       newDataList.map(async (newData) => {
//         let oldData = null;

//         // The link is: newData.Main_ID should match the Patient_ID of an "old" record.
//         if (newData.Main_ID) {
//           console.log(`[LOG] Searching for source document where Patient_ID = ${newData.Main_ID}`);

//           // We search in the SAME `NewPatient` collection.
//           // We are looking for a document that has the matching Patient_ID
//           // AND does NOT have a User_ID (to distinguish it as a source document).
//           oldData = await NewPatient.findOne({
//             Patient_ID: newData.Main_ID,
//             User_ID: { $exists: false } // or User_ID: null, depending on your schema
//           }).lean();
//         }

//         const { errors, totalErrorCount, mismatchCount, whitespaceCount, blankCount } = analyzeData(oldData || {}, newData, excludedFields);

//         return {
//           newData: { ...newData, fullName: user.fullName, startDate: user.startDate, endDate: user.endDate },
//           oldData: oldData, // This will now be populated if a match is found
//           errors,
//           errorCount: totalErrorCount,
//           mismatchCount,
//           whitespaceCount,
//           blankCount
//         };
//       })
//     );

//     res.status(200).json({
//       message: "Tasks fetched successfully",
//       data: {
//         userId,
//         fullName: user.fullName,
//         startDate: user.startDate,
//         endDate: user.endDate,
//         user,
//         tasks: tasksArray,
//       },
//     });
//   } catch (error) {
//     console.error("Error in getTasksByUser:", error);
//     res.status(500).json({
//       message: "Internal Server Error",
//       error: error.message,
//     });
//   }
// };

// exports.updatePatientDetails = async (req, res) => {
//   try {
//     const { id } = req.params; // MongoDB _id
//     const updateData = req.body;

//     // Check if the patient exists
//     const patient = await NewPatient.findById(id);
//     if (!patient) {
//       return res.status(404).json({ message: "Patient not found" });
//     }

//     // Update the patient details
//     const updatedPatient = await NewPatient.findByIdAndUpdate(
//       id,
//       { $set: updateData },
//       { new: true } // Return the updated document
//     );

//     res.status(200).json({ message: "Patient details updated successfully", patient: updatedPatient });
//   } catch (error) {
//     console.error("Error:", error);
//     res.status(500).json({ message: "Internal Server Error", error: error.message });
//   }
// };





// This analyzeData function should be defined or imported where you use it.
// I'm including it here for completeness, assuming it's in the same file or accessible.



// ... (rest of your exports functions) ...

// Helper: Clean and normalize values
// const cleanAndNormalize = (value) => {
//   if (value === null || value === undefined) return "";
//   if (typeof value === "string") return value.trim();
//   return String(value).trim();
// };

// // Helper: Analyze Data
// const analyzeData = (originalData, newData, excludedFields = []) => {
//   const errors = {};
//   let mismatchCount = 0;
//   let blankCount = 0;
//   let whitespaceCount = 0;

//   for (let key in originalData) {
//     if (excludedFields.includes(key)) continue;

//     const original = cleanAndNormalize(originalData[key]);
//     const current = cleanAndNormalize(newData[key]);

//     if (current === "") {
//       errors[key.toLowerCase()] = "blank";
//       blankCount++;
//     } else if (current !== original) {
//       errors[key.toLowerCase()] = "mismatch";
//       mismatchCount++;
//     }
//   }

//   const totalErrorCount = mismatchCount + blankCount;

//   return {
//     errors,
//     totalErrorCount,
//     mismatchCount,
//     blankCount,
//     whitespaceCount, // Placeholder for future whitespace logic
//   };
// };

// ✅ Main Function
exports.updatePatientDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const incomingData = req.body;

    // Hybrid search by _id or Patient_ID
    let patient = await NewPatient.findById(id);
    if (!patient) {
      patient = await NewPatient.findOne({ Patient_ID: id });
    }

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    const oldPatientData = patient.Original_Patient_Data;
    if (!oldPatientData || Object.keys(oldPatientData).length === 0) {
      return res.status(400).json({ message: "Original patient data missing in record." });
    }

    // ✅ Rebuild the full comparison dataset (based on original keys)
    const newDataForAnalysis = {};
    for (const key in oldPatientData) {
      const matchedKey = Object.keys(incomingData).find(k =>
        k.toLowerCase().replace(/[_\s]/g, "") === key.toLowerCase()
      );
      if (matchedKey) {
        newDataForAnalysis[key] = incomingData[matchedKey];
      } else {
        newDataForAnalysis[key] = "";
      }
    }


    const excludedFields = ["_id", "__v", "createdAt", "updatedAt", "Patient_ID", "Main_ID", "User_ID" ];

    const {
      errors,
      totalErrorCount,
      mismatchCount,
      whitespaceCount,
      blankCount
    } = analyzeData(oldPatientData, newDataForAnalysis, excludedFields);

    // ✅ Update the DB with both new data and analysis results
    const updatedPatient = await NewPatient.findByIdAndUpdate(
      patient._id,
      {
        $set: {
          ...incomingData,
          Analysis_Results: {
            errors,
            errorCount: totalErrorCount,
            mismatchCount,
            whitespaceCount,
            blankCount,
            completed: true
          }
        }
      },
      { new: true }
    );

    res.status(200).json({
      message: "Patient updated with full analysis",
      patient: updatedPatient
    });

  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ message: "Internal Server Error", error: error.message });
  }
};


// exports.deleteDuplicateByMainId = async (req, res) => {
//   try {
//     const { mainId } = req.body;

//     if (!mainId) {
//       return res.status(400).json({ message: "Main_ID is required" });
//     }

//     // Step 1: saare records nikaal
//     const records = await NewPatient.find({ Main_ID: mainId }).sort({ _id: 1 });

//     if (records.length <= 1) {
//       return res.json({
//         message: "No duplicates found",
//         total: records.length
//       });
//     }

//     // Step 2: ek record rakhna (first)
//     const keepId = records[0]._id;

//     // Step 3: baaki delete
//     const deleteIds = records.slice(1).map(r => r._id);

//     const result = await NewPatient.deleteMany({
//       _id: { $in: deleteIds }
//     });

//     res.json({
//       success: true,
//       message: "Duplicates deleted successfully",
//       keptRecord: keepId,
//       deletedCount: result.deletedCount
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// exports.deleteDuplicateByMainId = async (req, res) => {
//   try {
//     const { mainId } = req.body;

//     if (!mainId) {
//       return res.status(400).json({ message: "Main_ID is required" });
//     }

//     const records = await NewPatient.find({ Main_ID: mainId });

//     if (records.length <= 1) {
//       return res.json({
//         message: "No duplicates found",
//         total: records.length
//       });
//     }

//     // 🔥 Step 1: count filled fields
//     const getScore = (doc) => {
//       let score = 0;
//       for (let key in doc._doc) {
//         if (
//           doc[key] !== null &&
//           doc[key] !== "" &&
//           doc[key] !== undefined
//         ) {
//           score++;
//         }
//       }
//       return score;
//     };

//     // 🔥 Step 2: max score (full data)
//     let maxScore = Math.max(...records.map(r => getScore(r)));

//     // 🔥 Step 3: sirf full data wale records
//     const fullRecords = records.filter(r => getScore(r) === maxScore);

//     // 🔥 Step 4: latest 1 record rakh
//     const keepRecord = fullRecords.sort((a, b) => b._id - a._id)[0];

//     const keepId = keepRecord._id;

//     // 🔥 Step 5: baaki sab delete
//     const deleteIds = records
//       .filter(r => r._id.toString() !== keepId.toString())
//       .map(r => r._id);

//     const result = await NewPatient.deleteMany({
//       _id: { $in: deleteIds }
//     });

//     res.json({
//       success: true,
//       message: "Only 1 FULL DATA record kept",
//       keptRecord: keepId,
//       deletedCount: result.deletedCount
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


// exports.deleteDuplicateByMainId = async (req, res) => {
//   try {
//     const { mainIds } = req.body;

//     if (!mainIds || !Array.isArray(mainIds)) {
//       return res.status(400).json({ message: "mainIds array is required" });
//     }

//     let totalDeleted = 0;
//     let results = [];

//     for (let mainId of mainIds) {

//       const records = await NewPatient.find({ Main_ID: mainId });

//       if (records.length <= 1) {
//         results.push({
//           mainId,
//           message: "No duplicates",
//           total: records.length
//         });
//         continue;
//       }

//       // 🔥 score logic
//       const getScore = (doc) => {
//         let score = 0;
//         for (let key in doc._doc) {
//           if (
//             doc[key] !== null &&
//             doc[key] !== "" &&
//             doc[key] !== undefined
//           ) {
//             score++;
//           }
//         }
//         return score;
//       };

//       const maxScore = Math.max(...records.map(r => getScore(r)));

//       const fullRecords = records.filter(r => getScore(r) === maxScore);

//       // latest record
//       const keepRecord = fullRecords.sort((a, b) => b._id - a._id)[0];

//       const keepId = keepRecord._id;

//       const deleteIds = records
//         .filter(r => r._id.toString() !== keepId.toString())
//         .map(r => r._id);

//       const result = await NewPatient.deleteMany({
//         _id: { $in: deleteIds }
//       });

//       totalDeleted += result.deletedCount;

//       results.push({
//         mainId,
//         keptRecord: keepId,
//         deleted: result.deletedCount
//       });
//     }

//     res.json({
//       success: true,
//       totalDeleted,
//       results
//     });

//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: "Server error" });
//   }
// };


exports.deleteDuplicateByMainId = async (req, res) => {
  try {
    const { mainIds } = req.body;

    if (!mainIds || !Array.isArray(mainIds)) {
      return res.status(400).json({ message: "mainIds array is required" });
    }

    let totalDeleted = 0;
    let results = [];

    for (let mainId of mainIds) {
      // पहले, उस Main_ID के सभी रिकॉर्ड्स को फ़ेच करें
      const allRecordsForMainId = await NewPatient.find({ Main_ID: mainId });

      if (allRecordsForMainId.length <= 1) {
        results.push({
          mainId,
          message: "No duplicates for this Main_ID",
          total: allRecordsForMainId.length
        });
        continue;
      }

      // अब, इन रिकॉर्ड्स को User_ID के आधार पर ग्रुप करें
      const recordsByUser = allRecordsForMainId.reduce((acc, doc) => {
        const userId = doc.User_ID ? doc.User_ID.toString() : 'NO_USER_ID'; // User_ID को स्ट्रिंग में बदलें या डिफ़ॉल्ट दें
        if (!acc[userId]) {
          acc[userId] = [];
        }
        acc[userId].push(doc);
        return acc;
      }, {});

      // स्कोर लॉजिक को यहां बाहर डिफाइन करें ताकि हर बार लूप में न हो
      const getScore = (doc) => {
        let score = 0;
        for (let key in doc._doc) {
          if (
            doc[key] !== null &&
            doc[key] !== "" &&
            doc[key] !== undefined
          ) {
            score++;
          }
        }
        return score;
      };

      let deletedCountForMainId = 0;
      let keptRecordsForMainId = []; // ट्रैक करने के लिए कौन से रिकॉर्ड रखे गए हैं

      // प्रत्येक User_ID ग्रुप के भीतर डुप्लीकेट की जाँच करें
      for (let userId in recordsByUser) {
        const userSpecificRecords = recordsByUser[userId];

        if (userSpecificRecords.length <= 1) {
          // इस Main_ID और User_ID कॉम्बिनेशन के लिए कोई डुप्लीकेट नहीं है
          if (userSpecificRecords.length === 1) {
            keptRecordsForMainId.push(userSpecificRecords[0]._id);
          }
          continue;
        }

        // 🔥 स्कोर लॉजिक लागू करें
        const maxScore = Math.max(...userSpecificRecords.map(r => getScore(r)));

        const fullRecords = userSpecificRecords.filter(r => getScore(r) === maxScore);

        // नवीनतम रिकॉर्ड चुनें (यदि कई का स्कोर समान है)
        // MongoDB _id में टाइमस्टैम्प एम्बेडेड होता है, इसका उपयोग सॉर्टिंग के लिए करें
        const keepRecord = fullRecords.sort((a, b) => b._id.getTimestamp().getTime() - a._id.getTimestamp().getTime())[0];

        const keepId = keepRecord._id;

        const deleteIds = userSpecificRecords
          .filter(r => r._id.toString() !== keepId.toString())
          .map(r => r._id);

        if (deleteIds.length > 0) {
          const result = await NewPatient.deleteMany({
            _id: { $in: deleteIds }
          });
          deletedCountForMainId += result.deletedCount;
          totalDeleted += result.deletedCount;
        }
        keptRecordsForMainId.push(keepId);
      }

      results.push({
        mainId,
        keptRecords: keptRecordsForMainId, // अब यह रखे गए IDs की एक सरणी होगी
        deleted: deletedCountForMainId
      });
    }

    res.json({
      success: true,
      totalDeleted,
      results
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


exports.getAllTasksForExport = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "Invalid userId" });
    }

    // ✅ User details
    const user = await User.findById(userId, "fullName phone email projectName branchName remark");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ FULL DATA (NO PAGINATION)
    const allTasks = await NewPatient.find({ User_ID: userId })
      .sort({ createdAt: -1, _id: -1 })
      .lean();

    // ✅ Map tasks (same structure as before)
    const tasksArray = await Promise.all(
      allTasks.map(async (newData) => {

        const oldData = await NewPatient.findOne({
          Patient_ID: newData.Main_ID,
          User_ID: { $exists: false }
        }).lean();

        return {
          newData: { ...newData, fullName: user.fullName },
          oldData: oldData || {}
        };
      })
    );

    res.status(200).json({
      message: "All tasks fetched successfully",
      data: {
        user,
        totalTasks: tasksArray.length,
        tasks: tasksArray
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Internal Server Error",
      error: error.message
    });
  }
};