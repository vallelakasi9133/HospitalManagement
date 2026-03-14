const db = require('../config/db');
const { sendAppointmentReminder } = require('../utils/mailer');

exports.bookAppointment = async (req, res) => {
  try {
    const { doctor_id, appointment_date, appointment_time, reason } = req.body;
    const [patient] = await db.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (!patient.length) return res.status(404).json({ message: 'Patient not found' });

    // Check slot availability
    const [existing] = await db.query(
      'SELECT id FROM appointments WHERE doctor_id=? AND appointment_date=? AND appointment_time=? AND status != "cancelled"',
      [doctor_id, appointment_date, appointment_time]
    );
    if (existing.length) return res.status(400).json({ message: 'Time slot not available' });

    const [result] = await db.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time, reason) VALUES (?,?,?,?,?)',
      [patient[0].id, doctor_id, appointment_date, appointment_time, reason]
    );

    // Send email reminder
    const [userInfo] = await db.query('SELECT email, name FROM users WHERE id = ?', [req.user.id]);
    const [doctorInfo] = await db.query(
      'SELECT u.name FROM doctors d JOIN users u ON d.user_id = u.id WHERE d.id = ?', [doctor_id]
    );
    if (userInfo.length) {
      sendAppointmentReminder(userInfo[0].email, {
        patientName: userInfo[0].name,
        doctorName: doctorInfo[0]?.name,
        date: appointment_date,
        time: appointment_time
      }).catch(() => {});
    }

    res.status(201).json({ message: 'Appointment booked', id: result.insertId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPatientAppointments = async (req, res) => {
  try {
    const [patient] = await db.query('SELECT id FROM patients WHERE user_id = ?', [req.user.id]);
    if (!patient.length) return res.status(404).json({ message: 'Patient not found' });

    const [rows] = await db.query(`
      SELECT a.*, u.name AS doctor_name, d.specialization, dep.name AS department
      FROM appointments a
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      LEFT JOIN departments dep ON d.department_id = dep.id
      WHERE a.patient_id = ?
      ORDER BY a.appointment_date DESC, a.appointment_time DESC
    `, [patient[0].id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getDoctorAppointments = async (req, res) => {
  try {
    const [doctor] = await db.query('SELECT id FROM doctors WHERE user_id = ?', [req.user.id]);
    if (!doctor.length) return res.status(404).json({ message: 'Doctor not found' });

    const [rows] = await db.query(`
      SELECT a.*, u.name AS patient_name, u.phone, u.gender
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users u ON p.user_id = u.id
      WHERE a.doctor_id = ?
      ORDER BY a.appointment_date ASC, a.appointment_time ASC
    `, [doctor[0].id]);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateAppointmentStatus = async (req, res) => {
  try {
    const { status, notes } = req.body;
    await db.query('UPDATE appointments SET status=?, notes=? WHERE id=?', [status, notes, req.params.id]);
    res.json({ message: 'Appointment updated' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllAppointments = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT a.*, 
        pu.name AS patient_name, 
        du.name AS doctor_name,
        dep.name AS department
      FROM appointments a
      JOIN patients p ON a.patient_id = p.id
      JOIN users pu ON p.user_id = pu.id
      JOIN doctors d ON a.doctor_id = d.id
      JOIN users du ON d.user_id = du.id
      LEFT JOIN departments dep ON d.department_id = dep.id
      ORDER BY a.appointment_date DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.cancelAppointment = async (req, res) => {
  try {
    await db.query('UPDATE appointments SET status="cancelled" WHERE id=?', [req.params.id]);
    res.json({ message: 'Appointment cancelled' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
