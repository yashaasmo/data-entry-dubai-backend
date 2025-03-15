const express = require('express');
const {deleteZipData, getAllZipRecords, generateFiles,downloadZip } = require('../controllers/project.controller');
const {register,login} = require('../controllers/admin.controller');
const userController = require('../controllers/user.controller');
const assignedProject = require('../controllers/assinged.controller');
const taskController = require('../controllers/task.controller');
const {authenticate,isAdmin} = require('../middleware/auth')

const router = express.Router();


router.post("/register",register);
router.post("/login",login);

router.use(authenticate,isAdmin)
router.post('/genrate-files', generateFiles);  
router.get('/get-all-zips', getAllZipRecords);

router.get('/downloadZip/:zipID', downloadZip); 
router.delete('/delete-zip/:zipID', deleteZipData);

router.post("/add-user",userController.register);
router.get('/get-all-users',userController.getallUser);
router.get('/getbyid-users/:id', userController.getbyIdUser); 
router.put('/update-users/:id', userController.updateUser);  
router.delete('/delete-users/:id', userController.deleteUser);

router.post('/assinged-users',assignedProject.assingedProjectUser)




// router.get('/getall-task',taskController.getAllPatients)
router.get('/getuser-task',taskController.getUserTasks)
router.get('/getbyid-task/:userId',taskController.getTasksByUser )

module.exports = router;
