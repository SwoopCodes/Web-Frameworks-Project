const axios = require('axios');
const passport = require('passport');
const User = require('../models/users');

var apiOptions = {
  server: 'http://localhost:3000'
};
if (process.env.NODE_ENV === 'production') {
  apiOptions.server = 'https://web-frameworks-project-rjhq.onrender.com';
}

/* GET login page */
const login = function(req, res){
  res.render('login', { title: 'Login' });
};

/* GET dashboard page */
const dashboard = async function(req, res){
  /* get the builds from our own API */
  let builds = [];
  let error_msg = '';
  try {
    const response = await axios.get(apiOptions.server + '/api/builds');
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

/* GET logout */
const logout = function(req, res, next){
  req.logout(function(err) {
    if (err) { return next(err); }
    res.redirect('/login');
  });
};

module.exports = {
  login,
  dashboard,
  register,
  registerUser,
  logout
};
