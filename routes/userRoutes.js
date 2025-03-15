const express = require('express');
const userController = require('../controllers/user.controller');
const { getAllZipRecords,downloadZip } = require('../controllers/project.controller');
const taskController = require('../controllers/task.controller');
const {authenticate} = require('../middleware/auth')

const router = express.Router();


router.post("/register",userController.register);
router.post("/login",userController.login);

router.use(authenticate)

router.get('/get-profile', userController.getOwnProfile);
router.get('/get-all-zips', getAllZipRecords); 
router.get('/downloadZip/:zipID', downloadZip);  

router.post('/do-task',taskController.addPatientDetails)
router.get('/getown-task',taskController.getOwnPateintDetails)
module.exports = router;
