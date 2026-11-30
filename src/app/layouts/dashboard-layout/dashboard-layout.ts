import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { RouteLoader } from '../../shared/components/route-loader/route-loader';
import { AuthService } from '../../core/services/auth';
import { Role } from '../../models/user';

interface MenuItem {
  label: string;
  icon: string;
  path: string;
}

const MENUS: Record<Role, MenuItem[]> = {
  admin: [
    { label: 'لوحة التحكم', icon: 'pi pi-th-large', path: '/admin/dashboard' },
    { label: 'الطلاب', icon: 'pi pi-users', path: '/admin/students' },
    { label: 'المدرّسون', icon: 'pi pi-id-card', path: '/admin/instructors' },
    { label: 'المجموعات', icon: 'pi pi-sitemap', path: '/admin/groups' },
    { label: 'البرامج', icon: 'pi pi-book', path: '/admin/programs' },
    { label: 'الإعدادات', icon: 'pi pi-cog', path: '/admin/settings' },
  ],
  instructor: [
    { label: 'لوحة التحكم', icon: 'pi pi-th-large', path: '/instructor/dashboard' },
    { label: 'المجموعات', icon: 'pi pi-sitemap', path: '/instructor/groups' },
    { label: 'الحصص', icon: 'pi pi-video', path: '/instructor/sessions' },
    { label: 'الواجبات', icon: 'pi pi-pencil', path: '/instructor/homework' },
    { label: 'الملف الشخصي', icon: 'pi pi-user', path: '/instructor/profile' },
  ],
  student: [
    { label: 'لوحة التحكم', icon: 'pi pi-th-large', path: '/student/dashboard' },
    { label: 'برامجي', icon: 'pi pi-book', path: '/student/my-programs' },
    { label: 'الحصص', icon: 'pi pi-video', path: '/student/sessions' },
    { label: 'الواجبات', icon: 'pi pi-pencil', path: '/student/homework' },
    { label: 'الملف الشخصي', icon: 'pi pi-user', path: '/student/profile' },
  ],
  parent: [{ label: 'لوحة التحكم', icon: 'pi pi-th-large', path: '/parent/dashboard' }],
};
@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, RouteLoader, RouterLink, RouterLinkActive],
  templateUrl: './dashboard-layout.html',
  styleUrl: './dashboard-layout.css',
})
export class DashboardLayout {
  private auth = inject(AuthService);
  private router = inject(Router);

  get menu(): MenuItem[] {
    const role = this.auth.role;
    return role ? MENUS[role] : [];
  }
  get userName(): string {
    return this.auth.name;
  }

  get initial(): string {
    return this.auth.name.charAt(0).toUpperCase();
  }
  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
