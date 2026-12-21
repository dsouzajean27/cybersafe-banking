const app = document.getElementById("app");
const navButtons = document.querySelectorAll("#main-nav button");

// Page registry: page name -> function that draws it
const pages = {
  dashboard: renderDashboard,
  awareness: renderAwarenessPage,
  quiz: renderQuizPage,
  incident: renderIncidentPage,
  playbooks: renderPlaybooksPage,
  simulator: renderSimulatorPage,
  knowledge: renderKnowledgePage
};

function showPage(name) {
  const render = pages[name];
  if (!render) return;

  app.innerHTML = "";
  render();

  navButtons.forEach(function (btn) {
    btn.classList.toggle("active", btn.dataset.page === name);
  });

  window.scrollTo(0, 0);
}

function renderPlaceholder(title) {
  app.innerHTML =
    '<div class="card">' +
    "<h2>" + title + "</h2>" +
    "<p>This section is coming soon.</p>" +
    "</div>";
}

function renderDashboard() {
  // Pick a tip that changes each day
  const dayNumber = Math.floor(Date.now() / 86400000);
  const tip = TIPS[dayNumber % TIPS.length];

  app.innerHTML =
    '<div class="hero">' +
      '<div class="hero-icon">🛡️</div>' +
      "<div>" +
        "<h2>Welcome to CyberSafe Banking!</h2>" +
        "<p>Your go-to resource for cybersecurity awareness, " +
        "guidance and incident support.</p>" +
      "</div>" +
      '<div class="hero-side">✅ Stay informed.<br>Stay vigilant.</div>' +
    "</div>" +

    '<div class="stat-row">' +
      '<div class="stat-card" data-goto="awareness"><span class="stat-icon">📖</span>' +
        "<div><strong>" + AWARENESS.length + "</strong><small>Learning topics</small></div></div>" +
      '<div class="stat-card" data-goto="quiz"><span class="stat-icon">✅</span>' +
        "<div><strong>" + QUIZZES.length + "</strong><small>Quizzes available</small></div></div>" +
      '<div class="stat-card" data-goto="incident"><span class="stat-icon">🚨</span>' +
        "<div><strong>" + INCIDENTS.length + "</strong><small>Incident categories</small></div></div>" +
      '<div class="stat-card" data-goto="playbooks"><span class="stat-icon">📘</span>' +
        "<div><strong>" + PLAYBOOKS.length + "</strong><small>Response playbooks</small></div></div>" +
    "</div>" +

    '<div class="card" style="border-color: var(--danger);">' +
    "<h3>Something just happened?</h3>" +
    "<p>Get step-by-step help right now.</p>" +
    '<button class="btn" data-goto="incident">Get incident guidance</button>' +
    "</div>" +

    '<div class="card-grid">' +
      '<div class="card">' +
        "<h3>Cybersecurity Awareness</h3>" +
        "<p>Learn about phishing, passwords, USB risks and more.</p>" +
        '<button class="btn" data-goto="awareness">Open</button>' +
      "</div>" +
      '<div class="card">' +
        "<h3>Knowledge Assessment</h3>" +
        "<p>Test what you know with short quizzes.</p>" +
        '<button class="btn" data-goto="quiz">Open</button>' +
      "</div>" +
      '<div class="card">' +
        "<h3>Phishing Simulator</h3>" +
        "<p>Practise spotting fake emails.</p>" +
        '<button class="btn" data-goto="simulator">Open</button>' +
      "</div>" +
      '<div class="card">' +
        "<h3>Response Playbooks</h3>" +
        "<p>Browse response steps for common incidents.</p>" +
        '<button class="btn" data-goto="playbooks">Open</button>' +
      "</div>" +
      '<div class="card">' +
        "<h3>Knowledge Base</h3>" +
        "<p>Search FAQs and reporting guidance.</p>" +
        '<button class="btn" data-goto="knowledge">Open</button>' +
      "</div>" +
    "</div>" +

    '<div class="card">' +
    "<h3>Security tip of the day</h3>" +
    "<p>" + tip + "</p>" +
    "</div>";

  // Make the buttons on the cards work
  app.querySelectorAll("[data-goto]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showPage(btn.dataset.goto);
    });
  });
}

// Make the top navigation work
navButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    showPage(btn.dataset.page);
  });
});

// Show the dashboard when the app first loads
showPage("dashboard");