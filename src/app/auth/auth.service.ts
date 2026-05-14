import { Injectable, computed, signal } from '@angular/core';
import { Router } from '@angular/router';
import { initializeApp, type FirebaseApp } from 'firebase/app';
import {
  Auth,
  User,
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  getAuth,
  onAuthStateChanged,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';

import { environment } from '../../environments/environment';

type AuthStatus = 'checking' | 'authenticated' | 'anonymous';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private app: FirebaseApp | null = null;
  private auth: Auth | null = null;
  private readonly userSignal = signal<User | null>(null);
  private readonly statusSignal = signal<AuthStatus>('checking');

  readonly user = this.userSignal.asReadonly();
  readonly status = this.statusSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.statusSignal() === 'authenticated');
  readonly displayName = computed(() => {
    const user = this.userSignal();
    return user?.displayName || user?.email?.split('@')[0] || 'Viewer';
  });

  constructor(private readonly router: Router) {
    this.configureFirebase();
  }

  async login(email: string, password: string): Promise<void> {
    const auth = this.requireAuth();
    await signInWithEmailAndPassword(auth, email.trim(), password);
    await this.router.navigateByUrl('/browse', { replaceUrl: true });
  }

  async register(name: string, email: string, password: string): Promise<void> {
    const auth = this.requireAuth();
    const credential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    await updateProfile(credential.user, { displayName: name.trim() });
    this.userSignal.set(credential.user);
    await this.router.navigateByUrl('/browse', { replaceUrl: true });
  }

  async resetPassword(email: string): Promise<void> {
    const auth = this.requireAuth();
    await sendPasswordResetEmail(auth, email.trim());
  }

  async logout(): Promise<void> {
    const auth = this.requireAuth();
    await signOut(auth);
    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  authReady(): Promise<boolean> {
    if (this.statusSignal() !== 'checking') {
      return Promise.resolve(this.isAuthenticated());
    }

    return new Promise((resolve) => {
      const stop = setInterval(() => {
        if (this.statusSignal() !== 'checking') {
          clearInterval(stop);
          resolve(this.isAuthenticated());
        }
      }, 25);
    });
  }

  hasFirebaseConfig(): boolean {
    const config = environment.firebase;
    return [config.apiKey, config.authDomain, config.projectId, config.appId].every((value) => {
      const normalized = value.trim();
      return normalized && !normalized.startsWith('PASTE_') && !normalized.startsWith('YOUR_');
    });
  }

  private configureFirebase(): void {
    if (!this.hasFirebaseConfig()) {
      this.statusSignal.set('anonymous');
      return;
    }

    this.app = initializeApp(environment.firebase);
    this.auth = getAuth(this.app);
    void setPersistence(this.auth, browserLocalPersistence);

    onAuthStateChanged(this.auth, (user) => {
      this.userSignal.set(user);
      this.statusSignal.set(user ? 'authenticated' : 'anonymous');
    });
  }

  private requireAuth(): Auth {
    if (!this.auth) {
      throw new Error('Firebase Auth is not configured. Add your Firebase web config in src/environments/environment.ts.');
    }

    return this.auth;
  }
}
