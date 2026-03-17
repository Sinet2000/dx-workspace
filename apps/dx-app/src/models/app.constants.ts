export const ROUTE_TITLES = {
  HOME: 'Home',
  TODO: 'Todo',
  DATA_LAB: 'Data Lab',
} as const;

export const ROUTE_PATHS = {
  HOME: 'home',
  TODO: 'todo',
  DATA_LAB: 'data-lab',
} as const;

export const NAV_ITEMS = [
  { label: ROUTE_TITLES.HOME, path: `/${ROUTE_PATHS.HOME}` },
  { label: ROUTE_TITLES.TODO, path: `/${ROUTE_PATHS.TODO}` },
  { label: ROUTE_TITLES.DATA_LAB, path: `/${ROUTE_PATHS.DATA_LAB}` },
] as const;
