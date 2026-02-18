"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import StatusPage from "@/components/StatusPage";
import { EndpointStatus, StatusConfig, DayStatus, Status } from "@/lib/types";

function generateMockHistory(): DayStatus[] {
  const days: DayStatus[] = [];
  const now = new Date();
  for (let i = 89; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    days.push({ date: date.toISOString().split("T")[0], status: "unknown", responseTime: 0 });
  }
  return days;
}

function StatusPageInner() {
  const searchParams = useSearchParams();
  const [endpointStatuses, setEndpointStatuses] = useState<EndpointStatus[] | null>(null);
  const [config, setConfig] = useState<StatusConfig | null>(null);

  useEffect(() => {
    const configParam = searchParams.get("config");
    if (!configParam) return;
    try {
      const parsed: StatusConfig = JSON.parse(atob(configParam));
      setConfig(parsed);

      // Check each endpoint
      const checkEndpoints = async () => {
        const results: EndpointStatus[] = await Promise.all(
          parsed.endpoints.map(async (ep) => {
            const history = generateMockHistory();
            try {
              const start = performance.now();
              await fetch(ep.url, { mode: "no-cors", cache: "no-store" });
              const responseTime = Math.round(performance.now() - start);
              const currentStatus: Status = responseTime < 500 ? "up" : "degraded";
              // Update today in history
              history[history.length - 1] = { ...history[history.length - 1], status: currentStatus, responseTime };
              return {
                endpoint: ep,
                currentStatus,
                responseTime,
                uptime: currentStatus === "up" ? 99.9 : 95.0,
                history,
              };
            } catch {
              history[history.length - 1] = { ...history[history.length - 1], status: "down", responseTime: 0 };
              return {
                endpoint: ep,
                currentStatus: "down" as Status,
                responseTime: 0,
                uptime: 95.0,
                history,
              };
            }
          })
        );
        setEndpointStatuses(results);
      };
      checkEndpoints();
    } catch {}
  }, [searchParams]);

  if (!config || !endpointStatuses) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center gap-3 text-muted">
          <div className="w-4 h-4 border-2 border-up border-t-transparent rounded-full animate-spin" />
          Checking endpoints...
        </div>
      </div>
    );
  }

  return <StatusPage name={config.name} endpoints={endpointStatuses} />;
}

export default function StatusPageRoute() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center text-muted">Loading...</div>
    }>
      <StatusPageInner />
    </Suspense>
  );
}
