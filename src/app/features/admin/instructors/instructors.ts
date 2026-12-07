import { Component, inject, signal } from '@angular/core';
import { AuthService, RegisterData } from '../../../core/services/auth';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-instructors',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './instructors.html',
  styleUrl: './instructors.css',
})
export class Instructors {
  private auth = inject(AuthService);
  private fb = inject(FormBuilder);
  instructors = signal<RegisterData[]>(this.auth.getInstructors());

  emailTaken = signal(false);
  added = signal(false);

  form = this.fb.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]],
  });

  invalid(name: 'fullName' | 'email' | 'password') {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }
  add() {
    this.emailTaken.set(false);
    this.added.set(false);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { fullName, email, password } = this.form.getRawValue();
    const ok = this.auth.register({ role: 'instructor', fullName, email, password });

    if (!ok) {
      this.emailTaken.set(true);
      return;
    }
    this.instructors.set(this.auth.getInstructors());
    this.form.reset();
    this.added.set(true);
  }

  remove(email: string) {
    if (!confirm('هل تريد حذف هذا المدرّس؟')) return;

    this.auth.removeInstructor(email);
    this.instructors.set(this.auth.getInstructors());
  }
}
