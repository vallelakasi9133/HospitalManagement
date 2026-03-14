import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  template: `
    <div class="page-header">
      <div class="container">
        <h1>About MediCare Hospital</h1>
        <p>Serving the community with excellence since 1990</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="about-grid">
          <div class="about-text">
            <h2>Our Mission</h2>
            <p>MediCare Hospital is committed to providing exceptional healthcare services with compassion, integrity, and innovation. We believe every patient deserves the highest quality of care in a safe and supportive environment.</p>
            <h2>Our Vision</h2>
            <p>To be the leading healthcare institution recognized for clinical excellence, patient-centered care, and community health improvement.</p>
            <h2>Our Values</h2>
            <ul class="values-list">
              <li>❤️ Compassion — Treating every patient with empathy and respect</li>
              <li>🔬 Excellence — Maintaining the highest standards of medical care</li>
              <li>🤝 Integrity — Honest and transparent in all we do</li>
              <li>💡 Innovation — Embracing new technologies and treatments</li>
            </ul>
          </div>
          <div class="about-stats">
            <div class="stat-box" *ngFor="let s of stats">
              <span class="stat-num">{{ s.num }}</span>
              <span class="stat-label">{{ s.label }}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: linear-gradient(135deg, #1565c0, #0d47a1); color: #fff; padding: 60px 20px; text-align: center; }
    .page-header h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .container { max-width: 1200px; margin: auto; }
    .section { padding: 60px 20px; }
    .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: start; }
    @media (max-width: 768px) { .about-grid { grid-template-columns: 1fr; } }
    .about-text h2 { color: #1a237e; font-size: 1.5rem; margin: 24px 0 12px; }
    .about-text p { color: #555; line-height: 1.8; }
    .values-list { list-style: none; padding: 0; }
    .values-list li { padding: 8px 0; color: #555; font-size: .95rem; }
    .about-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
    .stat-box { background: linear-gradient(135deg, #1976d2, #1565c0); color: #fff; border-radius: 16px; padding: 32px; text-align: center; }
    .stat-num { display: block; font-size: 2.5rem; font-weight: 800; }
    .stat-label { font-size: .9rem; opacity: .9; }
  `],
  imports: [CommonModule]
})
export class AboutComponent {
  stats = [
    { num: '30+', label: 'Years of Service' },
    { num: '500+', label: 'Expert Doctors' },
    { num: '50,000+', label: 'Patients Treated' },
    { num: '30+', label: 'Departments' },
    { num: '24/7', label: 'Emergency Care' },
    { num: '99%', label: 'Patient Satisfaction' }
  ];
}
