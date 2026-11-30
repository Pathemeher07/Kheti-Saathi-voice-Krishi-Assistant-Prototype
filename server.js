// Kheti Saathi: dependency-free Node server (Node 18+).
const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");
const DEFAULT_LAT = Number(process.env.DEFAULT_LAT || 21.1458);
const DEFAULT_LON = Number(process.env.DEFAULT_LON || 79.0882);
const MANDI_API_KEY = process.env.MANDI_API_KEY || "";

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon"
};

const SAMPLE_WEATHER = {
  live: false,
  source: "sample",
  today: { e: "🌧️", temp: 31, rain: 70, wind: 12 },
  tom: { e: "☀️", temp: 27, rain: 10, wind: 6 }
};

const SAMPLE_MANDI = {
  source: "sample",
  market: "Indicative demo rates",
  rates: [
    { crop: "Soybean", price: 4650, unit: "₹/quintal", trend: "↑ 1.8%" },
    { crop: "Wheat", price: 2425, unit: "₹/quintal", trend: "→ 0.4%" },
    { crop: "Cotton", price: 7120, unit: "₹/quintal", trend: "↓ 0.7%" }
  ]
};

function icon(rain) {
  return rain >= 50 ? "🌧️" : rain >= 20 ? "⛅" : "☀️";
}

function summarise(hourly, dayOffset, hour) {
  const index = dayOffset * 24 + hour;
  const rain = Math.round(hourly.precipitation_probability[index] ?? 0);
  return {
    e: icon(rain),
    temp: Math.round(hourly.temperature_2m[index]),
    rain,
    wind: Math.round(hourly.wind_speed_10m[index])
  };
}

async function getWeather(lat, lon) {
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
    "&longitude=" + lon +
    "&hourly=temperature_2m,precipitation_probability,wind_speed_10m" +
    "&timezone=auto&forecast_days=2";
  const res = await fetch(url, { signal: AbortSignal.timeout(4000) });
  if (!res.ok) throw new Error("weather http " + res.status);
  const data = await res.json();
  return {
    live: true,
    source: "Open-Meteo",
    today: summarise(data.hourly, 0, 18),
    tom: summarise(data.hourly, 1, 8)
  };
}

async function getMandi() {
  if (!MANDI_API_KEY) return SAMPLE_MANDI;
  const endpoint = new URL("https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070");
  endpoint.searchParams.set("api-key", MANDI_API_KEY);
  endpoint.searchParams.set("format", "json");
  endpoint.searchParams.set("limit", "100");
  const res = await fetch(endpoint, { signal: AbortSignal.timeout(5000) });
  if (!res.ok) throw new Error("mandi http " + res.status);
  const data = await res.json();
  if (!Array.isArray(data.records)) throw new Error("mandi response has no records");

  const aliases = [
    { crop: "Soybean", keys: ["soyabean", "soybean"] },
    { crop: "Wheat", keys: ["wheat"] },
    { crop: "Cotton", keys: ["cotton"] },
    { crop: "Onion", keys: ["onion"] }
  ];
  const rates = aliases.map((item) => {
    const record = data.records.find((row) =>
      item.keys.some((key) => String(row.commodity || "").toLowerCase().includes(key)) &&
      Number.isFinite(Number(row.modal_price))
    );
    if (!record) return null;
    return {
      crop: item.crop,
      price: Number(record.modal_price),
      unit: "₹/quintal",
      trend: "Trend unavailable",
      date: record.arrival_date || ""
    };
  }).filter(Boolean);

  if (!rates.length) throw new Error("mandi response has no supported crop rates");
  return { source: "data.gov.in", market: "Latest reported modal prices", rates };
}

function send(res, code, body, type) {
  res.writeHead(code, { "Content-Type": type, "Cache-Control": "no-store" });
  res.end(body);
}

function serveStatic(req, res) {
  let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (rel === "/") rel = "/index.html";
  const file = path.normalize(path.join(PUBLIC_DIR, rel));
  if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, "Forbidden", "text/plain");
  fs.readFile(file, (err, buf) => {
    if (err) return send(res, 404, "Not found", "text/plain");
    send(res, 200, buf, MIME[path.extname(file)] || "application/octet-stream");
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://x");
  if (url.pathname === "/health") return send(res, 200, "ok", "text/plain");

  if (url.pathname === "/api/weather") {
    const lat = Number(url.searchParams.get("lat") ?? DEFAULT_LAT);
    const lon = Number(url.searchParams.get("lon") ?? DEFAULT_LON);
    if (!(lat >= -90 && lat <= 90 && lon >= -180 && lon <= 180)) {
      return send(res, 400, JSON.stringify({ error: "bad coordinates" }), "application/json; charset=utf-8");
    }
    try {
      return send(res, 200, JSON.stringify(await getWeather(lat, lon)), "application/json; charset=utf-8");
    } catch (error) {
      console.log("weather fallback:", error.message);
      return send(res, 200, JSON.stringify(SAMPLE_WEATHER), "application/json; charset=utf-8");
    }
  }

  if (url.pathname === "/api/mandi") {
    try {
      return send(res, 200, JSON.stringify(await getMandi()), "application/json; charset=utf-8");
    } catch (error) {
      console.log("mandi fallback:", error.message);
      return send(res, 200, JSON.stringify(SAMPLE_MANDI), "application/json; charset=utf-8");
    }
  }

  serveStatic(req, res);
});

server.listen(PORT, () => console.log("Kheti Saathi running on http://localhost:" + PORT));
