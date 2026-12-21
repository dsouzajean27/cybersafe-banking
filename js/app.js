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
  app.innerHTML =
    '<div class="card">' +
    "<h2>Welcome to CyberSafe Banking</h2>" +
    "<p>Learn how to spot cyber threats, test your knowledge, " +
    "and find out what to do if something goes wrong.</p>" +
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
        "<h3>Incident Guidance</h3>" +
        "<p>Not sure what happened? Get step-by-step help.</p>" +
        '<button class="btn" data-goto="incident">Open</button>' +
      "</div>" +
      '<div class="card">' +
        "<h3>Response Playbooks</h3>" +
        "<p>Browse response steps for common incidents.</p>" +
        '<button class="btn" data-goto="playbooks">Open</button>' +
      "</div>" +
    "</div>" +

    '<div class="card">' +
    "<h3>Security tip</h3>" +
    "<p>Never share your password or OTP with anyone, " +
    "even if they claim to be from IT support.</p>" +
    "</div>";

  // Make the "Open" buttons on the cards work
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