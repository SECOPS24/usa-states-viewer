const http = require("http");

const PORT = process.env.PORT || 3000;

const STATES = [
  { name: "California", capital: "Sacramento", nickname: "The Golden State" },
  { name: "Texas", capital: "Austin", nickname: "The Lone Star State" },
  { name: "Florida", capital: "Tallahassee", nickname: "The Sunshine State" },
  { name: "New York", capital: "Albany", nickname: "The Empire State" },
  { name: "Illinois", capital: "Springfield", nickname: "The Prairie State" },
  { name: "Ohio", capital: "Columbus", nickname: "The Buckeye State" },
  { name: "Georgia", capital: "Atlanta", nickname: "The Peach State" },
  { name: "Washington", capital: "Olympia", nickname: "The Evergreen State" },
  { name: "Colorado", capital: "Denver", nickname: "The Centennial State" },
  { name: "Nevada", capital: "Carson City", nickname: "The Silver State" },
];

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function page() {
  const cards = STATES.map(
    (s) => `
    <article class="card">
      <h2>${escapeHtml(s.name)}</h2>
      <p><strong>Capital:</strong> ${escapeHtml(s.capital)}</p>
      <p class="nick">${escapeHtml(s.nickname)}</p>
    </article>`
  ).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>USA States Viewer</title>
  <style>
    body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f4f6fa; color: #1d2433; }
    h1 { text-align: center; margin: 0 0 24px; }
    .grid { display: grid; gap: 16px; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); max-width: 1100px; margin: 0 auto; }
    .card { background: #fff; border-radius: 10px; padding: 16px 20px; box-shadow: 0 2px 6px rgba(0,0,0,0.08); }
    .card h2 { margin: 0 0 8px; font-size: 1.2rem; }
    .card p { margin: 4px 0; }
    .nick { color: #5a6478; font-style: italic; }
  </style>
</head>
<body>
  <h1>10 States of the USA</h1>
  <main class="grid">${cards}
  </main>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({ status: "ok" }));
  }
  if (req.url === "/" || req.url === "/index.html") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(page());
  }
  res.writeHead(404, { "Content-Type": "text/plain" });
  res.end("Not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`USA States Viewer running on http://localhost:${PORT}`);
});
