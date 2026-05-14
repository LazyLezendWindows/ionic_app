import { CommonModule } from '@angular/common';
import { Component, computed, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonNote,
  IonSegment,
  IonSegmentButton,
  IonSpinner,
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { eye, eyeOff, lockClosed, mail, person } from 'ionicons/icons';

import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink,
    IonButton,
    IonContent,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonNote,
    IonSegment,
    IonSegmentButton,
    IonSpinner,
  ],
  templateUrl: './login.page.html',
  styleUrl: './login.page.scss',
})
export class LoginPage {
  readonly mode = signal<'login' | 'register'>('login');
  readonly loading = signal(false);
  readonly showPassword = signal(false);
  readonly message = signal('');
  readonly firebaseMissing = computed(() => !this.auth.hasFirebaseConfig());

  readonly form = this.fb.nonNullable.group({
    name: [''],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly auth: AuthService,
  ) {
    addIcons({ eye, eyeOff, lockClosed, mail, person });
  }

  setMode(mode: 'login' | 'register'): void {
    this.mode.set(mode);
    this.message.set('');

    const nameControl = this.form.controls.name;
    if (mode === 'register') {
      nameControl.addValidators([Validators.required, Validators.minLength(2)]);
    } else {
      nameControl.clearValidators();
    }
    nameControl.updateValueAndValidity();
  }

  togglePassword(): void {
    this.showPassword.update((visible) => !visible);
  }

  async submit(): Promise<void> {
    this.form.markAllAsTouched();
    this.message.set('');

    if (this.form.invalid || this.firebaseMissing()) {
      return;
    }

    this.loading.set(true);
    const { name, email, password } = this.form.getRawValue();

    try {
      if (this.mode() === 'register') {
        await this.auth.register(name, email, password);
      } else {
        await this.auth.login(email, password);
      }
    } catch (error) {
      this.message.set(this.authError(error));
    } finally {
      this.loading.set(false);
    }
  }

  async resetPassword(): Promise<void> {
    const email = this.form.controls.email.value;
    this.form.controls.email.markAsTouched();

    if (this.form.controls.email.invalid || this.firebaseMissing()) {
      return;
    }

    this.loading.set(true);
    this.message.set('');

    try {
      await this.auth.resetPassword(email);
      this.message.set('Password reset email sent.');
    } catch (error) {
      this.message.set(this.authError(error));
    } finally {
      this.loading.set(false);
    }
  }

  private authError(error: unknown): string {
    const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : '';

    const errors: Record<string, string> = {
      'auth/email-already-in-use': 'An account already exists for this email.',
      'auth/invalid-credential': 'Email or password is incorrect.',
      'auth/invalid-email': 'Enter a valid email address.',
      'auth/configuration-not-found': 'Firebase Authentication is not enabled for this project yet.',
      'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
      'auth/weak-password': 'Use at least 8 characters for your password.',
    };

    return errors[code] || 'Authentication failed. Please try again.';
  }
}
