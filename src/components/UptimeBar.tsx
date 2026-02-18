"use client";
import { DayStatus } from "@/lib/types";

const statusColor = { up: "bg-up", down: "bg-down", degraded: "bg-degraded", unknown: "bg-zinc-700" };

export default function UptimeBar({ history }: { history: DayStatus[] }) {
  return (
    <div className="flex gap-[2px] items-end">
      {history.map((day, i) => (
        <div key={i} className="group relative flex-1">
          <div className={`h-8 rounded-sm ${statusColor[day.status]} opacity-80 hover:opacity-100 transition cursor-pointer`} />
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:block z-10">
            <div className="bg-zinc-800 border border-border rounded-lg px-3 py-2 text-xs whitespace-nowrap shadow-xl">
              <p className="font-medium">{day.date}</p>
              <p className="text-muted">{day.status === "up" ? `${Math.round(day.responseTime)}ms` : day.status}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
