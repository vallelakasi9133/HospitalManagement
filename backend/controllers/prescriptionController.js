const db = require('../config/db');

exports.createPrescription = async (req, res) => {
  try {
    const { appointment_id, patient_id, diagnosis, medicines, instructions } = req.body;
    const [doctor] = await db.query('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (!doctor.length) return res.status(404).json({ message: 'Doctor not found' });

    const [result] = await db.query(
      'INSERT INTO prescriptions (appointment_id, doctor_id, patient_id, diagnosis, medicines, instructions) VALUES (?,?,?,?,?,?)',
      [appointment_id, doctor[0].id, patient_id, diagnosis, medicines, instructions]
    );
    // Mark appointment as completed
    await db.query('UPDATE appointments SET status="completed" WHERE id=?', [appointment_id]);
    res.status(201).json({ message: 'Prescription created', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientPrescriptions = async (req, res) => {
  try {
    const [patient] = await db.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (!patient.length) return res.status(404).json({ message: 'Patient not found' });

    const [rows] = await db.query(`
      SELECT pr.*, u.name AS doctor_name, d.specialization,
        a.appointment_date, a.appointment_time
      FROM prescriptions pr
      JOIN doctors d ON pr.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      LEFT JOIN appointments a ON pr.appointment_id = a.id
      WHERE pr.patient_id = ?
      ORDER BY pr.created_at DESC
    `, [patient[0].id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPrescriptionsByAppointment = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM prescriptions WHERE appointment_id = ?', [req.params.appointmentId]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
