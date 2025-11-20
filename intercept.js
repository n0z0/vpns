(function () {
  const originalFetch = window.fetch;
  window.fetch = function (...args) {
    try {
      const [url, options] = args;
      const body = options?.body;
      const method = options?.method || "GET";

      chrome.runtime.sendMessage({
        jsRequest: {
          type: "fetch",
          url,
          method,
          body: typeof body === "string" ? body : JSON.stringify(body),
          timestamp: new Date().toISOString()
        }
      });
    } catch (err) {
      console.error("Fetch hook error:", err);
    }
    return originalFetch.apply(this, args);
  };
})();