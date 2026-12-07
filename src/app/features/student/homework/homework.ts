import { Component, computed, signal } from '@angular/core';
import { IHomework, IHomeworkResponse, HomeworkStatus } from '../../../models/ihomework';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-homework',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './homework.html',
  styleUrls: ['./homework.css', '../../admin/dashboard/dashboard.css'],
})
export class Homework {
  // Mock API Response
  private readonly homeworkResponse = signal<IHomeworkResponse>({
    statistics: {
      totalTasks: 16,
      inProgressTasks: 4,
      completedTasks: 8,
      overdueTasks: 4,
    },

    tasks: [
      {
        id: 1,
        taskName: 'إنشاء لعبة باستخدام Scratch',
        taskDescription: 'قم بإنشاء لعبة تفاعلية باستخدام Scratch تتضمن حركة وصوت.',
        pathName: 'برمجة الألعاب',
        studentLevel: 'المستوى الثاني',
        dueDate: '2026-12-15',
        progress: 65,
        status: 'in-progress',
        isFavorite: false,
        image: 'assets/images/scratch.png',
      },
      {
        id: 2,
        taskName: 'تصميم موقع إلكتروني',
        taskDescription: 'قم بتصميم صفحة ويب باستخدام HTML و CSS.',
        pathName: 'تطوير الويب',
        studentLevel: 'المستوى الأول',
        dueDate: '2026-12-18',
        progress: 0,
        status: 'not-started',
        isFavorite: true,
        image: 'assets/images/html.png',
      },
      {
        id: 3,
        taskName: 'إنشاء مشروع برمجي',
        taskDescription: 'أنشئ مشروعًا بسيطًا باستخدام أساسيات البرمجة.',
        pathName: 'أساسيات البرمجة',
        studentLevel: 'المستوى الثاني',
        dueDate: '2026-12-10',
        progress: 100,
        status: 'completed',
        isFavorite: false,
        image: 'assets/images/scratch.png',
      },
      {
        id: 4,
        taskName: 'تطوير لعبة تفاعلية',
        taskDescription: 'قم بتطوير لعبة تفاعلية وتطبيق ما تعلمته.',
        pathName: 'برمجة الألعاب',
        studentLevel: 'المستوى الثالث',
        dueDate: '2026-12-01',
        progress: 30,
        status: 'overdue',
        isFavorite: false,
        image: 'assets/images/scratch.png',
      },
    ],
  });

  // Data
  readonly statistics = computed(() => this.homeworkResponse().statistics);

  readonly tasks = computed(() => this.homeworkResponse().tasks);

  // Filters
  searchValue = signal('');
  activeFilter = signal<'all' | HomeworkStatus>('all');

  readonly filteredTasks = computed(() => {
    const search = this.searchValue().trim().toLowerCase();
    const filter = this.activeFilter();

    return this.tasks().filter((task) => {
      const matchesSearch =
        task.taskName.toLowerCase().includes(search) ||
        task.taskDescription.toLowerCase().includes(search) ||
        task.pathName.toLowerCase().includes(search);

      const matchesFilter = filter === 'all' || task.status === filter;

      return matchesSearch && matchesFilter;
    });
  });

  // Methods
  setFilter(filter: 'all' | HomeworkStatus): void {
    this.activeFilter.set(filter);
  }

  getStatusLabel(status: HomeworkStatus): string {
    const labels: Record<HomeworkStatus, string> = {
      'not-started': 'لم تبدأ',
      'in-progress': 'قيد التنفيذ',
      completed: 'مكتملة',
      overdue: 'متأخرة',
    };

    return labels[status];
  }

  toggleFavorite(id: number): void {
    this.homeworkResponse.update((response) => ({
      ...response,
      tasks: response.tasks.map((task) =>
        task.id === id ? { ...task, isFavorite: !task.isFavorite } : task,
      ),
    }));
  }
}
