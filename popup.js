const list = document.getElementById("list");
const refreshBtn = document.getElementById("refresh");

let currentMode = "counts"; // or "submissions"

function formatTimestamp(ts) {
  const date = new Date(ts);
  return date.toLocaleString();
}

function renderList(items, emptyMessage) {
  list.innerHTML = "";

  if (!items || items.length === 0) {
    list.innerHTML = `<li>${emptyMessage}</li>`;
    return;
  }

  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function loadCounts() {
  chrome.runtime.sendMessage({ action: "getSiteCounts" }, (response) => {
    if (response && response.counts) {
      const counts = response.counts;
      const domains = Object.keys(counts);
      const items = domains.map(domain => `${domain} × ${counts[domain].counts}`);
      renderList(items, "No sites tracked yet.");
    } else {
      renderList([], "No data received.");
    }
  });
}

function loadSubmissions() {
  chrome.runtime.sendMessage({ action: "getSubmissions" }, (response) => {
    if (response && response.submissions?.length > 0) {
      const items = response.submissions.map(item => `${item.url} @ ${formatTimestamp(item.timestamp)}`);
      renderList(items, "No recent submissions.");
    } else {
      renderList([], "No recent submissions.");
    }
  });
}

refreshBtn.addEventListener("click", () => {
  if (currentMode === "counts") {
    loadCounts();
  } else {
    loadSubmissions();
  }
});

// Optional: toggle mode via keyboard or button
document.addEventListener("keydown", (e) => {
  if (e.key === "s") {
    currentMode = "submissions";
    loadSubmissions();
  } else if (e.key === "c") {
    currentMode = "counts";
    loadCounts();
  }
});

// Load default mode on open
loadCounts();