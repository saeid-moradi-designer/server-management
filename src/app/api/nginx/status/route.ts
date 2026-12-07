export async function GET() {
  try {
    const response = await fetch("http://127.0.0.1:4000/nginx/status", {
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch {
    return Response.json(
      {
        service: "nginx",
        status: "unknown",
        error: "Agent is unavailable",
      },
      { status: 503 },
    );
  }
}
