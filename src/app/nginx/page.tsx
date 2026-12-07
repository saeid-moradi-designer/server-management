"use client";

import { useEffect, useState } from "react";
import ServiceLayout from "../components/ServiceLayout";

type NginxStatus = "loading" | "active" | "inactive" | "unknown";

export default function NginxPage() {
  const [status, setStatus] = useState<NginxStatus>("loading");

  useEffect(() => {
    async function checkStatus() {
      try {
        const response = await fetch("/api/nginx/status", {
          cache: "no-store",
        });

        const data = await response.json();

        setStatus(response.ok ? data.status : "unknown");
      } catch {
        setStatus("unknown");
      }
    }

    checkStatus();

    const interval = setInterval(checkStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  const statusStyles = {
    loading: "bg-yellow-100 text-yellow-700",
    active: "bg-green-100 text-green-700",
    inactive: "bg-red-100 text-red-700",
    unknown: "bg-gray-100 text-gray-700",
  };

  return (
    <ServiceLayout
      title="Nginx Management"
      description="Manage your Nginx web server."
    >
      <div className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Service Status
        </h2>

        <span
          className={`inline-block rounded-full px-4 py-2 text-sm font-medium ${statusStyles[status]}`}
        >
          {status === "loading"
            ? "Checking..."
            : status === "active"
              ? "Active"
              : status === "inactive"
                ? "Inactive"
                : "Unknown"}
        </span>
      </div>
    </ServiceLayout>
  );
}
