import { PagedResponse, Project } from '../models';
import { mockDataService } from './mock-data.service';

export function getMockProject(seed?: number): Project {
  return mockDataService.project(seed);
}

export function getMockProjects(count = 15, seed?: number): Project[] {
  return mockDataService.projects({ count, seed });
}

export function getMockProjectsPage(
  page = 1,
  limit = 10,
  total = 40,
  seed?: number
): PagedResponse<Project> {
  return mockDataService.projectsPage({ page, limit, total, seed });
}
