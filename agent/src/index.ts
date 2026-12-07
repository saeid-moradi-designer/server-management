import { createServer } from "node:http";
import { getNginxStatus } from "./services/nginx.js";

const HOST = "127.0.0.1";
const PORT = 4000;

const server = createServer(async (req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/health" && req.method === "GET") {
    res.writeHead(200);
    res.end(
      JSON.stringify({
        status: "ok",
        service: "server-management-agent",
      }),
    );
    return;
  }

  if (req.url === "/nginx/status" && req.method === "GET") {
    try {
      const status = await getNginxStatus();

      res.writeHead(200);
      res.end(JSON.stringify({ service: "nginx", status }));
    } catch {
      res.writeHead(500);
      res.end(JSON.stringify({ error: "Unable to check Nginx status" }));
    }
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(PORT, HOST, () => {
  console.log(`Agent running at http://${HOST}:${PORT}`);
});
