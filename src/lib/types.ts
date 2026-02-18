export interface Endpoint {
  name: string;
  url: string;
}

export interface StatusConfig {
  name: string;
  endpoints: Endpoint[];
}

export type Status = "up" | "down" | "degraded" | "unknown";

export interface DayStatus {
  date: string;
  status: Status;
  responseTime: number;
}

export interface EndpointStatus {
  endpoint: Endpoint;
  currentStatus: Status;
  responseTime: number;
  uptime: number;
  history: DayStatus[];
}
