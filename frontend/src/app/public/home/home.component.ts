import { Component, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StaticDataService } from '../../core/services/static-data.service';
import { ApiService } from '../../core/services/api.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <!-- Hero -->
    <section class="hero">
      <div class="hero-content">
        <h1>Your Health,<br>Our Priority</h1>
        <p>World-class medical care with compassionate doctors and state-of-the-art facilities available 24/7.</p>
        <div class="hero-actions">
          <a routerLink="/register" class="btn-primary">Book Appointment</a>
          <a routerLink="/doctors"  class="btn-outline">Find a Doctor</a>
        </div>
        <div class="emergency-bar">
          <span>🚨 Emergency?</span>
          <a href="tel:+18006432273" class="emergency-call">+1-800-MEDICARE</a>
          <a routerLink="/contact" class="ambulance-btn">🚑 Ambulance</a>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat" *ngFor="let s of heroStats">
          <span class="stat-num">{{ s.num }}</span>
          <span class="stat-label">{{ s.label }}</span>
        </div>
      </div>
    </section>

    <!-- Services -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Our Services</h2>
        <p class="section-sub">Comprehensive healthcare facilities for all your needs</p>
        <div class="services-grid">
          <div class="service-card" *ngFor="let s of services">
            <div class="service-icon">{{ s.icon }}</div>
            <h3>{{ s.name }}</h3>
            <p>{{ s.description }}</p>
          </div>
        </div>
        <div class="text-center mt-32">
          <a routerLink="/services" class="btn-more">View All Services →</a>
        </div>
      </div>
    </section>

    <!-- Departments -->
    <section class="section bg-light">
      <div class="container">
        <h2 class="section-title">Our Departments</h2>
        <p class="section-sub">Specialized care across all medical disciplines</p>
        <div class="dept-grid">
          <a routerLink="/departments" class="dept-card" *ngFor="let d of departments">
            <span class="dept-icon">{{ d.icon }}</span>
            <h4>{{ d.name }}</h4>
            <p>{{ d.description }}</p>
          </a>
        </div>
        <div class="text-center mt-32">
          <a routerLink="/departments" class="btn-more">View All Departments →</a>
        </div>
      </div>
    </section>

    <!-- Doctors preview -->
    <section class="section">
      <div class="container">
        <h2 class="section-title">Meet Our Doctors</h2>
        <p class="section-sub">Experienced specialists dedicated to your wellbeing</p>
        <div class="doctors-grid">
          <div class="doctor-card" *ngFor="let d of doctors">
            <div class="doctor-avatar">{{ d.name[0] }}</div>
            <h3>Dr. {{ d.name }}</h3>
            <p class="spec">{{ d.specialization }}</p>
            <p class="dept">{{ d.department_name }}</p>
            <p class="exp">{{ d.experience_years }} years experience</p>
            <a routerLink="/doctors" class="btn-view">View Profile</a>
          </div>
        </div>
        <div class="text-center mt-32">
          <a routerLink="/doctors" class="btn-more">View All Doctors →</a>
        </div>
      </div>
    </section>

    <!-- Why us -->
    <section class="section bg-light">
      <div class="container">
        <h2 class="section-title">Why Choose MediCare?</h2>
        <div class="features-grid">
          <div class="feature" *ngFor="let f of features">
            <div class="feature-icon">{{ f.icon }}</div>
            <h3>{{ f.title }}</h3>
            <p>{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container text-center">
        <h2>Ready to Get Started?</h2>
        <p>Join thousands of patients who trust MediCare for their healthcare needs.</p>
        <div class="cta-actions">
          <a routerLink="/register" class="btn-white">Register Now</a>
          <a routerLink="/contact"  class="btn-white-outline">Contact Us</a>
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Hero */
    .hero {
      background: linear-gradient(135deg, #1565c0 0%, #0d47a1 100%);
      color: #fff; padding: 80px 40px;
      display: flex; align-items: center; justify-content: center;
      gap: 60px; flex-wrap: wrap; min-height: 480px;
    }
    .hero-content { max-width: 540px; }
    .hero-content h1 { font-size: 3rem; font-weight: 800; line-height: 1.15; margin-bottom: 16px; }
    .hero-content p  { font-size: 1.1rem; opacity: .9; margin-bottom: 32px; line-height: 1.7; }
    .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 28px; }
    .btn-primary {
      background: #fff; color: #1565c0; padding: 13px 28px;
      border-radius: 30px; font-weight: 700; text-decoration: none;
      transition: all .2s; font-size: .95rem;
    }
    .btn-primary:hover { background: #e3f2fd; transform: translateY(-2px); }
    .btn-outline {
      border: 2px solid rgba(255,255,255,.8); color: #fff;
      padding: 11px 28px; border-radius: 30px; font-weight: 600;
      text-decoration: none; transition: all .2s; font-size: .95rem;
    }
    .btn-outline:hover { background: rgba(255,255,255,.15); }
    .emergency-bar {
      display: flex; align-items: center; gap: 14px; flex-wrap: wrap;
      background: rgba(255,255,255,.12); padding: 12px 18px; border-radius: 12px;
    }
    .emergency-call { color: #ffcdd2; font-weight: 700; text-decoration: none; font-size: .95rem; }
    .ambulance-btn {
      background: #e53935; color: #fff; padding: 6px 14px;
      border-radius: 20px; text-decoration: none; font-size: .85rem; font-weight: 600;
    }
    .hero-stats {
      display: grid; grid-template-columns: 1fr 1fr; gap: 16px;
      background: rgba(255,255,255,.12); backdrop-filter: blur(8px);
      border-radius: 20px; padding: 28px;
    }
    .stat { text-align: center; padding: 8px; }
    .stat-num   { display: block; font-size: 2rem; font-weight: 800; }
    .stat-label { font-size: .85rem; opacity: .85; }

    /* Sections */
    .section { padding: 72px 20px; }
    .bg-light { background: #f8f9fa; }
    .container { max-width: 1200px; margin: auto; }
    .section-title { text-align: center; font-size: 2rem; font-weight: 700; color: #1a237e; margin-bottom: 8px; }
    .section-sub   { text-align: center; color: #666; margin-bottom: 48px; font-size: 1rem; }
    .text-center { text-align: center; }
    .mt-32 { margin-top: 32px; }
    .btn-more {
      display: inline-block; color: #1976d2; font-weight: 600;
      text-decoration: none; padding: 10px 24px; border: 2px solid #1976d2;
      border-radius: 24px; transition: all .2s; font-size: .95rem;
    }
    .btn-more:hover { background: #1976d2; color: #fff; }

    /* Services */
    .services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 20px; }
    .service-card {
      background: #fff; border-radius: 16px; padding: 28px 20px; text-align: center;
      box-shadow: 0 4px 16px rgba(0,0,0,.07); transition: transform .2s;
    }
    .service-card:hover { transform: translateY(-4px); }
    .service-icon { font-size: 2.5rem; margin-bottom: 12px; }
    .service-card h3 { font-size: 1rem; color: #1a237e; margin-bottom: 8px; }
    .service-card p  { font-size: .82rem; color: #666; line-height: 1.5; }

    /* Departments */
    .dept-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
    .dept-card {
      background: #fff; border-radius: 14px; padding: 24px 18px; text-align: center;
      text-decoration: none; color: inherit;
      box-shadow: 0 2px 8px rgba(0,0,0,.06);
      border: 2px solid transparent; transition: all .2s;
    }
    .dept-card:hover { border-color: #1976d2; transform: translateY(-2px); }
    .dept-icon { font-size: 2rem; display: block; margin-bottom: 8px; }
    .dept-card h4 { color: #1a237e; margin-bottom: 6px; font-size: .95rem; }
    .dept-card p  { font-size: .8rem; color: #666; line-height: 1.5; }

    /* Doctors */
    .doctors-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; }
    .doctor-card {
      background: #fff; border-radius: 16px; padding: 28px 20px; text-align: center;
      box-shadow: 0 4px 16px rgba(0,0,0,.07); transition: transform .2s;
    }
    .doctor-card:hover { transform: translateY(-4px); }
    .doctor-avatar {
      width: 72px; height: 72px; background: linear-gradient(135deg, #1976d2, #1565c0);
      color: #fff; border-radius: 50%; display: flex; align-items: center;
      justify-content: center; font-size: 1.8rem; font-weight: 700;
      margin: 0 auto 14px;
    }
    .doctor-card h3  { color: #1a237e; font-size: 1rem; margin-bottom: 4px; }
    .doctor-card .spec { color: #1976d2; font-size: .82rem; font-weight: 600; margin-bottom: 2px; }
    .doctor-card .dept { color: #888; font-size: .8rem; margin-bottom: 4px; }
    .doctor-card .exp  { color: #555; font-size: .8rem; margin-bottom: 14px; }
    .btn-view {
      display: inline-block; background: #e3f2fd; color: #1565c0;
      padding: 7px 18px; border-radius: 20px; text-decoration: none;
      font-size: .82rem; font-weight: 600; transition: background .2s;
    }
    .btn-view:hover { background: #1976d2; color: #fff; }

    /* Features */
    .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 28px; }
    .feature { text-align: center; padding: 8px; }
    .feature-icon { font-size: 2.8rem; margin-bottom: 14px; }
    .feature h3 { color: #1a237e; margin-bottom: 8px; font-size: 1rem; }
    .feature p  { color: #666; font-size: .88rem; line-height: 1.6; }

    /* CTA */
    .cta-section {
      background: linear-gradient(135deg, #1976d2, #1565c0);
      color: #fff; padding: 80px 20px; text-align: center;
    }
    .cta-section h2 { font-size: 2rem; margin-bottom: 12px; }
    .cta-section p  { opacity: .9; margin-bottom: 32px; font-size: 1rem; }
    .cta-actions { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }
    .btn-white {
      background: #fff; color: #1565c0; padding: 13px 32px;
      border-radius: 30px; font-weight: 700; text-decoration: none; font-size: .95rem;
    }
    .btn-white-outline {
      border: 2px solid rgba(255,255,255,.8); color: #fff;
      padding: 11px 32px; border-radius: 30px; font-weight: 600;
      text-decoration: none; font-size: .95rem; transition: all .2s;
    }
    .btn-white-outline:hover { background: rgba(255,255,255,.15); }
  `]
})
export class HomeComponent implements OnInit {
  services:    any[] = [];
  departments: any[] = [];
  doctors:     any[] = [];

  heroStats = [
    { num: '500+',  label: 'Expert Doctors'   },
    { num: '50K+',  label: 'Patients Served'  },
    { num: '30+',   label: 'Departments'       },
    { num: '24/7',  label: 'Emergency Care'    },
  ];

  features = [
    { icon: '👨‍⚕️', title: 'Expert Doctors',       desc: '500+ specialist doctors with decades of experience across all fields.' },
    { icon: '🔬',   title: 'Advanced Technology',  desc: 'State-of-the-art diagnostic and treatment equipment.' },
    { icon: '🕐',   title: '24/7 Emergency',        desc: 'Round-the-clock emergency care and ambulance services.' },
    { icon: '💊',   title: 'In-house Pharmacy',     desc: 'Fully stocked pharmacy open 24 hours a day, 7 days a week.' },
    { icon: '📋',   title: 'Digital Records',       desc: 'Secure digital health records accessible anytime, anywhere.' },
    { icon: '❤️',   title: 'Patient-First Care',    desc: 'Compassionate, personalised care tailored to every patient.' },
  ];

  constructor(private staticData: StaticDataService, private api: ApiService) {}

  ngOnInit() {
    // Always show static data immediately
    this.services    = this.staticData.services.slice(0, 6);
    this.departments = this.staticData.departments.slice(0, 6);
    this.doctors     = this.staticData.doctors.slice(0, 4);

    // Refresh from API if available
    this.api.getServices().subscribe(s    => { if (s?.length)    this.services    = s.slice(0, 6); });
    this.api.getDepartments().subscribe(d => { if (d?.length)    this.departments = d.slice(0, 6); });
    this.api.getDoctors().subscribe(d     => { if (d?.length)    this.doctors     = d.slice(0, 4); });
  }
}
