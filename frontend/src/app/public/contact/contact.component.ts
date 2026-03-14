import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="page-header">
      <div class="container">
        <h1>Contact Us</h1>
        <p>We're here to help — reach out anytime</p>
      </div>
    </div>
    <section class="section">
      <div class="container">
        <div class="contact-grid">
          <div class="contact-info">
            <h2>Get In Touch</h2>
            <div class="info-item" *ngFor="let item of contactInfo">
              <span class="info-icon">{{ item.icon }}</span>
              <div>
                <strong>{{ item.label }}</strong>
                <p>{{ item.value }}</p>
              </div>
            </div>
            <!-- Google Maps embed placeholder -->
            <div class="map-placeholder">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.1!2d-73.9!3d40.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDDCsDQyJzAwLjAiTiA3M8KwNTQnMDAuMCJX!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%" height="250" style="border:0;border-radius:12px" allowfullscreen loading="lazy">
              </iframe>
            </div>
          </div>
          <div class="contact-form">
            <h2>Send a Message</h2>
            <form (ngSubmit)="sendMessage()" #form="ngForm">
              <div class="form-group">
                <label>Your Name</label>
                <input type="text" [(ngModel)]="msg.name" name="name" required placeholder="John Doe">
              </div>
              <div class="form-group">
                <label>Email Address</label>
                <input type="email" [(ngModel)]="msg.email" name="email" required placeholder="john@example.com">
              </div>
              <div class="form-group">
                <label>Subject</label>
                <input type="text" [(ngModel)]="msg.subject" name="subject" placeholder="How can we help?">
              </div>
              <div class="form-group">
                <label>Message</label>
                <textarea [(ngModel)]="msg.message" name="message" rows="5" placeholder="Your message..."></textarea>
              </div>
              <button type="submit" class="btn-submit">Send Message</button>
              <p class="success-msg" *ngIf="sent">✅ Message sent! We'll get back to you soon.</p>
            </form>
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
    .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; }
    @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr; } }
    h2 { color: #1a237e; margin-bottom: 24px; }
    .info-item { display: flex; gap: 16px; align-items: flex-start; margin-bottom: 20px; }
    .info-icon { font-size: 1.5rem; }
    .info-item strong { display: block; color: #1a237e; margin-bottom: 4px; }
    .info-item p { color: #555; margin: 0; }
    .map-placeholder { margin-top: 24px; }
    .form-group { margin-bottom: 20px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 6px; font-size: .9rem; }
    .form-group input, .form-group textarea { width: 100%; padding: 10px 14px; border: 2px solid #e0e0e0; border-radius: 8px; font-size: .95rem; outline: none; transition: border-color .2s; box-sizing: border-box; }
    .form-group input:focus, .form-group textarea:focus { border-color: #1976d2; }
    .btn-submit { background: #1976d2; color: #fff; border: none; padding: 12px 32px; border-radius: 8px; font-size: 1rem; font-weight: 600; cursor: pointer; width: 100%; transition: background .2s; }
    .btn-submit:hover { background: #1565c0; }
    .success-msg { color: #2e7d32; margin-top: 12px; text-align: center; }
  `]
})
export class ContactComponent {
  msg = { name: '', email: '', subject: '', message: '' };
  sent = false;
  contactInfo = [
    { icon: '📍', label: 'Address', value: '123 Medical Drive, Health City, HC 10001' },
    { icon: '📞', label: 'Phone', value: '+1-800-MEDICARE (Mon-Sat 8AM-8PM)' },
    { icon: '🚨', label: 'Emergency', value: '+1-800-911-HELP (24/7)' },
    { icon: '✉️', label: 'Email', value: 'info@medicare-hospital.com' },
    { icon: '🕐', label: 'Hours', value: 'Mon-Sat: 8AM-8PM | Emergency: 24/7' }
  ];

  sendMessage() {
    this.sent = true;
    this.msg = { name: '', email: '', subject: '', message: '' };
    setTimeout(() => this.sent = false, 5000);
  }
}
