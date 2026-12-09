export type SessionStatus = 'upcoming' | 'attended' | 'cancelled';

export type SessionTab = 'all' | 'upcoming' | 'previous';

export interface ISession {
  id: number;

  // Subject
  subjectId: number;
  subjectName: string;
  subjectIcon: string;

  // Teacher
  teacherId: number;
  teacherName: string;

  // Date & Time
  startAt: string;
  endAt: string;

  // Status
  status: SessionStatus;
}
