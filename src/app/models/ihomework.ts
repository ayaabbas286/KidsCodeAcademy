export type HomeworkStatus = 'not-started' | 'in-progress' | 'completed' | 'overdue';

export interface IHomework {
  id: number;
  taskName: string;
  taskDescription: string;
  pathName: string;
  studentLevel: string;

  dueDate: string;
  progress: number;
  status: HomeworkStatus;

  isFavorite: boolean;
  image: string;
}

export interface IHomeworkStatistics {
  totalTasks: number;
  inProgressTasks: number;
  completedTasks: number;
  overdueTasks: number;
}

export interface IHomeworkResponse {
  statistics: IHomeworkStatistics;
  tasks: IHomework[];
}
