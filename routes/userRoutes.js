const express = require('express');
const userController = require('../controllers/user.controller');
const { getAllZipRecords,downloadZip } = require('../controllers/project.controller');
const taskController = require('../controllers/task.controller');
const {authenticate, isUser} = require('../middleware/auth')
const NewPatient = require('../models/newPatient.model');

const router = express.Router();


router.post("/register",userController.register);
router.post("/login",userController.login);

router.use(authenticate, isUser);

router.get('/get-profile', userController.getOwnProfile);
router.get('/get-all-zips', getAllZipRecords); 
router.get('/downloadZip/:zipID', downloadZip);  

router.post('/do-task',taskController.addPatientDetails)
router.get('/getown-task',taskController.getOwnPateintDetails)
router.put('/deactivate', userController.deactivateCurrentUser);
router.put('/update-task/:id', taskController.updatePatientDetails);

router.get('/checkGeneratedFileName',  taskController.checkGeneratedFileNameExists); // `protect` middleware जोड़ें यदि आवश्यक हो
// router.get('/check-patient-id', async (req, res) => {
//   try {
//     const { patientID } = req.query; // Query parameter से patientID प्राप्त करें
//     if (!patientID) {
//       return res.status(400).json({ success: false, message: "patientID आवश्यक है।" });
//     }

//     // NewPatient कलेक्शन में patientID या Main_ID के रूप में चेक करें
//     const exists = await NewPatient.exists({
//       $or: [{ Patient_ID: patientID }, { Main_ID: patientID }]
//     });

//     res.status(200).json({ success: true, exists: !!exists }); // !!exists boolean में बदल देगा
//   } catch (error) {
//     console.error("check-patient-id में त्रुटि:", error);
//     res.status(500).json({ success: false, message: "इंटरनल सर्वर एरर", error: error.message });
//   }
// });

module.exports = router;
