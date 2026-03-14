import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">

        <div class="auth-header">
          <div class="logo">🏥</div>
          <h1>MediCare</h1>
          <p>Sign in to your account</p>
        </div>

        <form (ngSubmit)="login()" novalidate>
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" [(ngModel)]="email" name="email" required
              placeholder="your@email.com" autocomplete="email">
          </div>
          <div class="form-group">
            <label>Password</label>
            <div class="pass-wrap">
              <input [type]="showPass ? 'text' : 'password'"
                [(ngModel)]="password" name="password" required
                placeholder="••••••••" autocomplete="current-password">
              <button type="button" class="eye-btn" (click)="showPass = !showPass">
                {{ showPass ? '🙈' : '👁️' }}
              </button>
            </div>
          </div>

          <div class="error-msg" *ngIf="error">⚠️ {{ error }}</div>

          <button type="submit" class="btn-submit" [disabled]="loading">
            {{ loading ? 'Signing in...' : 'Sign In' }}
          </button>
        </form>

        <p class="register-link">
          Don't have an account? <a routerLink="/register">Register here</a>
        </p>

        <!-- Demo credentials -->
        <div class="demo-section">
          <p class="demo-heading">Demo Credentials — click to auto-fill</p>
          <div class="cred-list">
            <button class="cred-row admin"   (click)="fill('admin@hospital.com',          'Admin@123')">
              <span class="badge">ADMIN</span>
              <span class="cred-email">admin&#64;hospital.com</span>
              <span class="cred-pw">Admin&#64;123</span>
            </button>
            <button class="cred-row doctor"  (click)="fill('james.wilson@hospital.com',   'Doctor@123')">
              <span class="badge">DOCTOR</span>
              <span class="cred-email">james.wilson&#64;hospital.com</span>
              <span class="cred-pw">Doctor&#64;123</span>
            </button>
            <button class="cred-row doctor"  (click)="fill('emily.parker@hospital.com',   'Doctor@123')">
              <span class="badge">DOCTOR</span>
              <span class="cred-email">emily.parker&#64;hospital.com</span>
              <span class="cred-pw">Doctor&#64;123</span>
            </button>
            <button class="cred-row patient" (click)="fill('john.smith@email.com',        'Patient@123')">
              <span class="badge">PATIENT</span>
              <span class="cred-email">john.smith&#64;email.com</span>
              <span class="cred-pw">Patient&#64;123</span>
            </button>
            <button class="cred-row patient" (click)="fill('mary.johnson@email.com',      'Patient@123')">
              <span class="badge">PATIENT</span>
              <span class="cred-email">mary.johnson&#64;email.com</span>
              <span class="cred-pw">Patient&#64;123</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: calc(100vh - 64px);
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #e3f2fd 0%, #f5f7fa 100%);
      padding: 24px 16px;
    }
    .auth-card {
      background: #fff; border-radius: 20px; padding: 36px 32px;
      width: 100%; max-width: 440px;
      box-shadow: 0 8px 40px rgba(25,118,210,.14);
    }

    /* Header */
    .auth-header { text-align: center; margin-bottom: 28px; }
    .logo { font-size: 2.8rem; margin-bottom: 4px; }
    .auth-header h1 { font-size: 1.6rem; color: #1976d2; font-weight: 800; margin-bottom: 4px; }
    .auth-header p  { color: #888; font-size: .9rem; }

    /* Form */
    .form-group { margin-bottom: 18px; }
    .form-group label {
      display: block; font-weight: 600; color: #444;
      margin-bottom: 6px; font-size: .85rem;
    }
    .form-group input {
      width: 100%; padding: 11px 14px; border: 2px solid #e0e0e0;
      border-radius: 10px; font-size: .95rem; outline: none;
      transition: border-color .2s; box-sizing: border-box;
    }
    .form-group input:focus { border-color: #1976d2; }
    .pass-wrap { position: relative; }
    .eye-btn {
      position: absolute; right: 10px; top: 50%;
      transform: translateY(-50%);
      background: none; border: none; cursor: pointer; font-size: .95rem; padding: 0;
    }

    .error-msg {
      background: #ffebee; color: #c62828; border-radius: 8px;
      padding: 9px 13px; font-size: .85rem; margin-bottom: 14px;
    }

    .btn-submit {
      width: 100%; background: #1976d2; color: #fff; border: none;
      padding: 13px; border-radius: 10px; font-size: 1rem; font-weight: 700;
      cursor: pointer; transition: background .2s; margin-top: 2px;
    }
    .btn-submit:hover:not(:disabled) { background: #1565c0; }
    .btn-submit:disabled { opacity: .55; cursor: not-allowed; }

    .register-link {
      text-align: center; margin-top: 16px; color: #666; font-size: .88rem;
    }
    .register-link a { color: #1976d2; font-weight: 600; text-decoration: none; }

    /* Demo credentials */
    .demo-section {
      margin-top: 20px; border-top: 1px solid #f0f0f0; padding-top: 16px;
    }
    .demo-heading {
      font-size: .75rem; color: #aaa; text-align: center;
      margin-bottom: 10px; text-transform: uppercase; letter-spacing: .5px;
    }
    .cred-list { display: flex; flex-direction: column; gap: 6px; }
    .cred-row {
      display: flex; align-items: center; gap: 10px;
      padding: 8px 12px; border-radius: 8px; border: 1px solid #eeeeee;
      background: #fafafa; cursor: pointer; text-align: left;
      transition: all .15s; font-family: inherit; width: 100%;
    }
    .cred-row:hover { background: #e3f2fd; border-color: #90caf9; }
    .badge {
      font-size: .65rem; font-weight: 700; padding: 2px 7px;
      border-radius: 4px; white-space: nowrap; min-width: 52px; text-align: center;
    }
    .admin  .badge { background: #7b1fa2; color: #fff; }
    .doctor .badge { background: #2e7d32; color: #fff; }
    .patient .badge { background: #1565c0; color: #fff; }
    .cred-email { font-size: .8rem; color: #333; flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .cred-pw    { font-size: .75rem; color: #999; white-space: nowrap; }
  `]
})
export class LoginComponent {
  email    = '';
  password = '';
  error    = '';
  loading  = false;
  showPass = false;

  constructor(private auth: AuthService, private router: Router) {}

  fill(email: string, pw: string) {
    this.email    = email;
    this.password = pw;
    this.error    = '';
  }

  login() {
    if (!this.email || !this.password) return;
    this.error   = '';
    this.loading = true;

    this.auth.login(this.email.trim(), this.password).subscribe({
      next: (res) => {
        this.loading = false;
        const role = res.user.role;
        if      (role === 'admin')  this.router.navigate(['/admin/dashboard']);
        else if (role === 'doctor') this.router.navigate(['/doctor/dashboard']);
        else                        this.router.navigate(['/patient/dashboard']);
      },
      error: (err) => {
        this.error   = err.message || err.error?.message || 'Invalid email or password.';
        this.loading = false;
      }
    });
  }
}
