import ServiceLayout from "../components/ServiceLayout";

export default function UfwPage() {
  return (
    <ServiceLayout
      title="UFW Management"
      description="Manage your server firewall."
    >
      <p className="text-gray-700">UFW dashboard is ready.</p>
    </ServiceLayout>
  );
}
