import { DashboardSummary } from '../models';
import { mockDataService } from './mock-data.service';

export function getMockDashboardSummary(seed?: number): DashboardSummary {
  return mockDataService.dashboard(seed);
}
