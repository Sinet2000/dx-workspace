import { PagedResponse, User } from '../models';
import { mockDataService } from './mock-data.service';

export function getMockUser(seed?: number): User {
  return mockDataService.user(seed);
}

export function getMockUsers(count = 20, seed?: number): User[] {
  return mockDataService.users({ count, seed });
}

export function getMockUsersPage(
  page = 1,
  limit = 10,
  total = 50,
  seed?: number
): PagedResponse<User> {
  return mockDataService.usersPage({ page, limit, total, seed });
}
