import http from "http";
import url from "url";

export function startHttpServer(config, state) {
  const server = http.createServer((req, res) => {
    const parsed = url.parse(req.url, true);
    const parts = parsed.pathname.split("/").filter(Boolean);

    // GET /status
    if (req.method === "GET" && parsed.pathname === "/status") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(state.profiles ?? {}, null, 2));
      return;
    }

    // POST /profiles/:name/enable
    if (
      req.method === "POST" &&
      parts.length === 3 &&
      parts[0] === "profiles"
    ) {
      const [, profileName, action] = parts;

      if (!config.profiles[profileName]) {
        res.writeHead(404);
        res.end("Unknown profile");
        return;
      }

      config.profiles[profileName].enabled = action === "enable";

      res.writeHead(200);
      res.end("OK");
      return;
    }

    res.writeHead(404);
    res.end("Not found");
  });

  server.listen(config.httpPort, () => {
    console.log(`HTTP server listening on port ${config.httpPort}`);
  });
}
