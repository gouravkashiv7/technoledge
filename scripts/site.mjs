import { spawn } from "node:child_process";

/** Starts the built site, runs the checks, then reports and stops it. */
export async function checkSite(port, run) {
  const origin = `http://127.0.0.1:${port}`;
  const problems = [];
  // Otherwise the checks would test whatever is running there.
  if (await fetch(origin).catch(() => undefined))
    throw new Error(`Something else is running on port ${port}`);
  const server = spawn(
    process.execPath,
    ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
    {
      stdio: ["ignore", "ignore", process.env.SHOW_SERVER ? "inherit" : "pipe"],
      // Without these the form can't send anything, even if it is submitted.
      env: { ...process.env, EMAIL_USER: "", EMAIL_APP_PASSWORD: "" },
    },
  );
  let serverErrors = "";
  server.stderr?.on("data", (text) => {
    serverErrors += text;
  });
  try {
    await waitFor(origin, server).catch((error) => {
      throw new Error(`${error.message}. ${serverErrors}`);
    });
    const sitemap = await (await fetch(`${origin}/sitemap.xml`)).text();
    const paths = [...sitemap.matchAll(/<loc>([^<]+)/g)].map(
      ([, url]) => new URL(url).pathname,
    );
    if (paths.length === 0) problems.push("The sitemap is empty");
    await run({ origin, paths, report: (text) => problems.push(text) });
  } finally {
    server.kill();
  }
  if (problems.length > 0) {
    console.error(`\n${problems.length} problem(s) found:`);
    for (const problem of problems) console.error(`- ${problem}`);
    process.exit(1);
  }
}

async function waitFor(origin, server) {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) break;
    try {
      await fetch(origin);
      return;
    } catch {
      await new Promise((resolve) => setTimeout(resolve, 500));
    }
  }
  throw new Error("The site did not start");
}
