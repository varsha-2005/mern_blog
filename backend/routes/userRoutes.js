const express = require('express');
const { registerUser, loginUser, getUser,updateProfile } = require('../controller/userController');
const router = express.Router();
const auth = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/auth/me',auth,getUser);
router.put('/update',auth,updateProfile);

module.exports = router;