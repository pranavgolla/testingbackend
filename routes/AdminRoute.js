const express = require('express');
const router = express.Router();
const adminAuth = require('../controllers/AdminController');

router.post('/register', adminAuth.registerAdmin);
router.post('/login', adminAuth.loginAdmin);
router.get('/', adminAuth.getAllAdmins);
router.get('/:id', adminAuth.getAdminById);
router.put('/:id', adminAuth.updateAdmin);
router.delete('/:id', adminAuth.deleteAdmin);

module.exports = router;
 