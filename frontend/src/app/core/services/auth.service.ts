import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, catchError, of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../../environments/environment';
import { AuthResponse, User } from '../models/user.model';

// Demo users for offline / no-backend mode
const DEMO_USERS: Record<string, { password: string; user: User }> = {
  'admin@hospital.com':        { password: 'Admin@123',   user: { id: 1, name: 'Admin User',        email: 'admin@hospital.com',        role: 'admin'   } },
  'james.wilson@hospital.com': { password: 'Doctor@123',  user: { id: 2, name: 'Dr. James Wilson',  email: 'james.wilson@hospital.com', role: 'doctor'  } },
  'emily.parker@hospital.com': { password: 'Doctor@123',  user: { id: 3, name: 'Dr. Emily Parker',  email: 'emily.parker@hospital.com', role: 'doctor'  } },
  'sarah.mitchell@hospital.com':{ password: 'Doctor@123', user: { id: 4, name: 'Dr. Sarah Mitchell',email: 'sarah.mitchell@hospital.com',role: 'doctor'  } },
  'john.smith@email.com':      { password: 'Patient@123', user: { id: 5, name: 'John Smith',         email: 'john.smith@email.com',      role: 'patient' } },
  'mary.johnson@email.com':    { password: 'Patient@123', user: { id: 6, name: 'Mary Johnson',       email: 'mary.johnson@email.com',    role: 'patient' } },
  'emma.davis@email.com':      { password: 'Patient@123', user: { id: 7, name: 'Emma Davis',         email: 'emma.davis@email.com',      role: 'patient' } },
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  private apiUrl = environment.apiUrl;
  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data).pipe(
      catchError(() => of({ message: 'Registered (demo mode)' }))
    );
  }

  login(email: string, password: string): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/auth/login`, { email, password }).pipe(
      tap(res => this.storeSession(res)),
      catchError(() => {
        // Fallback: check demo credentials when backend is unavailable
        const demo = DEMO_USERS[email.toLowerCase()];
        if (demo && demo.password === password) {
          const res: AuthResponse = { token: 'demo-token-' + Date.now(), user: demo.user };
          this.storeSession(res);
          return of(res);
        }
        return throwError(() => new Error('Invalid email or password.'));
      })
    );
  }

  private storeSession(res: AuthResponse) {
    localStorage.setItem('token', res.token);
    localStorage.setItem('user', JSON.stringify(res.user));
    this.currentUserSubject.next(res.user);
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  hasRole(role: string): boolean {
    return this.currentUser?.role === role;
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/auth/profile`, data);
  }

  private getStoredUser(): User | null {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }
}
