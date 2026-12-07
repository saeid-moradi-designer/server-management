import ServiceCard from "./components/ServiceCard";
import AgentStatus from "./components/AgentStatus";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-5xl">
        <header className="mb-10 text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Server Management
          </h1>

          <p className="mt-2 text-gray-500">Manage your server services</p>
        </header>

        <div className="mb-6 flex justify-end">
          <AgentStatus />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <ServiceCard
            title="UFW"
            description="Manage firewall rules and network access."
            href="/ufw"
            status="active"
          />

          <ServiceCard
            title="Nginx"
            description="Manage websites and reverse proxy."
            href="/nginx"
            status="active"
          />

          <ServiceCard
            title="BIND9"
            description="Manage DNS zones and records."
            href="/bind9"
            status="inactive"
          />
        </div>
      </div>
    </main>
  );
}
