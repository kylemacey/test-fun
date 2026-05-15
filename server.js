import http from "node:http";

const port = Number.parseInt(process.env.PORT || "3000", 10);
const startedAt = new Date().toISOString();

const page = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Test Fun</title>
    <style>
      :root {
        color-scheme: light dark;
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        background: #f7f5f0;
        color: #18212f;
      }

      * {
        box-sizing: border-box;
      }

      body {
        min-height: 100vh;
        margin: 0;
        display: grid;
        place-items: center;
        padding: 32px;
      }

      main {
        width: min(100%, 680px);
      }

      h1 {
        margin: 0;
        font-size: clamp(2.5rem, 8vw, 5.5rem);
        line-height: 0.92;
        letter-spacing: 0;
      }

      p {
        max-width: 52ch;
        margin: 24px 0 0;
        font-size: 1.125rem;
        line-height: 1.6;
      }

      .status {
        display: inline-flex;
        align-items: center;
        gap: 10px;
        margin-top: 32px;
        font-size: 0.95rem;
        font-weight: 650;
      }

      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        background: #21a67a;
      }
    </style>
  </head>
  <body>
    <main>
      <h1>Test Fun</h1>
      <p>A deliberately tiny web app deployed through Coolify staging.</p>
      <div class="status"><span class="dot" aria-hidden="true"></span>Healthy at ${startedAt}</div>
    </main>
  </body>
</html>`;

const server = http.createServer((request, response) => {
  if (request.url === "/up") {
    response.writeHead(200, { "content-type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ status: "ok", startedAt }));
    return;
  }

  response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  response.end(page);
});

server.listen(port, "0.0.0.0", () => {
  console.log(`test-fun listening on :${port}`);
});
