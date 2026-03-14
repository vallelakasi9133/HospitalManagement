import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="auth-header">
          <h1>🏥 MediCare</h1>
          <h2>Create Patient Account</h2>
          <p>Fill in your details to register</p>
        </div>

        <form (ngSubmit)="register()" #regForm="ngForm" novalidate>

          <!-- Step indicator -->
          <div class="steps">
            <div class="step" [class.active]="step >= 1" [class.done]="step > 1">1 Personal</div>
            <div class="step-line"></div>
            <div class="step" [class.active]="step >= 2" [class.done]="step > 2">2 Medical</div>
          </div>

          <!-- Step 1: Personal Info -->
          <div *ngIf="step === 1">
            <div class="form-row">
              <div class="form-group">
                <label>Full Name *</label>
                <input type="text" [(ngModel)]="form.name" name="name" required
                  placeholder="John Doe" [class.invalid]="submitted && !form.name">
                <span class="field-err" *ngIf="submitted && !form.name">Required</span>
              </div>
              <div class="form-group">
                <label>Email Address *</label>
                <input type="email" [(ngModel)]="form.email" name="email" required
                  placeholder="john@email.com" [class.invalid]="submitted && !form.email">
                <span class="field-err" *ngIf="submitted && !form.email">Required</span>
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Password *</label>
                <input type="password" [(ngModel)]="form.password" name="password" required
                  placeholder="Min 6 characters" [class.invalid]="submitted && !form.password">
                <span class="field-err" *ngIf="submitted && form.password && form.password.length < 6">Min 6 chars</span>
              </div>
              <div class="form-group">
                <label>Phone Number</label>
                <input type="tel" [(ngModel)]="form.phone" name="phone" placeholder="+1 234 567 8900">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Date of Birth</label>
                <input type="date" [(ngModel)]="form.date_of_birth" name="dob" [max]="today">
              </div>
              <div class="form-group">
                <label>Gender</label>
                <select [(ngModel)]="form.gender" name="gender">
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            <div class="form-group">
              <label>Home Address</label>
              <input type="text" [(ngModel)]="form.address" name="address" placeholder="123 Main St, City">
            </div>
            <button type="button" class="btn-next" (click)="nextStep()">Continue →</button>
          </div>

          <!-- Step 2: Medical Info -->
          <div *ngIf="step === 2">
            <div class="form-row">
              <div class="form-group">
                <label>Blood Group</label>
                <select [(ngModel)]="form.blood_group" name="blood_group">
                  <option value="">Select</option>
                  <option *ngFor="let bg of bloodGroups" [value]="bg">{{ bg }}</option>
                </select>
              </div>
              <div class="form-group">
                <label>Emergency Contact</label>
                <input type="tel" [(ngModel)]="form.emergency_contact" name="emergency_contact"
                  placeholder="+1 234 567 8900">
              </div>
            </div>
            <div class="form-group">
              <label>Known Allergies</label>
              <input type="text" [(ngModel)]="form.allergies" name="allergies"
                placeholder="e.g. Penicillin, Peanuts (or None)">
            </div>
            <div class="form-group">
              <label>Insurance Number</label>
              <input type="text" [(ngModel)]="form.insurance_number" name="insurance_number"
                placeholder="INS-XXXX-XXXXXX">
            </div>

            <div class="error-box" *ngIf="error">⚠️ {{ error }}</div>
            <div class="success-box" *ngIf="success">✅ {{ success }}</div>

            <div class="btn-row">
              <button type="button" class="btn-back" (click)="step = 1">← Back</button>
              <button type="submit" class="btn-submit" [disabled]="loading">
                {{ loading ? '⏳ Creating account...' : 'Create Account' }}
              </button>
            </div>
          </div>

        </form>

        <p class="auth-link">Already have an account? <a routerLink="/login">Sign in here</a></p>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: calc(100vh - 128px);
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #e3f2fd 0%, #f5f7fa 100%);
      padding: 20px;
    }
    .auth-card {
      background: #fff; border-radius: 20px; padding: 40px 36px;
      width: 100%; max-width: 580px;
      box-shadow: 0 8px 40px rgba(25,118,210,.15);
    }
    .auth-header { text-align: center; margin-bottom: 24px; }
    .auth-header h1 { font-size: 1.8rem; color: #1976d2; margin-bottom: 6px; }
    .auth-header h2 { font-size: 1.2rem; color: #1a237e; margin-bottom: 4px; }
    .auth-header p { color: #777; font-size: .9rem; }

    /* Steps */
    .steps { display: flex; align-items: center; margin-bottom: 24px; }
    .step {
      flex: 1; text-align: center; padding: 8px; border-radius: 8px;
      font-size: .8rem; font-weight: 600; color: #bbb;
      background: #f5f5f5; transition: all .2s;
    }
    .step.active { background: #e3f2fd; color: #1976d2; }
    .step.done   { background: #e8f5e9; color: #2e7d32; }
    .step-line   { height: 2px; flex: 0 0 20px; background: #e0e0e0; }

    .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
    @media (max-width: 480px) { .form-row { grid-template-columns: 1fr; } }
    .form-group { margin-bottom: 14px; }
    .form-group label { display: block; font-weight: 600; color: #333; margin-bottom: 5px; font-size: .85rem; }
    .form-group input, .form-group select {
      width: 100%; padding: 10px 13px; border: 2px solid #e0e0e0;
      border-radius: 8px; font-size: .9rem; outline: none;
      transition: border-color .2s; box-sizing: border-box;
    }
    .form-group input:focus, .form-group select:focus { border-color: #1976d2; }
    .form-group input.invalid { border-color: #e53935; }
    .field-err { color: #e53935; font-size: .75rem; margin-top: 3px; display: block; }

    .error-box   { background: #ffebee; color: #c62828; border-radius: 8px; padding: 10px 14px; font-size: .88rem; margin-bottom: 14px; }
    .success-box { background: #e8f5e9; color: #2e7d32; border-radius: 8px; padding: 10px 14px; font-size: .88rem; margin-bottom: 14px; }

    .btn-next {
      width: 100%; background: #1976d2; color: #fff; border: none;
      padding: 12px; border-radius: 10px; font-size: 1rem; font-weight: 600;
      cursor: pointer; margin-top: 4px; transition: background .2s;
    }
    .btn-next:hover { background: #1565c0; }

    .btn-row { display: grid; grid-template-columns: 1fr 2fr; gap: 12px; margin-top: 4px; }
    .btn-back {
      background: #f5f5f5; color: #555; border: none;
      padding: 12px; border-radius: 10px; font-size: .95rem; font-weight: 600;
      cursor: pointer; transition: background .2s;
    }
    .btn-back:hover { background: #e0e0e0; }
    .btn-submit {
      background: #1976d2; color: #fff; border: none;
      padding: 12px; border-radius: 10px; font-size: 1rem; font-weight: 600;
      cursor: pointer; transition: background .2s;
    }
    .btn-submit:hover:not(:disabled) { background: #1565c0; }
    .btn-submit:disabled { opacity: .6; cursor: not-allowed; }

    .auth-link { text-align: center; margin-top: 16px; color: #666; font-size: .9rem; }
    .auth-link a { color: #1976d2; font-weight: 600; text-decoration: none; }
  `]
})
export class RegisterComponent {
  form: any = {};
  step = 1;
  submitted = false;
  error = '';
  success = '';
  loading = false;
  today = new Date().toISOString().split('T')[0];
  bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

  constructor(private auth: AuthService, private router: Router) {}

  nextStep() {
    this.submitted = true;
    if (!this.form.name || !this.form.email || !this.form.password) return;
    if (this.form.password.length < 6) return;
    this.submitted = false;
    this.step = 2;
  }

  register() {
    this.error = '';
    this.loading = true;

    this.auth.register(this.form).subscribe({
      next: () => {
        this.success = 'Account created successfully! Redirecting to login...';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/login']), 2000);
      },
      error: (err) => {
        this.error = err.error?.message || 'Registration failed. Please try again.';
        this.loading = false;
      }
    });
  }
}
