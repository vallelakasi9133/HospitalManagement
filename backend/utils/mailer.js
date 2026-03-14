const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: process.env.EMAIL_PORT,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

exports.sendAppointmentReminder = async (to, { patientName, doctorName, date, time }) => {
  await transporter.sendMail({
    from: `"MediCare Hospital" <${process.env.EMAIL_USER}>`,
    to,
    subject: 'Appointment Confirmation - MediCare Hospital',
    html: `
      <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:20px;border:1px solid #e0e0e0;border-radius:8px">
        <h2 style="color:#1976d2">Appointment Confirmed</h2>
        <p>Dear <strong>${patientName}</strong>,</p>
        <p>Your appointment has been successfully booked.</p>
        <table style="width:100%;border-collapse:collapse;margin:16px 0">
          <tr><td style="padding:8px;background:#f5f5f5"><strong>Doctor</strong></td><td style="padding:8px">Dr. ${doctorName}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5"><strong>Date</strong></td><td style="padding:8px">${date}</td></tr>
          <tr><td style="padding:8px;background:#f5f5f5"><strong>Time</strong></td><td style="padding:8px">${time}</td></tr>
        </table>
        <p>Please arrive 15 minutes before your scheduled time.</p>
        <p style="color:#666;font-size:12px">MediCare Hospital | Emergency: +1-800-MEDICARE</p>
      </div>
    `
  });
};
