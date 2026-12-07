const jwt = require('jsonwebtoken');
const User = require('../models/User');

const signToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const safeUser = (user) => ({ id: user._id, name: user.name, email: user.email, profileImage: user.profileImage || '' });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ success: false, message: 'Name, email and password are required' });
    if (password.length < 6) return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    const exists = await User.findOne({ email: email.toLowerCase() });
    if (exists) return res.status(409).json({ success: false, message: 'Email is already registered' });
    const user = await User.create({ name, email: email.toLowerCase(), password });
    res.status(201).json({ success: true, message: 'Registration successful', token: signToken(user._id), user: safeUser(user) });
  } catch (error) { next(error); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: 'Email and password are required' });
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user || !(await user.comparePassword(password))) return res.status(401).json({ success: false, message: 'Invalid email or password' });
    res.json({ success: true, message: 'Login successful', token: signToken(user._id), user: safeUser(user) });
  } catch (error) { next(error); }
};

exports.getProfile = async (req, res) => {
  res.json({ success: true, user: safeUser(req.user) });
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name } = req.body;
    if (!name || !name.trim()) return res.status(400).json({ success: false, message: 'Name is required' });
    req.user.name = name.trim();
    await req.user.save();
    res.json({ success: true, message: 'Profile updated', user: safeUser(req.user) });
  } catch (error) { next(error); }
};

exports.uploadProfileImage = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'Please select an image' });
    req.user.profileImage = `/uploads/${req.file.filename}`;
    await req.user.save();
    res.json({ success: true, message: 'Profile image uploaded', user: safeUser(req.user) });
  } catch (error) { next(error); }
};
