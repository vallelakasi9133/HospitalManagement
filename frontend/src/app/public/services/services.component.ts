import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/services/api.service';
import { StaticDataService } from '../../core/services/static-data.service';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Hospital Services</h1>
        <p>State-of-the-art facilities for comprehensive healthcare</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="services-grid">
          <div class="service-card" *ngFor="let s of services">
            <div class="service-icon">{{ s.icon }}</div>
            <h3>{{ s.name }}</h3>
            <p>{{ s.description }}</p>
          </div>
        </div>
      </div>
    </section>
    <section class="emergency-section">
      <div class="container text-center">
        <h2>🚑 Emergency Ambulance</h2>
        <p>24/7 emergency ambulance service available. Call us immediately.</p>
        <a href="tel:+18006432273" class="btn-emergency">Call Emergency: +1-800-MEDICARE</a>
      </div>
    </section>
  `,
  styles: [`
    .page-header { background: linear-gradient(135deg, #1565c0, #0d47a1); color: #fff; padding: 60px 20px; text-align: center; }
    .page-header h1 { font-size: 2.5rem; margin-bottom: 8px; }
    .container { max-width: 1200px; margin: auto; }
    .section { padding: 60px 20px; }
    .services-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }
    .service-card { background: #fff; border-radius: 16px; padding: 32px; box-shadow: 0 4px 16px rgba(0,0,0,.08); transition: transform .2s; }
    .service-card:hover { transform: translateY(-4px); }
    .service-icon { font-size: 3rem; margin-bottom: 16px; }
    .service-card h3 { color: #1a237e; font-size: 1.2rem; margin-bottom: 12px; }
    .service-card p { color: #666; line-height: 1.6; }
    .emergency-section { background: #b71c1c; color: #fff; padding: 60px 20px; text-align: center; }
    .emergency-section h2 { font-size: 2rem; margin-bottom: 12px; }
    .emergency-section p { opacity: .9; margin-bottom: 24px; }
    .btn-emergency { background: #fff; color: #b71c1c; padding: 14px 32px; border-radius: 30px; font-weight: 700; text-decoration: none; font-size: 1.1rem; }
    .text-center { text-align: center; }
  `]
})
export class ServicesComponent implements OnInit {
  services: any[] = [];
  constructor(private api: ApiService, private staticData: StaticDataService) {}
  ngOnInit() {
    this.services = this.staticData.services;
    this.api.getServices().subscribe(s => { if (s?.length) this.services = s; });
  }
}
