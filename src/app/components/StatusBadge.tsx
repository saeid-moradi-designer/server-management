type StatusBadgeProps = {
  status: "active" | "inactive" | "error";
};

const styles = {
  active: "bg-green-100 text-green-700",
  inactive: "bg-gray-100 text-gray-700",
  error: "bg-red-100 text-red-700",
};

const labels = {
  active: "Active",
  inactive: "Inactive",
  error: "Error",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-sm font-medium ${styles[status]}`}
    >
      {labels[status]}
    </span>
  );
}
