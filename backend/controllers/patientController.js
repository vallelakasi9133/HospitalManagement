const db = require('../config/db');

exports.getAllPatients = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, u.name, u.email, u.phone, u.gender, u.date_of_birth, u.address,
        p.blood_group, p.allergies, p.emergency_contact, p.insurance_number, u.created_at
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE u.is_active = 1
      ORDER BY u.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientById = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, u.name, u.email, u.phone, u.gender, u.date_of_birth, u.address,
        p.blood_group, p.allergies, p.emergency_contact, p.insurance_number
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE p.id = ?
    `, [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: 'Patient not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyProfile = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.id, u.name, u.email, u.phone, u.gender, u.date_of_birth, u.address,
        p.blood_group, p.allergies, p.emergency_contact, p.insurance_number
      FROM patients p
      JOIN users u ON p.user_id = u.id
      WHERE p.user_id = ?
    `, [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: 'Patient not found' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePatientProfile = async (req, res) => {
  try {
    const { blood_group, allergies, emergency_contact, insurance_number } = req.body;
    await db.query(
      'UPDATE patients SET blood_group=?, allergies=?, emergency_contact=?, insurance_number=? WHERE user_id=?',
      [blood_group, allergies, emergency_contact, insurance_number, req.user.id]
    );
    res.json({ message: 'Profile updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
