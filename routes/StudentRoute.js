const express = require('express');
const router = express.Router();
const studentController = require('../controllers/StudentController');

router.post('/register', studentController.registerStudent);
router.post('/login', studentController.loginStudent);
router.get('/students', studentController.getAllStudents);
router.get('/student/:id', studentController.getStudentById);
router.put('/student/:id', studentController.updateStudent);
router.delete('/student/:id', studentController.deleteStudent);

module.exports = router;
 