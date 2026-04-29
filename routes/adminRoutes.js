const express = require('express');
const {deleteZipData, getAllZipRecords, generateFiles,downloadZip } = require('../controllers/project.controller');
const {register,login} = require('../controllers/admin.controller');
const userController = require('../controllers/user.controller');
const assignedProject = require('../controllers/assinged.controller');
const taskController = require('../controllers/task.controller');
const {authenticate,isAdmin} = require('../middleware/auth')
const branchController = require('../controllers/branch.controller'); // ✅ Branch controller


const router = express.Router();


router.post("/register",register);
router.post("/login",login);
router.delete('/delete-duplicates', taskController.deleteDuplicateByMainId);
router.use(authenticate,isAdmin)
router.post('/genrate-files', generateFiles);  
router.get('/get-all-zips', getAllZipRecords);

router.get('/downloadZip/:zipID', downloadZip); 
router.delete('/delete-zip/:zipID', deleteZipData);

router.post("/add-user",userController.register);
router.get('/get-all-users',userController.getallUser);
router.get('/getbyid-users/:id', userController.getbyIdUser); 
router.delete('/delete-tasks', userController.deleteTasks);
router.put('/update-users/:id', userController.updateUser);  
router.delete('/delete-users/:id', userController.deleteUser);

router.post('/assinged-users',assignedProject.assingedProjectUser)




// router.get('/getall-task',taskController.getAllPatients)
router.get('/getuser-task',taskController.getUserTasks)
router.get('/getbyid-task/:userId',taskController.getTasksByUser)
router.put('/update-task/:id',taskController.updatePatientDetails)
router.get("/export-all-task/:userId",taskController.getAllTasksForExport);


router.post('/branch', branchController.createBranch);
router.get('/branch', branchController.getAllBranches);
router.get('/branch/:id', branchController.getBranchById);
router.put('/branch/:id', branchController.updateBranch);
router.delete('/branch/:id', branchController.deleteBranch);
router.get('/branch-wise-user-count', branchController.getBranchWiseUserCount);




module.exports = router;

