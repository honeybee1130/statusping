"use client";
import { EndpointStatus } from "@/lib/types";
import UptimeBar from "./UptimeBar";
import ResponseTimeGraph from "./ResponseTimeGraph";
import Footer from "./Footer";

const statusLabel = { up: "Operational", down: "Down", degraded: "Degraded", unknown: "Unknown" };
const statusDot = { up: "bg-up", down: "bg-down", degraded: "bg-degraded", unknown: "bg-zinc-500" };
const statusText = { up: "text-up", down: "text-down", degraded: "text-degraded", unknown: "text-muted" };

export default function StatusPage({ name, endpoints }: { name: string; endpoints: EndpointStatus[] }) {
  const allUp = endpoints.every((e) => e.currentStatus === "up");
  const anyDown = endpoints.some((e) => e.currentStatus === "down");

  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-3xl mx-auto w-full px-4 py-8 flex-1">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-4">{name}</h1>
          <div className={`rounded-xl p-4 border ${allUp ? "border-up/30 bg-up/5" : anyDown ? "border-down/30 bg-down/5" : "border-degraded/30 bg-degraded/5"}`}>
            <div className="flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${allUp ? "bg-up" : anyDown ? "bg-down" : "bg-degraded"} ${allUp ? "animate-pulse" : ""}`} />
              <span className={`font-semibold ${allUp ? "text-up" : anyDown ? "text-down" : "text-degraded"}`}>
                {allUp ? "All Systems Operational" : anyDown ? "Partial System Outage" : "Degraded Performance"}
              </span>
            </div>
          </div>
        </div>

        {/* Endpoints */}
        <div className="space-y-6">
          {endpoints.map((ep, i) => (
            <div key={i} className="border border-border rounded-xl p-5 bg-card/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-2.5 h-2.5 rounded-full ${statusDot[ep.currentStatus]}`} />
                  <span className="font-medium">{ep.endpoint.name}</span>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-muted">{ep.responseTime > 0 ? `${ep.responseTime}ms` : "—"}</span>
                  <span className={statusText[ep.currentStatus]}>{statusLabel[ep.currentStatus]}</span>
                </div>
              </div>

              {/* Uptime bar */}
              <div className="mb-2">
                <UptimeBar history={ep.history} />
                <div className="flex justify-between text-[10px] text-zinc-600 mt-1">
                  <span>90 days ago</span>
                  <span>{ep.uptime}% uptime</span>
                  <span>Today</span>
                </div>
              </div>

              <ResponseTimeGraph history={ep.history} />
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
