import Link from "next/link";
import StatusBadge from "../components/StatusBadge";

type ServiceCardProps = {
  title: string;
  description: string;
  href: string;
  status: "active" | "inactive" | "error";
};

export default function ServiceCard({
  title,
  description,
  href,
  status,
}: ServiceCardProps) {
  return (
    <Link
      href={href}
      className="block rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
        <StatusBadge status={status} />
      </div>

      <p className="text-sm text-gray-500">{description}</p>
      <div className="mt-5 text-sm font-medium text-blue-600">
        Manage service →
      </div>
    </Link>
  );
}
