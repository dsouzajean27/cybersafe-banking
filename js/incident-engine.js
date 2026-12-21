// Checks that every "next" points to a node that exists.
// Problems are listed in the browser console.
let incidentPath = [];
function validateIncidents() {
  INCIDENTS.forEach(function (inc) {
    if (!inc.nodes[inc.startNode]) {
      console.warn('[Incident check] "' + inc.id + '": startNode "' + inc.startNode + '" does not exist');
    }
    Object.keys(inc.nodes).forEach(function (nodeId) {
      const node = inc.nodes[nodeId];
      if (node.type === "question") {
        node.options.forEach(function (opt) {
          if (!inc.nodes[opt.next]) {
            console.warn('[Incident check] "' + inc.id + '": node "' + nodeId + '" points to missing node "' + opt.next + '"');
          }
        });
      }
    });
  });
}

// Page 1: list of incident categories
function renderIncidentPage() {
  let html =
    '<div class="card">' +
    "<h2>Incident Guidance</h2>" +
    "<p>Select the situation that best matches what happened.</p>" +
    "</div>" +
    '<div class="card-grid">';

  INCIDENTS.forEach(function (inc) {
    html +=
      '<div class="card">' +
      "<h3>" + inc.icon + " " + inc.title + "</h3>" +
      "<p>" + inc.description + "</p>" +
      '<button class="btn" data-incident="' + inc.id + '">Start</button>' +
      "</div>";
  });

  html += "</div>";
  app.innerHTML = html;

  app.querySelectorAll("[data-incident]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const inc = INCIDENTS.find(function (i) { return i.id === btn.dataset.incident; });
      incidentPath = [];
      renderNode(inc, inc.startNode);
    });
  });
}

// Page 2: shows one node (a question or an outcome)
function renderNode(incident, nodeId) {
  const node = incident.nodes[nodeId];

  if (!node) {
    app.innerHTML =
      '<div class="card">' +
      "<h2>" + incident.title + "</h2>" +
      "<p>This part of the guidance has not been written yet.</p>" +
      '<button class="btn btn-outline" id="btn-back-list">Back to incident list</button>' +
      "</div>";
    document.getElementById("btn-back-list").addEventListener("click", renderIncidentPage);
    return;
  }

  if (node.type === "question") {
    renderQuestion(incident, node);
  } else {
    renderOutcome(incident, node);
  }
}

function renderQuestion(incident, node) {
  let html =
    '<div class="card">' +
    "<h2>" + incident.icon + " " + incident.title + "</h2>" +
    "<h3>" + node.text + "</h3>";

  node.options.forEach(function (opt, index) {
    html +=
      '<p><button class="btn btn-outline" data-option="' + index + '">' +
      opt.label + "</button></p>";
  });

  html +=
    '<p><button class="btn" id="btn-back-list">Back to incident list</button></p>' +
    "</div>";

  app.innerHTML = html;

  app.querySelectorAll("[data-option]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      const chosen = node.options[btn.dataset.option];
      incidentPath.push({ q: node.text, a: chosen.label });
      renderNode(incident, chosen.next);
    });
  });
  document.getElementById("btn-back-list").addEventListener("click", renderIncidentPage);
}

function renderIconList(items, icon) {
  let out = '<ul class="icon-list">';
  items.forEach(function (item) {
    out += "<li><span>" + icon + "</span> " + item + "</li>";
  });
  return out + "</ul>";
}

function renderOutcome(incident, node) {
  const levels = {
    low:    { icon: "🟢", label: "Low severity",    note: "Report it, but this is not an emergency." },
    medium: { icon: "🟠", label: "Medium severity", note: "Act now and report as soon as you can." },
    high:   { icon: "🔴", label: "High severity",   note: "Act immediately. Every minute counts." }
  };
  const sev = levels[node.severity] ? node.severity : "low";
  const info = levels[sev];

  // Severity banner
  let html =
    '<div class="out-hero sev-' + sev + '">' +
      '<div class="out-hero-icon">' + info.icon + "</div>" +
      "<div>" +
        '<span class="sev-pill">' + info.label + "</span>" +
        "<h2>" + node.classification + "</h2>" +
        "<p>" + info.note + "</p>" +
      "</div>" +
    "</div>";

  if (node.escalate) {
    html +=
      '<div class="escalate-strip">🚨 <strong>Escalate immediately:</strong> ' +
      "contact the authorised security team now.</div>";
  }

  // Your path (flow diagram of the answers given)
  if (incidentPath.length > 0) {
    html += '<div class="card"><h3>🧭 Your path</h3><div class="path-flow">';
    incidentPath.forEach(function (step) {
      html +=
        '<div class="path-step"><small>' + step.q + "</small>" +
        "<strong>" + step.a + "</strong></div>" +
        '<div class="path-arrow">➜</div>';
    });
    html +=
      '<div class="path-step path-end"><small>Result</small>' +
      "<strong>" + node.classification + "</strong></div>" +
      "</div></div>";
  }

  // Immediate actions as a numbered flowchart
  html += '<div class="card"><h3>⚡ Do this first</h3><div class="flow">';
  node.immediateActions.forEach(function (action, i) {
    html +=
      '<div class="flow-step"><span class="flow-num">' + (i + 1) + "</span>" +
      "<p>" + action + "</p></div>";
    if (i < node.immediateActions.length - 1) {
      html += '<div class="flow-arrow">⬇</div>';
    }
  });
  html += "</div></div>";

  // Do and Don't side by side
  html +=
    '<div class="two-col">' +
      '<div class="do-card"><h3>✅ Do</h3>' + renderIconList(node.dos, "✔") + "</div>" +
      '<div class="dont-card"><h3>🚫 Don\'t</h3>' + renderIconList(node.donts, "✖") + "</div>" +
    "</div>";

  // Reporting checklist with tick boxes
  html +=
    '<div class="card"><h3>📋 Get these ready before you report</h3>' +
    "<p>Tick each one as you note it down.</p>";
  node.reportChecklist.forEach(function (item) {
    html += '<label class="check-item"><input type="checkbox" class="rc"> <span>' + item + "</span></label>";
  });
  html +=
    '<div class="check-progress"><div class="check-bar" id="check-bar"></div></div>' +
    '<small id="check-count">0 of ' + node.reportChecklist.length + " ready</small>" +
    "</div>";

  // Buttons
  html += "<p>";
  if (node.playbookId) {
    html += '<button class="btn" id="btn-playbook">View full playbook</button> ';
  }
  html +=
    '<button class="btn btn-outline" id="btn-restart">Start over</button> ' +
    '<button class="btn btn-outline" id="btn-back-list">Back to incident list</button>' +
    "</p>";

  app.innerHTML = html;

  // Checklist progress bar
  const boxes = app.querySelectorAll(".rc");
  boxes.forEach(function (box) {
    box.addEventListener("change", function () {
      const done = app.querySelectorAll(".rc:checked").length;
      document.getElementById("check-bar").style.width = (done / boxes.length * 100) + "%";
      document.getElementById("check-count").textContent = done + " of " + boxes.length + " ready";
    });
  });

  if (node.playbookId) {
    document.getElementById("btn-playbook").addEventListener("click", function () {
      showPage("playbooks");
      renderPlaybook(node.playbookId);
    });
  }
  document.getElementById("btn-restart").addEventListener("click", function () {
    incidentPath = [];
    renderNode(incident, incident.startNode);
  });
  document.getElementById("btn-back-list").addEventListener("click", renderIncidentPage);
}

// Playbooks page: list of playbooks
function renderPlaybooksPage() {
  let html =
    '<div class="card">' +
    "<h2>Response Playbooks</h2>" +
    "<p>Step-by-step response guidance for common incidents.</p>" +
    "</div>" +
    '<div class="card-grid">';

  PLAYBOOKS.forEach(function (pb) {
    html +=
      '<div class="card">' +
      "<h3>" + pb.icon + " " + pb.title + "</h3>" +
      "<p>" + pb.summary + "</p>" +
      '<button class="btn" data-playbook="' + pb.id + '">Open</button>' +
      "</div>";
  });

  html += "</div>";
  app.innerHTML = html;

  app.querySelectorAll("[data-playbook]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderPlaybook(btn.dataset.playbook);
    });
  });
}

// Playbooks page: one playbook in detail
function renderPlaybook(id) {
  const pb = PLAYBOOKS.find(function (p) { return p.id === id; });

  if (!pb) {
    app.innerHTML =
      '<div class="card">' +
      "<h2>Playbook not found</h2>" +
      '<button class="btn btn-outline" id="btn-back-playbooks">Back to playbooks</button>' +
      "</div>";
    document.getElementById("btn-back-playbooks").addEventListener("click", renderPlaybooksPage);
    return;
  }

  let html =
    '<div class="card">' +
    "<h2>" + pb.icon + " " + pb.title + "</h2>" +
    "<p>" + pb.summary + "</p>" +
    "</div>";

  pb.steps.forEach(function (step, index) {
    html +=
      '<div class="card">' +
      "<h3>Step " + (index + 1) + ": " + step.title + "</h3>" +
      "<p>" + step.detail + "</p>" +
      "</div>";
  });

  html +=
    '<div class="card" style="border-color: var(--danger);">' +
    '<strong style="color: var(--danger);">Escalation:</strong> ' +
    pb.escalation +
    "</div>" +
    '<p><button class="btn btn-outline" id="btn-back-playbooks">Back to playbooks</button></p>';

  app.innerHTML = html;
  document.getElementById("btn-back-playbooks").addEventListener("click", renderPlaybooksPage);
}

// Awareness page: list of topics
function renderAwarenessPage() {
  let html =
    '<div class="card">' +
    "<h2>Cybersecurity Awareness</h2>" +
    "<p>Learn how to recognise and avoid common cyber threats.</p>" +
    "</div>" +
    '<div class="card-grid">';

  AWARENESS.forEach(function (topic) {
    html +=
      '<div class="card">' +
      "<h3>" + topic.icon + " " + topic.title + "</h3>" +
      "<p>" + topic.summary + "</p>" +
      '<button class="btn" data-topic="' + topic.id + '">Read</button>' +
      "</div>";
  });

  html += "</div>";
  app.innerHTML = html;

  app.querySelectorAll("[data-topic]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      renderAwarenessTopic(btn.dataset.topic);
    });
  });
}

// Awareness page: one topic in detail
function renderAwarenessTopic(id) {
  const topic = AWARENESS.find(function (t) { return t.id === id; });

  if (!topic) {
    app.innerHTML =
      '<div class="card">' +
      "<h2>Topic not found</h2>" +
      '<button class="btn btn-outline" id="btn-back-awareness">Back to topics</button>' +
      "</div>";
    document.getElementById("btn-back-awareness").addEventListener("click", renderAwarenessPage);
    return;
  }

  let html =
    '<div class="card">' +
    "<h2>" + topic.icon + " " + topic.title + "</h2>" +
    "<p>" + topic.summary + "</p>" +
    "</div>";

  topic.sections.forEach(function (section) {
    html += '<div class="card"><h3>' + section.heading + "</h3>";
    if (section.text) {
      html += "<p>" + section.text + "</p>";
    }
    if (section.list) {
      html += renderList(section.list);
    }
    html += "</div>";
  });

  html +=
    '<p><button class="btn btn-outline" id="btn-back-awareness">Back to topics</button></p>';

  app.innerHTML = html;
  document.getElementById("btn-back-awareness").addEventListener("click", renderAwarenessPage);
}

// Quiz: remembers the quiz in progress
let quizState = null;

// Quiz page: list of quiz categories
function renderQuizPage() {
  quizState = null;

  let html =
    '<div class="card">' +
    "<h2>Knowledge Assessment</h2>" +
    "<p>Choose a topic and test what you know.</p>" +
    "</div>" +
    '<div class="card-grid">';

  QUIZZES.forEach(function (quiz) {
    html +=
      '<div class="card">' +
      "<h3>" + quiz.icon + " " + quiz.title + "</h3>" +
      "<p>" + quiz.summary + " (" + quiz.questions.length + " questions)</p>" +
      '<button class="btn" data-quiz="' + quiz.id + '">Start quiz</button>' +
      "</div>";
  });

  html += "</div>";
  app.innerHTML = html;

  app.querySelectorAll("[data-quiz]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      startQuiz(btn.dataset.quiz);
    });
  });
}

function startQuiz(id) {
  const quiz = QUIZZES.find(function (q) { return q.id === id; });
  quizState = { quiz: quiz, index: 0, score: 0, missed: [] };
  renderQuizQuestion();
}

// Quiz page: one question
function renderQuizQuestion() {
  const quiz = quizState.quiz;
  const q = quiz.questions[quizState.index];

  let html =
    '<div class="card">' +
    "<p><strong>" + quiz.title + "</strong> &middot; Question " +
    (quizState.index + 1) + " of " + quiz.questions.length + "</p>" +
    "<h3>" + q.text + "</h3>";

  q.options.forEach(function (opt, i) {
    html +=
      '<button class="btn btn-outline quiz-option" data-answer="' + i + '">' +
      opt + "</button>";
  });

  html += '<div id="quiz-feedback"></div></div>';
  app.innerHTML = html;

  app.querySelectorAll("[data-answer]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      answerQuestion(Number(btn.dataset.answer));
    });
  });
}

// Quiz page: check the answer and show feedback
function answerQuestion(chosen) {
  const q = quizState.quiz.questions[quizState.index];
  const isLast = quizState.index === quizState.quiz.questions.length - 1;

  app.querySelectorAll("[data-answer]").forEach(function (btn, i) {
    btn.disabled = true;
    if (i === q.correct) {
      btn.classList.add("correct");
    } else if (i === chosen) {
      btn.classList.add("wrong");
    }
  });

  if (chosen === q.correct) {
    quizState.score++;
  } else {
    quizState.missed.push(q.topic);
  }

  const verdict = chosen === q.correct
    ? '<strong style="color: var(--success);">Correct.</strong> '
    : '<strong style="color: var(--danger);">Not quite.</strong> ';

  document.getElementById("quiz-feedback").innerHTML =
    "<p>" + verdict + q.explanation + "</p>" +
    '<button class="btn" id="btn-next">' +
    (isLast ? "See results" : "Next question") + "</button>";

  document.getElementById("btn-next").addEventListener("click", function () {
    if (isLast) {
      renderQuizResult();
    } else {
      quizState.index++;
      renderQuizQuestion();
    }
  });
}

// Quiz page: final score and topics to revisit
function renderQuizResult() {
  const total = quizState.quiz.questions.length;
  const score = quizState.score;
  const percent = Math.round((score / total) * 100);

  let message;
  if (percent === 100) {
    message = "Excellent. You got every question right.";
  } else if (percent >= 60) {
    message = "Good work. A little revision will make you even stronger.";
  } else {
    message = "Worth another look. Read the topic below and try again.";
  }

  let html =
    '<div class="card">' +
    "<h2>Quiz complete</h2>" +
    "<h3>" + score + " / " + total + " (" + percent + "%)</h3>" +
    "<p>" + message + "</p>" +
    "</div>";

  // Topics to revisit (no duplicates)
  const topics = quizState.missed.filter(function (t, i, arr) {
    return arr.indexOf(t) === i;
  });

  if (topics.length > 0) {
    html += '<div class="card"><h3>Topics to revisit</h3>';
    topics.forEach(function (id) {
      const topic = AWARENESS.find(function (t) { return t.id === id; });
      if (topic) {
        html +=
          '<p><button class="btn btn-outline" data-revisit="' + id + '">' +
          topic.icon + " " + topic.title + "</button></p>";
      }
    });
    html += "</div>";
  }

  html +=
    '<p><button class="btn" id="btn-retry">Retry quiz</button> ' +
    '<button class="btn btn-outline" id="btn-back-quizzes">Back to quizzes</button></p>';

  app.innerHTML = html;

  app.querySelectorAll("[data-revisit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      showPage("awareness");
      renderAwarenessTopic(btn.dataset.revisit);
    });
  });

  const quizId = quizState.quiz.id;
  document.getElementById("btn-retry").addEventListener("click", function () {
    startQuiz(quizId);
  });
  document.getElementById("btn-back-quizzes").addEventListener("click", renderQuizPage);
}

// Simulator: remembers progress
let simState = null;

function renderSimulatorPage() {
  simState = { index: 0, correct: 0 };
  renderSimEmail();
}

// Simulator: show one email
function renderSimEmail() {
  const em = SIMULATOR[simState.index];

  let html =
    '<div class="card">' +
    "<p><strong>Phishing Simulator</strong> &middot; Email " +
    (simState.index + 1) + " of " + SIMULATOR.length + "</p>" +
    "<p>Click every part of the email that looks suspicious. " +
    "If the email looks safe, select nothing.</p>" +
    "</div>" +
    '<div class="sim-email">';

  em.parts.forEach(function (part, i) {
    html +=
      '<button class="sim-part" data-part="' + i + '">' +
      "<strong>" + part.label + ":</strong> " + part.text +
      "</button>";
  });

  html +=
    "</div>" +
    '<p><button class="btn" id="btn-sim-check">Check my answer</button></p>' +
    '<div id="sim-feedback"></div>';

  app.innerHTML = html;

  app.querySelectorAll(".sim-part").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.classList.toggle("selected");
    });
  });
  document.getElementById("btn-sim-check").addEventListener("click", checkSimEmail);
}

// Simulator: check the selections and show feedback
function checkSimEmail() {
  const em = SIMULATOR[simState.index];
  const isLast = simState.index === SIMULATOR.length - 1;
  const buttons = app.querySelectorAll(".sim-part");
  let allCorrect = true;
  let reasons = "";

  buttons.forEach(function (btn, i) {
    const part = em.parts[i];
    const selected = btn.classList.contains("selected");

    if (part.suspicious && selected) {
      btn.classList.add("hit");
    } else if (part.suspicious && !selected) {
      btn.classList.add("missed");
      allCorrect = false;
    } else if (!part.suspicious && selected) {
      btn.classList.add("false-alarm");
      allCorrect = false;
    }

    if (part.suspicious) {
      reasons += "<li><strong>" + part.label + ":</strong> " + part.reason + "</li>";
    }
    btn.disabled = true;
  });

  if (allCorrect) {
    simState.correct++;
  }

  let html =
    '<div class="card">' +
    (allCorrect
      ? '<strong style="color: var(--success);">Correct.</strong>'
      : '<strong style="color: var(--danger);">Not quite.</strong>') +
    "<p>Green = suspicious part you found. Orange = suspicious part you missed. Red = safe part you flagged.</p>";

  if (reasons) {
    html += "<h3>Warning signs in this email</h3><ul>" + reasons + "</ul>";
  } else {
    html += "<p>" + em.legitNote + "</p>";
  }

  html +=
    '<button class="btn" id="btn-sim-next">' +
    (isLast ? "See results" : "Next email") + "</button></div>";

  document.getElementById("sim-feedback").innerHTML = html;
  document.getElementById("btn-sim-check").disabled = true;

  document.getElementById("btn-sim-next").addEventListener("click", function () {
    if (isLast) {
      renderSimResult();
    } else {
      simState.index++;
      renderSimEmail();
    }
  });
}

// Simulator: final result
function renderSimResult() {
  const total = SIMULATOR.length;
  app.innerHTML =
    '<div class="card">' +
    "<h2>Simulator complete</h2>" +
    "<h3>" + simState.correct + " / " + total + " emails correct</h3>" +
    "<p>Remember: check the sender address, look for urgency, and never trust " +
    "unexpected requests for passwords, payments or secrecy.</p>" +
    "</div>" +
    '<p><button class="btn" id="btn-sim-retry">Try again</button> ' +
    '<button class="btn btn-outline" id="btn-sim-awareness">Read about phishing</button></p>';

  document.getElementById("btn-sim-retry").addEventListener("click", renderSimulatorPage);
  document.getElementById("btn-sim-awareness").addEventListener("click", function () {
    showPage("awareness");
    renderAwarenessTopic("phishing");
  });
}

// Knowledge Base page: search box plus FAQ list
function renderKnowledgePage() {
  app.innerHTML =
    '<div class="card">' +
    "<h2>Knowledge Base</h2>" +
    "<p>Search frequently asked questions and reporting guidance.</p>" +
    '<input type="text" id="kb-search" class="search-box" ' +
    'placeholder="Search, e.g. password, USB, report" aria-label="Search knowledge base">' +
    "</div>" +
    '<div id="kb-results"></div>';

  drawKnowledgeResults("");

  document.getElementById("kb-search").addEventListener("input", function (e) {
    drawKnowledgeResults(e.target.value);
  });
}

// Knowledge Base: draw the entries that match the search text
function drawKnowledgeResults(query) {
  const q = query.trim().toLowerCase();

  const matches = KNOWLEDGE.filter(function (item) {
    return (
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
    );
  });

  let html = "";

  if (matches.length === 0) {
    html = '<div class="card"><p>No results found. Try a different word.</p></div>';
  } else {
    matches.forEach(function (item) {
      html +=
        '<details class="card faq-item">' +
        "<summary><strong>" + item.question + "</strong> " +
        '<span class="faq-tag">' + item.category + "</span></summary>" +
        "<p>" + item.answer + "</p>" +
        "</details>";
    });
  }

  document.getElementById("kb-results").innerHTML = html;
}

validateIncidents();