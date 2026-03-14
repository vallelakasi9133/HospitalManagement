/**
 * Run this once to seed the database with demo data:
 *   node config/seed.js
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('./db');

async function seed() {
  console.log('🌱 Seeding database...');

  // ── Departments ──────────────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO departments (id, name, description, icon) VALUES
    (1, 'Cardiology',   'Heart and cardiovascular care',        'favorite'),
    (2, 'Neurology',    'Brain and nervous system disorders',   'psychology'),
    (3, 'Orthopedics',  'Bones, joints and muscle care',        'accessibility'),
    (4, 'Pediatrics',   'Healthcare for infants and children',  'child_care'),
    (5, 'Oncology',     'Cancer diagnosis and treatment',       'biotech'),
    (6, 'Emergency',    '24/7 emergency and trauma care',       'emergency'),
    (7, 'Dermatology',  'Skin, hair and nail conditions',       'face'),
    (8, 'Gynecology',   'Women\'s reproductive health',         'pregnant_woman')
  `);

  // ── Services ─────────────────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO services (id, name, description, icon) VALUES
    (1, 'Laboratory',   'Advanced diagnostic and pathology lab services available 24/7',  'science'),
    (2, 'Pharmacy',     'Fully stocked in-house pharmacy open round the clock',           'local_pharmacy'),
    (3, 'Ambulance',    'GPS-tracked emergency ambulance fleet on standby',               'airport_shuttle'),
    (4, 'ICU',          'State-of-the-art Intensive Care Unit with 24/7 monitoring',      'monitor_heart'),
    (5, 'Radiology',    'Digital X-Ray, MRI, CT Scan and Ultrasound services',            'radiology'),
    (6, 'Blood Bank',   'Licensed blood bank with all blood groups available',            'bloodtype'),
    (7, 'Physiotherapy','Rehabilitation and physiotherapy centre',                        'sports_gymnastics'),
    (8, 'Nutrition',    'Clinical dietitian and nutrition counselling',                   'restaurant')
  `);

  const hash = (pw) => bcrypt.hash(pw, 10);

  // ── Admin ─────────────────────────────────────────────────────────────────
  const adminPw = await hash('Admin@123');
  await db.query(`
    INSERT IGNORE INTO users (id, name, email, password, role, phone, gender) VALUES
    (1, 'Super Admin', 'admin@hospital.com', ?, 'admin', '+1-800-000-0001', 'male')
  `, [adminPw]);

  // ── Doctor users ──────────────────────────────────────────────────────────
  const doctorPasswords = await Promise.all([
    hash('Doctor@123'), hash('Doctor@123'), hash('Doctor@123'),
    hash('Doctor@123'), hash('Doctor@123'), hash('Doctor@123')
  ]);

  await db.query(`
    INSERT IGNORE INTO users (id, name, email, password, role, phone, gender, date_of_birth) VALUES
    (2, 'Dr. James Wilson',   'james.wilson@hospital.com',   ?, 'doctor', '+1-555-101-0001', 'male',   '1975-03-12'),
    (3, 'Dr. Sarah Mitchell', 'sarah.mitchell@hospital.com', ?, 'doctor', '+1-555-101-0002', 'female', '1980-07-22'),
    (4, 'Dr. Robert Chen',    'robert.chen@hospital.com',    ?, 'doctor', '+1-555-101-0003', 'male',   '1978-11-05'),
    (5, 'Dr. Emily Parker',   'emily.parker@hospital.com',   ?, 'doctor', '+1-555-101-0004', 'female', '1985-02-18'),
    (6, 'Dr. Michael Torres', 'michael.torres@hospital.com', ?, 'doctor', '+1-555-101-0005', 'male',   '1972-09-30'),
    (7, 'Dr. Lisa Anderson',  'lisa.anderson@hospital.com',  ?, 'doctor', '+1-555-101-0006', 'female', '1983-06-14')
  `, doctorPasswords);

  // ── Doctor profiles ───────────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO doctors
      (id, user_id, department_id, specialization, qualification, experience_years, bio, consultation_fee, available_days, available_time_start, available_time_end)
    VALUES
    (1, 2, 1, 'Interventional Cardiologist', 'MD, DM Cardiology - Johns Hopkins', 20,
      'Dr. Wilson is a leading interventional cardiologist with over 20 years of experience in complex cardiac procedures including angioplasty and stent placement.',
      150.00, 'Mon,Tue,Wed,Thu,Fri', '09:00:00', '17:00:00'),
    (2, 3, 2, 'Neurologist & Epileptologist', 'MD, DM Neurology - Harvard Medical', 15,
      'Dr. Mitchell specialises in epilepsy, stroke management and neurodegenerative diseases. She has published over 40 peer-reviewed papers.',
      130.00, 'Mon,Wed,Fri', '10:00:00', '16:00:00'),
    (3, 4, 3, 'Orthopedic Surgeon', 'MS Orthopedics, Fellowship in Joint Replacement - Mayo Clinic', 18,
      'Dr. Chen is an expert in minimally invasive joint replacement surgeries and sports injury rehabilitation.',
      120.00, 'Tue,Thu,Sat', '08:00:00', '14:00:00'),
    (4, 5, 4, 'Pediatrician & Neonatologist', 'MD Pediatrics, Fellowship Neonatology - CHOP', 12,
      'Dr. Parker provides compassionate care for newborns, infants and children. She specialises in neonatal intensive care.',
      100.00, 'Mon,Tue,Wed,Thu,Fri', '09:00:00', '17:00:00'),
    (5, 6, 5, 'Medical Oncologist', 'MD, DM Oncology - MD Anderson Cancer Center', 22,
      'Dr. Torres is a renowned oncologist specialising in breast, lung and colorectal cancers with expertise in targeted therapy and immunotherapy.',
      200.00, 'Mon,Wed,Fri', '09:00:00', '15:00:00'),
    (6, 7, 7, 'Dermatologist & Cosmetologist', 'MD Dermatology - Stanford University', 10,
      'Dr. Anderson treats a wide range of skin conditions including psoriasis, eczema and skin cancers, and offers cosmetic dermatology services.',
      110.00, 'Tue,Thu,Sat', '10:00:00', '18:00:00')
  `);

  // ── Patient users ─────────────────────────────────────────────────────────
  const patientPasswords = await Promise.all([
    hash('Patient@123'), hash('Patient@123'), hash('Patient@123'), hash('Patient@123')
  ]);

  await db.query(`
    INSERT IGNORE INTO users (id, name, email, password, role, phone, gender, date_of_birth, address) VALUES
    (8,  'John Smith',    'john.smith@email.com',    ?, 'patient', '+1-555-200-0001', 'male',   '1990-04-15', '45 Oak Street, Springfield'),
    (9,  'Mary Johnson',  'mary.johnson@email.com',  ?, 'patient', '+1-555-200-0002', 'female', '1985-08-23', '12 Maple Ave, Riverside'),
    (10, 'David Brown',   'david.brown@email.com',   ?, 'patient', '+1-555-200-0003', 'male',   '1978-12-01', '78 Pine Road, Lakewood'),
    (11, 'Emma Davis',    'emma.davis@email.com',    ?, 'patient', '+1-555-200-0004', 'female', '1995-06-30', '33 Elm Blvd, Greenfield')
  `, patientPasswords);

  await db.query(`
    INSERT IGNORE INTO patients (id, user_id, blood_group, allergies, emergency_contact, insurance_number) VALUES
    (1, 8,  'O+',  'Penicillin',          '+1-555-200-9001', 'INS-2024-001234'),
    (2, 9,  'A+',  'None',                '+1-555-200-9002', 'INS-2024-005678'),
    (3, 10, 'B-',  'Sulfa drugs, Aspirin','+1-555-200-9003', 'INS-2024-009012'),
    (4, 11, 'AB+', 'Latex',               '+1-555-200-9004', 'INS-2024-003456')
  `);

  // ── Sample appointments ───────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO appointments (id, patient_id, doctor_id, appointment_date, appointment_time, status, reason) VALUES
    (1, 1, 1, DATE_ADD(CURDATE(), INTERVAL 2 DAY),  '10:00:00', 'confirmed', 'Chest pain and shortness of breath'),
    (2, 1, 2, DATE_ADD(CURDATE(), INTERVAL 5 DAY),  '14:00:00', 'pending',   'Recurring migraines'),
    (3, 2, 4, DATE_ADD(CURDATE(), INTERVAL 1 DAY),  '09:30:00', 'confirmed', 'Child annual checkup'),
    (4, 2, 1, DATE_SUB(CURDATE(), INTERVAL 7 DAY),  '11:00:00', 'completed', 'Follow-up after ECG'),
    (5, 3, 3, DATE_ADD(CURDATE(), INTERVAL 3 DAY),  '08:00:00', 'pending',   'Knee pain after sports injury'),
    (6, 4, 6, DATE_SUB(CURDATE(), INTERVAL 3 DAY),  '10:30:00', 'completed', 'Skin rash evaluation'),
    (7, 3, 5, DATE_SUB(CURDATE(), INTERVAL 14 DAY), '09:00:00', 'completed', 'Routine cancer screening'),
    (8, 1, 3, DATE_SUB(CURDATE(), INTERVAL 10 DAY), '08:30:00', 'completed', 'Lower back pain')
  `);

  // ── Sample prescriptions ──────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO prescriptions (id, appointment_id, doctor_id, patient_id, diagnosis, medicines, instructions) VALUES
    (1, 4, 1, 1,
      'Mild hypertension with stable angina',
      'Amlodipine 5mg - Once daily (morning)\nAspirin 75mg - Once daily (after food)\nAtorvastatin 20mg - Once daily (night)',
      'Avoid salty and fatty foods. Exercise 30 minutes daily. Monitor BP twice a day. Return if chest pain worsens.'),
    (2, 6, 6, 4,
      'Contact dermatitis with secondary infection',
      'Hydrocortisone cream 1% - Apply twice daily on affected area\nCetirizine 10mg - Once daily at night\nMupirocin ointment - Apply three times daily',
      'Avoid the identified allergen (latex). Keep skin moisturised. Do not scratch. Follow up in 2 weeks.'),
    (3, 7, 5, 3,
      'Routine screening - No malignancy detected',
      'Vitamin D3 1000 IU - Once daily\nFolic Acid 5mg - Once daily',
      'Maintain healthy diet rich in antioxidants. Annual screening recommended. Avoid smoking and alcohol.'),
    (4, 8, 3, 1,
      'Lumbar muscle strain with mild disc bulge at L4-L5',
      'Ibuprofen 400mg - Three times daily after food (5 days)\nMethocarbamol 500mg - Twice daily (7 days)\nOmeprazole 20mg - Once daily (to protect stomach)',
      'Rest for 3 days. Apply ice pack for 20 minutes every 4 hours. Avoid heavy lifting. Physiotherapy recommended.')
  `);

  // ── Sample medical reports ────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO medical_reports (id, patient_id, doctor_id, appointment_id, title, report_type, notes) VALUES
    (1, 1, 1, 4, 'ECG Report - Sinus Rhythm Normal',          'ECG',        'Normal sinus rhythm. No ST changes. Heart rate 72 bpm.'),
    (2, 1, 1, 4, 'Lipid Profile Blood Test',                  'Blood Test', 'Total cholesterol 210 mg/dL. LDL 130 mg/dL. HDL 45 mg/dL. Triglycerides 180 mg/dL.'),
    (3, 4, 6, 6, 'Skin Patch Test Results',                   'Allergy Test','Positive reaction to latex and nickel. Negative for common food allergens.'),
    (4, 3, 5, 7, 'Full Body CT Scan - Oncology Screening',    'CT Scan',    'No suspicious masses detected. Lymph nodes normal. Liver and spleen unremarkable.'),
    (5, 3, 3, 8, 'Lumbar Spine MRI',                          'MRI',        'Mild disc bulge at L4-L5. No nerve root compression. Mild facet joint arthropathy.')
  `);

  // ── Sample feedback ───────────────────────────────────────────────────────
  await db.query(`
    INSERT IGNORE INTO feedback (id, patient_id, doctor_id, rating, comment) VALUES
    (1, 1, 1, 5, 'Dr. Wilson is absolutely brilliant. He explained everything clearly and I felt very reassured. Highly recommend!'),
    (2, 2, 4, 5, 'Dr. Parker is wonderful with children. My son was scared but she made him feel completely at ease. Amazing doctor!'),
    (3, 4, 6, 4, 'Very knowledgeable and professional. The treatment worked well. Waiting time was a bit long but worth it.'),
    (4, 3, 3, 5, 'Dr. Chen is an excellent surgeon. My knee recovery has been fantastic. Very happy with the outcome.'),
    (5, 1, 2, 4, 'Dr. Mitchell is very thorough and takes time to listen. Great neurologist.')
  `);

  console.log('✅ Database seeded successfully!');
  console.log('');
  console.log('Demo Login Credentials:');
  console.log('─────────────────────────────────────────');
  console.log('ADMIN   → admin@hospital.com       / Admin@123');
  console.log('DOCTOR  → james.wilson@hospital.com / Doctor@123');
  console.log('DOCTOR  → sarah.mitchell@hospital.com / Doctor@123');
  console.log('DOCTOR  → emily.parker@hospital.com / Doctor@123');
  console.log('PATIENT → john.smith@email.com     / Patient@123');
  console.log('PATIENT → mary.johnson@email.com   / Patient@123');
  console.log('PATIENT → emma.davis@email.com     / Patient@123');
  console.log('─────────────────────────────────────────');

  process.exit(0);
}

seed().catch(err => { console.error('Seed failed:', err.message); process.exit(1); });
