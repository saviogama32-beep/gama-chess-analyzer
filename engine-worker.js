
/* Stockfish local */
const scriptUrl = new URL("./stockfish-19-lite-single.js", self.location.href).href;
const baseUrl = new URL(".", scriptUrl).href;

self.Module = {
  locateFile: (path) => new URL(path, baseUrl).href
};

importScripts(scriptUrl);

