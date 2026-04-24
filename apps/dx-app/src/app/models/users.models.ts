export interface ApiStatus {
  service: string;
  uptime: number;
  timestamp: string;
}

export interface ApiUser {
  id: number;
  name: string;
  email: string;
}
