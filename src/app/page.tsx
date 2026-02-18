import Link from "next/link";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="border-b border-border px-6 py-4 flex items-center justify-between max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-up animate-pulse" />
          <span className="font-semibold text-lg">StatusPing</span>
        </div>
        <div className="flex gap-4">
          <Link href="/demo" className="text-muted hover:text-white text-sm transition">Demo</Link>
          <Link href="/create" className="bg-up text-black px-4 py-1.5 rounded-md text-sm font-medium hover:bg-up/90 transition">Create Page</Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 text-up text-sm font-medium mb-6 border border-up/20 rounded-full px-4 py-1.5 bg-up/5">
          <div className="w-2 h-2 rounded-full bg-up" />
          Free &amp; Open Source
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          Beautiful status pages<br />
          <span className="text-muted">in seconds</span>
        </h1>
        <p className="text-muted text-lg md:text-xl mb-10 max-w-xl">
          Monitor your endpoints and show a public status page with uptime history. 
          No backend needed — runs entirely in your browser.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <Link href="/create" className="bg-up text-black px-6 py-3 rounded-lg font-semibold hover:bg-up/90 transition text-lg">
            Create Your Status Page →
          </Link>
          <Link href="/demo" className="border border-border px-6 py-3 rounded-lg font-medium hover:bg-card transition text-lg text-muted">
            View Demo
          </Link>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 w-full text-left">
          {[
            { title: "90-Day Uptime Bars", desc: "GitHub-style uptime visualization for each endpoint." },
            { title: "Response Time Graphs", desc: "Track performance over time with clean charts." },
            { title: "No Backend Required", desc: "Client-side monitoring. Store config in localStorage." },
          ].map((f) => (
            <div key={f.title} className="border border-border rounded-xl p-6 bg-card/50">
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-muted text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}
