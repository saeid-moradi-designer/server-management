import ServiceLayout from "../components/ServiceLayout";

export default function Bind9Page() {
  return (
    <ServiceLayout
      title="BIND9 Management"
      description="Manage your DNS server."
    >
      <p className="text-gray-700">BIND9 dashboard is ready.</p>
    </ServiceLayout>
  );
}
