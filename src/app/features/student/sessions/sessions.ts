import { Component, computed, signal } from '@angular/core';
import { CommonModule, DatePipe, registerLocaleData } from '@angular/common';

import localeAr from '@angular/common/locales/ar-EG';
import { ISession, SessionStatus, SessionTab } from '../../../models/sessions';

registerLocaleData(localeAr);

@Component({
  selector: 'app-sessions',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './sessions.html',
  styleUrls: ['./sessions.css', '../../admin/dashboard/dashboard.css'],
})
export class Sessions {
  // Sessions Data
  sessions = signal<ISession[]>([
    {
      id: 1,
      subjectId: 1,
      subjectName: 'الرياضيات',
      subjectIcon: 'bi bi-book',
      teacherId: 1,
      teacherName: 'أ. أحمد محمد',
      startAt: '2026-12-20T10:00:00',
      endAt: '2026-12-20T11:00:00',
      status: 'upcoming',
    },
    {
      id: 2,
      subjectId: 2,
      subjectName: 'اللغة الإنجليزية',
      subjectIcon: 'bi bi-translate',
      teacherId: 1,
      teacherName: 'أ. أحمد محمد',
      startAt: '2026-12-28T11:00:00',
      endAt: '2026-12-28T12:00:00',
      status: 'upcoming',
    },
    {
      id: 3,
      subjectId: 2,
      subjectName: 'اللغة الإنجليزية',
      subjectIcon: 'bi bi-translate',
      teacherId: 1,
      teacherName: 'أ. أحمد محمد',
      startAt: '2026-11-15T11:00:00',
      endAt: '2026-11-15T12:00:00',
      status: 'attended',
    },
    {
      id: 4,
      subjectId: 1,
      subjectName: 'الرياضيات',
      subjectIcon: 'bi bi-book',
      teacherId: 1,
      teacherName: 'أ. أحمد محمد',
      startAt: '2026-11-20T10:00:00',
      endAt: '2026-11-20T11:00:00',
      status: 'cancelled',
    },
  ]);

  // Active Tab
  activeTab = signal<SessionTab>('all');

  // Filter Sessions
  filteredSessions = computed(() => {
    const sessions = this.sessions();

    switch (this.activeTab()) {
      case 'upcoming':
        return sessions.filter((session) => session.status === 'upcoming');

      case 'previous':
        return sessions.filter(
          (session) => session.status === 'attended' || session.status === 'cancelled',
        );

      default:
        return sessions;
    }
  });

  // Statistics
  totalSessions = computed(() => this.sessions().length);

  upcomingSessions = computed(() => this.sessions().filter((s) => s.status === 'upcoming').length);

  attendedSessions = computed(() => this.sessions().filter((s) => s.status === 'attended').length);

  cancelledSessions = computed(
    () => this.sessions().filter((s) => s.status === 'cancelled').length,
  );

  attendancePercentage = computed(() => {
    const completed = this.attendedSessions() + this.cancelledSessions();

    if (!completed) return 0;

    return Math.round((this.attendedSessions() / completed) * 100);
  });

  // Tab Change
  changeTab(tab: SessionTab): void {
    this.activeTab.set(tab);
  }

  // Status Label
  getStatusLabel(status: SessionStatus): string {
    const labels: Record<SessionStatus, string> = {
      upcoming: 'حصة قادمة',
      attended: 'تم الحضور',
      cancelled: 'ملغاة',
    };

    return labels[status];
  }

  // Status CSS Class
  getStatusClass(status: SessionStatus): string {
    return status;
  }
}
