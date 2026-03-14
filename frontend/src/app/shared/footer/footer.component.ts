import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-col">
          <h3>🏥 MediCare Hospital</h3>
          <p>Providing quality healthcare with compassion and excellence since 1990.</p>
          <p class="emergency">🚨 Emergency: <strong>+1-800-MEDICARE</strong></p>
        </div>
        <div class="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a routerLink="/">Home</a></li>
            <li><a routerLink="/about">About Us</a></li>
            <li><a routerLink="/departments">Departments</a></li>
            <li><a routerLink="/doctors">Doctors</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Services</h4>
          <ul>
            <li><a routerLink="/services">Laboratory</a></li>
            <li><a routerLink="/services">Pharmacy</a></li>
            <li><a routerLink="/services">Ambulance</a></li>
            <li><a routerLink="/services">ICU</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <p>📍 123 Medical Drive, Health City</p>
          <p>📞 +1-800-MEDICARE</p>
          <p>✉️ info&#64;medicare.com</p>
          <p>🕐 Mon-Sat: 8AM - 8PM</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 MediCare Hospital. All rights reserved.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer { background: #1a237e; color: #e8eaf6; margin-top: 60px; }
    .footer-container { max-width: 1200px; margin: auto; padding: 48px 20px 24px; display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 32px; }
    h3 { color: #fff; font-size: 1.2rem; margin-bottom: 12px; }
    h4 { color: #90caf9; font-size: 1rem; margin-bottom: 12px; }
    p { font-size: .9rem; line-height: 1.6; color: #c5cae9; }
    .emergency { color: #ef9a9a; margin-top: 8px; }
    ul { list-style: none; padding: 0; }
    ul li { margin-bottom: 6px; }
    ul li a { color: #c5cae9; text-decoration: none; font-size: .9rem; transition: color .2s; }
    ul li a:hover { color: #90caf9; }
    .footer-bottom { border-top: 1px solid #283593; text-align: center; padding: 16px; font-size: .85rem; color: #9fa8da; }
  `]
})
export class FooterComponent {}
