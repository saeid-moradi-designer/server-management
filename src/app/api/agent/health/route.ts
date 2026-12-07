export async function GET() {
  try {
    const response = await fetch("http://127.0.0.1:4000/health", {
      cache: "no-store",
    });

    const data = await response.json();

    return Response.json(data, {
      status: response.status,
    });
  } catch {
    return Response.json(
      {
        status: "error",
        message: "Agent is unavailable",
      },
      {
        status: 503,
      },
    );
  }
}
