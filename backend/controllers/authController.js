const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../config/db');

const generateToken = (user) =>
  jwt.sign({ id: user.id, email: user.email, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });

exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, address, date_of_birth, gender, blood_group, emergency_contact } = req.body;
    const [existing] = await db.query('SELECT id FROM users WHERE email = ?', [email]);
    if (existing.length) return res.status(400).json({ message: 'Email already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const [result] = await db.query(
      'INSERT INTO users (name, email, password, role, phone, address, date_of_birth, gender) VALUES (?,?,?,?,?,?,?,?)',
      [name, email, hashed, 'patient', phone, address, date_of_birth, gender]
    );
    await db.query(
      'INSERT INTO patients (user_id, blood_group, emergency_contact) VALUES (?,?,?)',
      [result.insertId, blood_group, emergency_contact]
    );
    res.status(201).json({ message: 'Registration successful' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.query('SELECT * FROM users WHERE email = ? AND is_active = 1', [email]);
    if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

    const user = rows[0];
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(user);
    const { password: _, ...userData } = user;

    // Get role-specific id
    let roleId = null;
    if (user.role === 'patient') {
      const [p] = await db.query('SELECT id FROM patients WHERE user_id = ?', [user.id]);
      roleId = p[0]?.id;
    } else if (user.role === 'doctor') {
      const [d] = await db.query('SELECT id FROM doctors WHERE user_id = ?', [user.id]);
      roleId = d[0]?.id;
    }

    res.json({ token, user: { ...userData, roleId } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProfile = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, name, email, role, phone, address, date_of_birth, gender, profile_image FROM users WHERE id = ?', [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: 'User not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, address, date_of_birth, gender } = req.body;
    await db.query(
      'UPDATE users SET name=?, phone=?, address=?, date_of_birth=?, gender=? WHERE id=?',
      [name, phone, address, date_of_birth, gender, req.user.id]
    );
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
