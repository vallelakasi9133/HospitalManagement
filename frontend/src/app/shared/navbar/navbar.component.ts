import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar">
      <div class="nav-container">

        <a routerLink="/" class="nav-brand">
          <span>🏥</span><span>MediCare</span>
        </a>

        <button class="nav-toggle" (click)="menuOpen = !menuOpen">
          {{ menuOpen ? '✕' : '☰' }}
        </button>

        <ul class="nav-links" [class.open]="menuOpen" (click)="menuOpen = false">
          <li><a routerLink="/"            routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Home</a></li>
          <li><a routerLink="/about"        routerLinkActive="active">About</a></li>
          <li><a routerLink="/departments"  routerLinkActive="active">Departments</a></li>
          <li><a routerLink="/doctors"      routerLinkActive="active">Doctors</a></li>
          <li><a routerLink="/services"     routerLinkActive="active">Services</a></li>
          <li><a routerLink="/contact"      routerLinkActive="active">Contact</a></li>

          <ng-container *ngIf="auth.isLoggedIn(); else guestLinks">
            <li *ngIf="auth.hasRole('patient')">
              <a routerLink="/patient/dashboard" routerLinkActive="active">My Portal</a>
            </li>
            <li *ngIf="auth.hasRole('doctor')">
              <a routerLink="/doctor/dashboard" routerLinkActive="active">My Portal</a>
            </li>
            <li *ngIf="auth.hasRole('admin')">
              <a routerLink="/admin/dashboard" routerLinkActive="active">Admin</a>
            </li>
            <li>
              <button class="btn-logout" (click)="auth.logout(); $event.stopPropagation()">
                Logout
              </button>
            </li>
          </ng-container>

          <ng-template #guestLinks>
            <li><a routerLink="/login"    class="btn-login">Login</a></li>
            <li><a routerLink="/register" class="btn-register">Register</a></li>
          </ng-template>
        </ul>

      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      background: #fff;
      box-shadow: 0 2px 8px rgba(0,0,0,.1);
      position: sticky; top: 0; z-index: 1000;
    }
    .nav-container {
      max-width: 1200px; margin: auto; padding: 0 20px;
      display: flex; align-items: center; justify-content: space-between;
      height: 64px; position: relative;
    }
    .nav-brand {
      display: flex; align-items: center; gap: 8px;
      font-size: 1.4rem; font-weight: 700; color: #1976d2;
      text-decoration: none;
    }
    .nav-links {
      display: flex; align-items: center; gap: 2px;
      list-style: none; margin: 0; padding: 0;
    }
    .nav-links li a {
      display: block; padding: 8px 12px; border-radius: 6px;
      color: #333; text-decoration: none; font-size: .9rem;
      transition: all .2s;
    }
    .nav-links li a:hover,
    .nav-links li a.active { background: #e3f2fd; color: #1976d2; }
    .btn-login {
      border: 2px solid #1976d2 !important;
      color: #1976d2 !important; border-radius: 20px !important;
    }
    .btn-register {
      background: #1976d2 !important;
      color: #fff !important; border-radius: 20px !important;
    }
    .btn-logout {
      background: none; border: none; color: #e53935;
      cursor: pointer; padding: 8px 12px; font-size: .9rem;
      border-radius: 6px; font-family: inherit;
    }
    .btn-logout:hover { background: #ffebee; }
    .nav-toggle {
      display: none; background: none; border: none;
      font-size: 1.4rem; cursor: pointer; padding: 4px 8px;
    }
    @media (max-width: 900px) {
      .nav-toggle { display: block; }
      .nav-links {
        display: none; flex-direction: column; align-items: stretch;
        position: absolute; top: 64px; left: 0; right: 0;
        background: #fff; padding: 12px 16px;
        box-shadow: 0 6px 16px rgba(0,0,0,.12);
        border-top: 1px solid #f0f0f0; z-index: 999;
      }
      .nav-links.open { display: flex; }
      .nav-links li a { padding: 10px 14px; }
    }
  `]
})
export class NavbarComponent {
  menuOpen = false;
  constructor(public auth: AuthService) {}
}
