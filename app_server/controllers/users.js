const passport = require('passport');
const User = require('../models/users');

const registerUser = async function(req, res){
  try {
    const username = req.body.username;
    const password = req.body.password;
    if (!username || !password) {
      res.status(400).json({ message: 'Username and password are required' });
      return;
    }
    if (password.length < 8) {
      res.status(400).json({ message: 'Password must be at least 8 characters' });
      return;
    }
    await User.register(new User({ username: username }), password);
    res.status(201).json({ message: 'User created', username: username });
  } catch (error) {
    if (error.name === 'UserExistsError') {
      res.status(409).json({ message: 'That username is already taken' });
    } else {
      res.status(500).json({ message: 'Could not create user' });
    }
  }
};

const loginUser = function(req, res, next){
  passport.authenticate('local', function(err, user, info) {
    if (err) { return res.status(500).json({ message: 'Could not log in' }); }
    if (!user) { return res.status(401).json({ message: 'Wrong username or password' }); }
    req.logIn(user, function(err) {
      if (err) { return res.status(500).json({ message: 'Could not log in' }); }
      res.status(200).json({ message: 'Logged in', username: user.username });
    });
  })(req, res, next);
};

module.exports = {
  registerUser,
  loginUser,
};
