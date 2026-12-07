import { Service } from '@angular/core';
import { Role } from '../../models/user';

export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  role: Role;
}
@Service()
export class AuthService {
  private getUsers(): RegisterData[] {
    return JSON.parse(localStorage.getItem('users') ?? '[]');
  }
  // Returns false if the email is already used
  register(data: RegisterData): boolean {
    const users = this.getUsers();
    const exists = users.some((u) => u.email.toLowerCase() === data.email.toLowerCase());

    if (exists) return false;

    users.push(data);
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
  login(email: string, password: string): boolean {
    // 1. A registered user
    const user = this.getUsers().find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password,
    );

    if (user) {
      this.saveSession(user.fullName, user.email, user.role);
      return true;
    }

    // 2. Test accounts (admin@test.com, student@test.com ...) with any password
    const roles: Role[] = ['admin', 'instructor', 'parent', 'student'];
    const role = roles.find((r) => email.toLowerCase().startsWith(r));

    if (role) {
      this.saveSession(email.split('@')[0], email, role);
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('user');
  }

  get role(): Role | null {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved).role : null;
  }
  get name(): string {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved).name : '';
  }
  getInstructors(): RegisterData[] {
    return this.getUsers().filter((u) => u.role === 'instructor');
  }
  removeInstructor(email: string): void {
    const users = this.getUsers().filter(
      (u) => !(u.role === 'instructor' && u.email.toLowerCase() === email.toLowerCase()),
    );

    localStorage.setItem('users', JSON.stringify(users));
  }

  getStudents(): RegisterData[]{
    return this.getUsers().filter((u)=> u.role === 'student')
  }

   removeStudent(email: string): void {
    const users = this.getUsers().filter(
      (u) => !(u.role === 'student' && u.email.toLowerCase() === email.toLowerCase()),
    );

    localStorage.setItem('users', JSON.stringify(users));
  }


  private saveSession(name: string, email: string, role: Role): void {
    localStorage.setItem('user', JSON.stringify({ name, email, role }));
  }
}
