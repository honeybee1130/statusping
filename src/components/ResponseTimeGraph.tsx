"use client";
import { DayStatus } from "@/lib/types";

export default function ResponseTimeGraph({ history }: { history: DayStatus[] }) {
  const last30 = history.slice(-30).filter((d) => d.responseTime > 0);
  if (last30.length === 0) return null;
  const max = Math.max(...last30.map((d) => d.responseTime));
  const h = 60;

  return (
    <div className="mt-3">
      <p className="text-xs text-muted mb-2">Response time (30d)</p>
      <div className="flex items-end gap-[2px]" style={{ height: h }}>
        {last30.map((day, i) => {
          const barH = Math.max(2, (day.responseTime / max) * h);
          const color = day.responseTime < 200 ? "bg-up" : day.responseTime < 500 ? "bg-degraded" : "bg-down";
          return (
            <div key={i} className="group relative flex-1">
              <div className={`${color} rounded-t-sm opacity-70 hover:opacity-100 transition`} style={{ height: barH }} />
              <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
                <div className="bg-zinc-800 border border-border rounded-lg px-2 py-1 text-xs whitespace-nowrap">
                  {Math.round(day.responseTime)}ms
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-between text-[10px] text-zinc-600 mt-1">
        <span>30 days ago</span>
        <span>Today</span>
      </div>
    </div>
  );
}
