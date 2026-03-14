const db = require('../config/db');
const bcrypt = require('bcryptjs');

exports.getAllDoctors = async (req, res) => {
  try {
    const { department, specialization } = req.query;
    let query = `
      SELECT d.id, u.name, u.email, u.phone, u.profile_image, u.gender,
        d.specialization, d.qualification, d.experience_years, d.bio,
        d.consultation_fee, d.available_days, d.available_time_start, d.available_time_end,
        dep.name AS department_name, dep.id AS department_id
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN departments dep ON d.department_id = dep.id
      WHERE u.is_active = 1
    `;
    const params = [];
    if (department) { query += ' AND dep.id = ?'; params.push(department); }
    if (specialization) { query += ' AND d.specialization LIKE ?'; params.push(`%${specialization}%`); }

    const [rows] = await db.query(query, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorById = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT d.id, u.name, u.email, u.phone, u.profile_image, u.gender,
        d.specialization, d.qualification, d.experience_years, d.bio,
        d.consultation_fee, d.available_days, d.available_time_start, d.available_time_end,
        dep.name AS department_name
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN departments dep ON d.department_id = dep.id
      WHERE d.id = ?
    `, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Doctor not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createDoctor = async (req, res) => {
  try {
    const { name, email, password, phone, gender, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end } = req.body;
    const hashed = await bcrypt.hash(password, 10);
    const [userResult] = await db.query(
      'INSERT INTO users (name, email, password, role, phone, gender) VALUES (?,?,?,?,?,?)',
      [name, email, hashed, 'doctor', phone, gender]
    );
    await db.query(
      'INSERT INTO doctors (user_id, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end) VALUES (?,?,?,?,?,?,?,?,?,?)',
      [userResult.insertId, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end]
    );
    res.status(201).json({ message: 'Doctor created' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateDoctor = async (req, res) => {
  try {
    const { name, phone, gender, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end } = req.body;
    const [doc] = await db.query('SELECT user_id FROM doctors WHERE id = ?', [req.params.id]);
    if (!doc.length) return res.status(404).json({ message: 'Doctor not found' });

    await db.query('UPDATE users SET name=?, phone=?, gender=? WHERE id=?', [name, phone, gender, doc[0].user_id]);
    await db.query(
      'UPDATE doctors SET department_id=?, specialization=?, qualification=?, experience_years=?, bio=?, consultation_fee=?, available_days=?, available_time_start=?, available_time_end=? WHERE id=?',
      [department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end, req.params.id]
    );
    res.json({ message: 'Doctor updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteDoctor = async (req, res) => {
  try {
    const [doc] = await db.query('SELECT user_id FROM doctors WHERE id = ?', [req.params.id]);
    if (!doc.length) return res.status(404).json({ message: 'Doctor not found' });
    await db.query('UPDATE users SET is_active = 0 WHERE id = ?', [doc[0].user_id]);
    res.json({ message: 'Doctor deactivated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorProfile = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT d.id, u.name, u.email, u.phone, u.profile_image, u.gender,
        d.specialization, d.qualification, d.experience_years, d.bio,
        d.consultation_fee, d.available_days, d.available_time_start, d.available_time_end,
        dep.name AS department_name
      FROM doctors d
      JOIN users u ON d.user_id = u.id
      LEFT JOIN departments dep ON d.department_id = dep.id
      WHERE d.user_id = ?
    `, [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: 'Doctor not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
