const express = require('express');
const passport = require('passport');
const router = express.Router();

const ctrlMain = require('../controllers/main');
/* GET home page. */
router.get('/', ctrlMain.login);
router.get('/login', ctrlMain.login);
router.post('/login', passport.authenticate('local', { successRedirect: '/dashboard', failureRedirect: '/login', failureFlash: true }));
/* GET dashboard page. */
router.get('/dashboard', ctrlMain.dashboard);
/* GET register page. */
router.get('/register', ctrlMain.register);
router.post('/register', ctrlMain.registerUser);
router.get('/logout', ctrlMain.logout);
module.exports = router;

