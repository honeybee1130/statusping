import { EndpointStatus, DayStatus, Status } from "./types";

function generateHistory(uptimeRate: number): DayStatus[] {
  const days: DayStatus[] = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const rand = Math.random();
    let status: Status = "up";
    if (rand > uptimeRate) status = rand > uptimeRate + 0.03 ? "down" : "degraded";
    days.push({
      date: date.toISOString().split("T")[0],
      status,
      responseTime: status === "up" ? 80 + Math.random() * 120 : status === "degraded" ? 500 + Math.random() * 1000 : 0,
    });
  }
  return days;
}

export const mockEndpoints: EndpointStatus[] = [
  {
    endpoint: { name: "API Server", url: "https://api.example.com/health" },
    currentStatus: "up",
    responseTime: 142,
    uptime: 99.92,
    history: generateHistory(0.97),
  },
  {
    endpoint: { name: "Web App", url: "https://app.example.com" },
    currentStatus: "up",
    responseTime: 89,
    uptime: 99.99,
    history: generateHistory(0.99),
  },
  {
    endpoint: { name: "Database", url: "https://db.example.com/status" },
    currentStatus: "degraded",
    responseTime: 892,
    uptime: 98.5,
    history: generateHistory(0.94),
  },
  {
    endpoint: { name: "CDN", url: "https://cdn.example.com" },
    currentStatus: "up",
    responseTime: 23,
    uptime: 99.98,
    history: generateHistory(0.995),
  },
];
