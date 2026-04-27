const server = Bun.serve({
  port: 3000,

  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname === "/") {
      return new Response(Bun.file("./public/index.html"));
    }

    if (url.pathname === "/run" && req.method === "POST") {
      return handleRun(req);
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`🚀 Server running at http://localhost:${server.port}`);

async function handleRun(req: Request) {
  const { code } = await req.json();

  const TIMEOUT_MS = 2000;
  let killed = false;

  try {
    // Run code in a separate Bun process
    const proc = Bun.spawn({
      cmd: ["bun", "run", "src/runner.ts"],
      stdin: "pipe",
      stdout: "pipe",
      stderr: "pipe",
    });

    // Send code via stdin (safer than CLI args)
    proc.stdin.write(code);
    proc.stdin.end();

    // Kill if it runs too long
    const timeout = setTimeout(() => {
      killed = true;
      proc.kill();
    }, TIMEOUT_MS);

    const stdout = await new Response(proc.stdout).text();
    const stderr = await new Response(proc.stderr).text();

    clearTimeout(timeout);

    return Response.json({
      output: stdout.trim() || null,
      error: killed
        ? "Execution timed out"
        : stderr.trim() || null,
    });

  } catch (err) {
    return Response.json({
      output: null,
      error: err instanceof Error ? err.message : "Unknown error",
    });
  }
}