import { PagedResponse } from '../models';

export function toPagedResponse<T>(
  items: T[],
  page = 1,
  limit = 10
): PagedResponse<T> {
  const normalizedPage = Math.max(1, page);
  const normalizedLimit = Math.max(1, limit);
  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / normalizedLimit));
  const start = (normalizedPage - 1) * normalizedLimit;
  const data = items.slice(start, start + normalizedLimit);

  return {
    data,
    meta: {
      total,
      page: normalizedPage,
      limit: normalizedLimit,
      totalPages,
      hasNextPage: normalizedPage < totalPages,
      hasPrevPage: normalizedPage > 1,
    },
  };
}
