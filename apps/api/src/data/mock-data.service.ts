import { faker } from '@faker-js/faker';
import {
  DashboardSummary,
  PagedResponse,
  PaginationQuery,
  Project,
  ProjectStatus,
  TodoItem,
  TodoPriority,
  TodoStatus,
  User,
  UserRole,
  UserSummary,
} from '../models';
import { toPagedResponse } from './pagination.util';

interface MockManyOptions {
  count?: number;
  seed?: number;
}

interface MockPagedOptions extends PaginationQuery {
  total?: number;
  seed?: number;
}

const TODO_PRIORITIES: TodoPriority[] = ['low', 'medium', 'high', 'urgent'];
const TODO_STATUSES: TodoStatus[] = ['todo', 'in-progress', 'blocked', 'done'];
const USER_ROLES: UserRole[] = ['admin', 'manager', 'editor', 'viewer'];
const PROJECT_STATUSES: ProjectStatus[] = ['planning', 'active', 'on-hold', 'done'];

export class MockDataService {
  private applySeed(seed?: number): void {
    if (typeof seed === 'number') {
      faker.seed(seed);
    }
  }

  private createMany<T>(count: number, factory: (index: number) => T): T[] {
    return Array.from({ length: Math.max(1, count) }, (_, index) => factory(index));
  }

  private toSummary(user: User): UserSummary {
    return {
      id: user.id,
      fullName: `${user.firstName} ${user.lastName}`,
      email: user.email,
    };
  }

  user(seed?: number): User {
    this.applySeed(seed);
    return this.createUser();
  }

  users(options: MockManyOptions = {}): User[] {
    const { count = 20, seed } = options;
    this.applySeed(seed);
    return this.createMany(count, () => this.createUser());
  }

  usersPage(options: MockPagedOptions = {}): PagedResponse<User> {
    const { page = 1, limit = 10, total = 50, seed } = options;
    const items = this.users({ count: total, seed });
    return toPagedResponse(items, page, limit);
  }

  todo(seed?: number): TodoItem {
    this.applySeed(seed);
    return this.createTodo(this.createUser());
  }

  todos(options: MockManyOptions = {}): TodoItem[] {
    const { count = 30, seed } = options;
    this.applySeed(seed);
    const users = this.users({ count: Math.max(3, Math.ceil(count / 3)) });
    return this.createMany(count, () =>
      this.createTodo(faker.helpers.arrayElement(users))
    );
  }

  todosPage(options: MockPagedOptions = {}): PagedResponse<TodoItem> {
    const { page = 1, limit = 10, total = 80, seed } = options;
    const items = this.todos({ count: total, seed });
    return toPagedResponse(items, page, limit);
  }

  project(seed?: number): Project {
    this.applySeed(seed);
    const owner = this.createUser();
    const memberPool = this.users({ count: 5 });
    return this.createProject(owner, memberPool);
  }

  projects(options: MockManyOptions = {}): Project[] {
    const { count = 15, seed } = options;
    this.applySeed(seed);
    const users = this.users({ count: Math.max(6, Math.ceil(count / 2)) });

    return this.createMany(count, () => {
      const owner = faker.helpers.arrayElement(users);
      return this.createProject(owner, users);
    });
  }

  projectsPage(options: MockPagedOptions = {}): PagedResponse<Project> {
    const { page = 1, limit = 10, total = 40, seed } = options;
    const items = this.projects({ count: total, seed });
    return toPagedResponse(items, page, limit);
  }

  dashboard(seed?: number): DashboardSummary {
    this.applySeed(seed);
    const totalUsers = faker.number.int({ min: 30, max: 120 });
    const activeUsers = faker.number.int({ min: 10, max: totalUsers });
    const totalTodos = faker.number.int({ min: 50, max: 300 });
    const overdueTodos = faker.number.int({ min: 0, max: Math.min(30, totalTodos) });
    const activeProjects = faker.number.int({ min: 1, max: 12 });

    return {
      totalUsers,
      activeUsers,
      totalTodos,
      overdueTodos,
      activeProjects,
      recentActivity: this.createMany(6, () => ({
        id: faker.string.uuid(),
        action: faker.helpers.arrayElement([
          'Created a new todo item',
          'Updated user profile details',
          'Closed sprint milestone',
          'Assigned task to teammate',
          'Marked project as active',
        ]),
        actor: {
          id: faker.string.uuid(),
          name: faker.person.fullName(),
        },
        createdAt: faker.date.recent({ days: 15 }).toISOString(),
      })),
    };
  }

  private createUser(): User {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const createdAt = faker.date.past({ years: 2 });

    return {
      id: faker.string.uuid(),
      firstName,
      lastName,
      email: faker.internet.email({ firstName, lastName }).toLowerCase(),
      role: faker.helpers.arrayElement(USER_ROLES),
      isActive: faker.datatype.boolean({ probability: 0.78 }),
      createdAt: createdAt.toISOString(),
      updatedAt: faker.date.between({ from: createdAt, to: new Date() }).toISOString(),
      profile: {
        avatarUrl: faker.image.avatar(),
        bio: faker.person.bio(),
        jobTitle: faker.person.jobTitle(),
      },
      address: {
        city: faker.location.city(),
        street: faker.location.streetAddress(),
        zipCode: faker.location.zipCode(),
        country: faker.location.country(),
        geo: {
          lat: Number(faker.location.latitude()),
          lng: Number(faker.location.longitude()),
        },
      },
      preferences: {
        language: faker.helpers.arrayElement(['en', 'de', 'fr', 'es', 'lv']),
        timezone: faker.location.timeZone(),
        notificationsEnabled: faker.datatype.boolean({ probability: 0.7 }),
        tags: faker.helpers.arrayElements(
          ['angular', 'typescript', 'http', 'rxjs', 'forms', 'testing'],
          { min: 1, max: 3 }
        ),
      },
    };
  }

  private createTodo(user: User): TodoItem {
    const createdAt = faker.date.past({ years: 1 });
    return {
      id: faker.string.uuid(),
      title: faker.hacker.phrase(),
      description: faker.datatype.boolean({ probability: 0.7 })
        ? faker.lorem.sentence({ min: 8, max: 20 })
        : undefined,
      priority: faker.helpers.arrayElement(TODO_PRIORITIES),
      status: faker.helpers.arrayElement(TODO_STATUSES),
      dueDate: faker.datatype.boolean({ probability: 0.6 })
        ? faker.date.soon({ days: 25 }).toISOString()
        : undefined,
      createdAt: createdAt.toISOString(),
      updatedAt: faker.date.between({ from: createdAt, to: new Date() }).toISOString(),
      assignee: this.toSummary(user),
      tags: this.createMany(faker.number.int({ min: 1, max: 4 }), () => ({
        id: faker.string.uuid(),
        name: faker.helpers.arrayElement([
          'frontend',
          'backend',
          'bug',
          'feature',
          'urgent',
          'refactor',
        ]),
        color: faker.color.rgb({ format: 'hex', casing: 'lower' }),
      })),
      checklist: this.createMany(faker.number.int({ min: 1, max: 5 }), () => ({
        id: faker.string.uuid(),
        label: faker.hacker.verb() + ' ' + faker.hacker.noun(),
        completed: faker.datatype.boolean(),
      })),
    };
  }

  private createProject(owner: User, userPool: User[]): Project {
    const startDate = faker.date.past({ years: 1 });
    const members = faker.helpers.arrayElements(userPool, {
      min: 1,
      max: Math.min(6, userPool.length),
    });

    return {
      id: faker.string.uuid(),
      name: faker.company.buzzPhrase(),
      summary: faker.company.catchPhrase(),
      status: faker.helpers.arrayElement(PROJECT_STATUSES),
      startDate: startDate.toISOString(),
      endDate: faker.datatype.boolean({ probability: 0.45 })
        ? faker.date.soon({ days: 120 }).toISOString()
        : undefined,
      owner: this.toSummary(owner),
      members: members.map((member) => this.toSummary(member)),
      milestones: this.createMany(faker.number.int({ min: 2, max: 6 }), () => ({
        id: faker.string.uuid(),
        title: faker.company.buzzPhrase(),
        dueDate: faker.date.soon({ days: 90 }).toISOString(),
        completed: faker.datatype.boolean({ probability: 0.4 }),
      })),
      metrics: {
        progressPercent: faker.number.int({ min: 0, max: 100 }),
        openTodos: faker.number.int({ min: 0, max: 50 }),
        doneTodos: faker.number.int({ min: 0, max: 50 }),
      },
    };
  }
}

export const mockDataService = new MockDataService();
