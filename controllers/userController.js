const User = require('../models/user');
const bcrypt = require('bcryptjs');

// REGISTER
exports.registerUser = async (req, res) => {
  try {
    const fullName = req.body.fullName || req.body.name;
    const { email, phone, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'Email already exists!' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      fullName,
      email,
      phone,
      password: hashedPassword
    });

    await newUser.save();
    res.status(201).json({ message: 'Registration Successful!', user: newUser });

  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// LOGIN
exports.loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: 'Invalid Email!' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json({ message: 'Invalid Password!' });

    res.status(200).json({ message: 'Login Successful!', user });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};