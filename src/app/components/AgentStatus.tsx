"use client";

import { useEffect, useState } from "react";

type AgentStatus = "checking" | "online" | "offline";

export default function AgentStatus() {
  const [status, setStatus] = useState<AgentStatus>("checking");

  useEffect(() => {
    const checkAgent = async () => {
      try {
        const response = await fetch("/api/agent/health", {
          cache: "no-store",
        });

        const data = await response.json();

        setStatus(response.ok && data.status === "ok" ? "online" : "offline");
      } catch {
        setStatus("offline");
      }
    };

    checkAgent();

    const interval = setInterval(checkAgent, 5000);

    return () => clearInterval(interval);
  }, []);

  const styles = {
    checking: "bg-yellow-100 text-yellow-700",
    online: "bg-green-100 text-green-700",
    offline: "bg-red-100 text-red-700",
  };

  const labels = {
    checking: "Checking...",
    online: "Agent Online",
    offline: "Agent Offline",
  };

  return (
    <span className={`rounded-full px-3 py-1 text-sm ${styles[status]}`}>
      {labels[status]}
    </span>
  );
}
