const db = require('../config/db');
const path = require('path');
const fs = require('fs');

exports.uploadReport = async (req, res) => {
  try {
    const { patient_id, appointment_id, title, report_type, notes } = req.body;
    const [doctor] = await db.query('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    const doctor_id = doctor[0]?.id || null;
    const file_path = req.file ? req.file.filename : null;

    await db.query(
      'INSERT INTO medical_reports (patient_id, doctor_id, appointment_id, title, file_path, report_type, notes) VALUES (?,?,?,?,?,?,?)',
      [patient_id, doctor_id, appointment_id, title, file_path, report_type, notes]
    );
    res.status(201).json({ message: 'Report uploaded' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientReports = async (req, res) => {
  try {
    const [patient] = await db.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (!patient.length) return res.status(404).json({ message: 'Patient not found' });

    const [rows] = await db.query(`
      SELECT mr.*, u.name AS doctor_name
      FROM medical_reports mr
      LEFT JOIN doctors d ON mr.doctor_id = d.id
      LEFT JOIN users u ON d.user_id = u.id
      WHERE mr.patient_id = ?
      ORDER BY mr.created_at DESC
    `, [patient[0].id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.downloadReport = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM medical_reports WHERE id = ?', [req.params.id]);
    if (!rows.length || !rows[0].file_path) return res.status(404).json({ message: 'Report not found' });

    const filePath = path.join(process.env.UPLOAD_DIR || 'uploads', rows[0].file_path);
    if (!fs.existsSync(filePath)) return res.status(404).json({ message: 'File not found' });
    res.download(filePath, rows[0].title);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllReports = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT mr.*, pu.name AS patient_name, du.name AS doctor_name
      FROM medical_reports mr
      JOIN patients p ON mr.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      LEFT JOIN doctors d ON mr.doctor_id = d.id
      LEFT JOIN users du ON d.user_id = du.id
      ORDER BY mr.created_at DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
