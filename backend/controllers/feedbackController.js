const db = require('../config/db');

exports.submitFeedback = async (req, res) => {
  try {
    const { doctor_id, rating, comment } = req.body;
    const [patient] = await db.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (!patient.length) return res.status(404).json({ message: 'Patient not found' });

    await db.query(
      'INSERT INTO feedback (patient_id, doctor_id, rating, comment) VALUES (?,?,?,?)',
      [patient[0].id, doctor_id, rating, comment]
    );
    res.status(201).json({ message: 'Feedback submitted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorFeedback = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT f.*, u.name AS patient_name
      FROM feedback f
      JOIN patients p ON f.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE f.doctor_id = ?
      ORDER BY f.created_at DESC
    `, [req.params.doctorId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAdminStats = async (req, res) => {
  try {
    const [[{ totalPatients }]] = await db.query('SELECT COUNT(*) AS totalPatients FROM patients');
    const [[{ totalDoctors }]] = await db.query('SELECT COUNT(*) AS totalDoctors FROM doctors');
    const [[{ totalAppointments }]] = await db.query('SELECT COUNT(*) AS totalAppointments FROM appointments');
    const [[{ pendingAppointments }]] = await db.query('SELECT COUNT(*) AS pendingAppointments FROM appointments WHERE status="pending"');
    res.json({ totalPatients, totalDoctors, totalAppointments, pendingAppointments });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
