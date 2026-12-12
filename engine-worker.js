/* Worker same-origin para inicializar Stockfish 19 Lite Single-Threaded. */
const params = new URLSearchParams(self.location.search);
const scriptUrl = params.get("src") || "https://cdn.jsdelivr.net/npm/stockfish@19.0.2/bin/stockfish-19-lite-single.js";
const baseUrl = new URL(".", scriptUrl).href;
self.Module = { locateFile: (path) => new URL(path, baseUrl).href };
importScripts(scriptUrl);
