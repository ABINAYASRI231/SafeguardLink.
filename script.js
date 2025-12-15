/* LOGIN */
function login() {
  const user = document.getElementById("username").value.trim();
  if (!user) return alert("Enter username");
  localStorage.setItem("safeguardUser", user);
  showApp();
}

function showApp() {
  document.getElementById("loginScreen").style.display = "none";
  document.getElementById("appScreen").classList.remove("hidden");
}

function logout() {
  localStorage.clear();
  location.reload();
}

if (localStorage.getItem("safeguardUser")) showApp();

/* ANALYSIS */
function analyze() {
  const input = document.getElementById("linkInput").value.toLowerCase();
  if (!input) return;

  let risk = 0;
  const analysis = [];

  if (input.startsWith("https")) {
    analysis.push({ label: "Protocol", value: "HTTPS (Secure)", status: "safe" });
  } else {
    analysis.push({ label: "Protocol", value: "HTTP (Not Secure)", status: "risk" });
    risk += 20;
  }

  if (/\d{1,3}(\.\d{1,3}){3}/.test(input)) {
    analysis.push({ label: "IP Address Usage", value: "IP-based URL", status: "risk" });
    risk += 25;
  } else {
    analysis.push({ label: "IP Address Usage", value: "Domain-based URL", status: "safe" });
  }

  if (/bit\.ly|tinyurl|t\.co/.test(input)) {
    analysis.push({ label: "URL Shortener", value: "Detected", status: "risk" });
    risk += 25;
  } else {
    analysis.push({ label: "URL Shortener", value: "Not Detected", status: "safe" });
  }

  const keywords = ["free", "urgent", "verify", "otp", "click"];
  const found = keywords.filter(k => input.includes(k));
  if (found.length) {
    analysis.push({ label: "Suspicious Keywords", value: found.join(", "), status: "risk" });
    risk += 30;
  } else {
    analysis.push({ label: "Suspicious Keywords", value: "None", status: "safe" });
  }

  if (risk > 100) risk = 100;
  const safe = 100 - risk;

  document.getElementById("riskPercent").innerText = risk + "%";
  document.getElementById("safePercent").innerText = safe + "%";
  document.getElementById("finalStatus").innerText =
    risk >= 70 ? "High Risk ⚠️" : risk >= 40 ? "Medium Risk ⚠️" : "Safe";

  renderAnalysis(analysis);
  saveHistory(input);
  loadHistory();
}

/* RENDER */
function renderAnalysis(data) {
  const grid = document.getElementById("analysisGrid");
  grid.innerHTML = "";

  data.forEach(item => {
    const card = document.createElement("div");
    card.className = `analysis-card ${item.status}`;
    card.innerHTML = `<h4>${item.label}</h4><p>${item.value}</p>`;
    grid.appendChild(card);
  });
}

/* HISTORY */
function saveHistory(link) {
  const history = JSON.parse(localStorage.getItem("safeguardHistory")) || [];
  history.unshift({ link, time: new Date().toLocaleString() });
  localStorage.setItem("safeguardHistory", JSON.stringify(history));
}

function loadHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  const history = JSON.parse(localStorage.getItem("safeguardHistory")) || [];

  history.forEach(h => {
    const div = document.createElement("div");
    div.className = "history-item";
    div.innerHTML = `<strong>Link:</strong> ${h.link}<br><small>${h.time}</small>`;
    list.appendChild(div);
  });
}

function clearHistory() {
  if (confirm("Delete all history?")) {
    localStorage.removeItem("safeguardHistory");
    loadHistory();
  }
}

loadHistory();
