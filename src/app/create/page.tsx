"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Footer from "@/components/Footer";

interface EndpointInput {
  name: string;
  url: string;
}

export default function CreatePage() {
  const router = useRouter();
  const [serviceName, setServiceName] = useState("");
  const [endpoints, setEndpoints] = useState<EndpointInput[]>([{ name: "", url: "" }]);

  const addEndpoint = () => setEndpoints([...endpoints, { name: "", url: "" }]);
  const removeEndpoint = (i: number) => setEndpoints(endpoints.filter((_, idx) => idx !== i));
  const updateEndpoint = (i: number, field: keyof EndpointInput, value: string) => {
    const updated = [...endpoints];
    updated[i][field] = value;
    setEndpoints(updated);
  };

  const handleCreate = () => {
    const valid = endpoints.filter((e) => e.name && e.url);
    if (!serviceName || valid.length === 0) return;

    const config = { name: serviceName, endpoints: valid };
    const encoded = btoa(JSON.stringify(config));
    // Also save to localStorage
    const pages = JSON.parse(localStorage.getItem("statusping_pages") || "[]");
    pages.push(config);
    localStorage.setItem("statusping_pages", JSON.stringify(pages));

    router.push(`/status?config=${encoded}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="max-w-2xl mx-auto w-full px-4 py-12 flex-1">
        <h1 className="text-3xl font-bold mb-2">Create Your Status Page</h1>
        <p className="text-muted mb-8">Add your service name and the endpoints you want to monitor.</p>

        <div className="mb-8">
          <label className="block text-sm font-medium mb-2">Service Name</label>
          <input
            type="text"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            placeholder="My Awesome SaaS"
            className="w-full bg-card border border-border rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-up/50 transition"
          />
        </div>

        <div className="mb-6">
          <label className="block text-sm font-medium mb-3">Endpoints</label>
          <div className="space-y-3">
            {endpoints.map((ep, i) => (
              <div key={i} className="flex gap-3">
                <input
                  type="text"
                  value={ep.name}
                  onChange={(e) => updateEndpoint(i, "name", e.target.value)}
                  placeholder="Endpoint name"
                  className="flex-1 bg-card border border-border rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-up/50 transition"
                />
                <input
                  type="url"
                  value={ep.url}
                  onChange={(e) => updateEndpoint(i, "url", e.target.value)}
                  placeholder="https://api.example.com/health"
                  className="flex-[2] bg-card border border-border rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:border-up/50 transition"
                />
                {endpoints.length > 1 && (
                  <button onClick={() => removeEndpoint(i)} className="text-zinc-600 hover:text-down transition px-2">✕</button>
                )}
              </div>
            ))}
          </div>
        </div>

        <button onClick={addEndpoint} className="text-muted hover:text-white text-sm mb-8 flex items-center gap-1 transition">
          + Add another endpoint
        </button>

        <button
          onClick={handleCreate}
          className="w-full bg-up text-black py-3 rounded-lg font-semibold text-lg hover:bg-up/90 transition"
        >
          Create Status Page →
        </button>
      </div>
      <Footer />
    </div>
  );
}
