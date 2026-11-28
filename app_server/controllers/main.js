const axios = require('axios');
const passport = require('passport');
const User = require('../models/users');

/* Login details are read from the environment, not hard-coded in source. */
try { require('dotenv').config(); } catch (_) { /* dotenv not installed; rely on process.env */ }

const mockUser = {
  username: process.env.APP_USERNAME,
  password: process.env.APP_PASSWORD
};
if (!mockUser.username || !mockUser.password) {
  throw new Error('APP_USERNAME and APP_PASSWORD environment variables must be set for login.');
}

const getApiUrl = function(req) {
  return req.protocol + '://' + req.get('host') + '/api';
};

/* GET home page */
const index = function(req, res){
  res.render('login', { title: 'Login' });
};

/* POST login */
const login = function(req, res){
  if (req.body.username === mockUser.username && req.body.password === mockUser.password) {
    res.redirect('/dashboard');
  } else {
    res.render('login', { title: 'Login', error: 'Incorrect username or password' });
  }
};

/* GET dashboard page */
const dashboard = async function(req, res){
  /* get the builds from our own API */
  let builds = [];
  let error_msg = '';
  try {
    const response = await axios.get(getApiUrl(req) + '/builds');
    builds = response.data;
  } catch (err) {
    if (err.response) {
      error_msg = 'Could not load builds from the API (error ' + err.response.status + ')';
    } else {
      error_msg = 'Could not reach the API';
    }
  }
  res.render('dashboard', { title: 'Browse Builds', builds, error_msg });
};

/* GET register page */
const register = function(req, res){
  res.render('register', { title: 'Register' });
};

/* POST register */
const registerUser = async function(req, res){
  try {
    const username = req.body.username;
    const password = req.body.password;
    if (!username) {
      req.flash('error', 'Username is required');
      res.redirect('/register');
      return;
    }
    if (!password || password.length < 8) {
      req.flash('error', 'Password must be at least 8 characters');
      res.redirect('/register');
      return;
    }
    await User.register(new User({ username: username }), password);
    passport.authenticate('local')(req, res, function() {
      res.redirect('/dashboard');
    });
  } catch (error) {
    req.flash('error', error.message);
    res.redirect('/register');
  }
};

module.exports = {
  index,
  login,
  dashboard,
  register,
  registerUser
};
