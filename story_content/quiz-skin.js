(function () {
  if (window.__safetyWalkQuizSkin) return;
  window.__safetyWalkQuizSkin = true;

  var QUIZZES = [
    {
      number: 1,
      questionId: "6dXn45CYaWX",
      rectId: "6nkmc1af0My",
      scrollId: "6RZjixkeXPg",
      question: "A water spill sits where people and forklifts cross paths during a busy shift. It could cause a slip or traffic conflict if ignored. What risk level fits this condition?",
      choices: [
        { id: "5yFVNRDoUTr", label: "High risk" },
        { id: "611kjnMLqPZ", label: "Medium risk" },
        { id: "6oaRSXVK6Ae", label: "Low risk" },
        { id: "6lZDAS3hZlt", label: "Safe" }
      ]
    },
    {
      number: 2,
      questionId: "6YIQbPjVzUv",
      rectId: "6LnAJtLc0Ns",
      scrollId: "6IqjOPgfXRM",
      question: "A moderate hazard has been identified on a walkway. Which response should be used?",
      choices: [
        { id: "6oFHkNRRqbI", label: "Mark and clear" },
        { id: "6RnWwGtXLrz", label: "Log and monitor" },
        { id: "5ZLQ2ah9OK9", label: "Isolate and escalate" },
        { id: "6kXfCW4y7Ys", label: "Stop work and evacuate" }
      ]
    },
    {
      number: 3,
      questionId: "5pQ7KzOyd2C",
      rectId: "6Qp5f2xjedK",
      scrollId: "6HuNxwg7ajV",
      question: "Which response is used when a high-risk condition requires controlling access while maintenance or a lead determines the appropriate follow-up?",
      choices: [
        { id: "6Xbs7kDdEGb", label: "Isolate and escalate" },
        { id: "5kx4HDlfReP", label: "Mark and clear" },
        { id: "6TMzYCIHlbf", label: "Log and monitor" },
        { id: "6f2H2Fdv4Zv", label: "Stop work and evacuate" }
      ]
    },
    {
      number: 4,
      questionId: "5bNaKAVzg7W",
      rectId: "6JzafwGBOXl",
      scrollId: "6N58v82EoFB",
      question: "When a high risk hazard is identified, what must be done?",
      choices: [
        { id: "5oY5Nps9Wqj", label: "Stop work right now" },
        { id: "6MZFA7sRGKc", label: "Log it and keep checking it" },
        { id: "6q0rSBG7TAC", label: "Leave it until tomorrow" },
        { id: "63KHQvlMPgL", label: "Wait until the area is less busy" }
      ]
    },
    {
      number: 5,
      questionId: "5huPiConx2K",
      rectId: "6Meq2Dewg2v",
      scrollId: "6bLhomp69nN",
      question: "Which description identifies a low-risk condition?",
      longChoices: true,
      choices: [
        { id: "5saXdgvFrHq", label: "A condition that is minor, controlled, and unlikely to cause harm at the moment" },
        { id: "5ihD1A1JGXg", label: "A condition that could cause a slip, trip, or traffic conflict if left alone today" },
        { id: "6CxsqPAgg0G", label: "A condition that could cause severe injury, electric shock, or a crushing collapse at any second" },
        { id: "5xX5ilLXFxd", label: "A condition that appears harmless but has not yet been checked for hidden hazards" }
      ]
    }
  ];

  var FEEDBACK = [
    { quiz: 1, statusId: "6RV0PKZln7y", copyId: "6eqdVyC1mZG", continueId: "6HkzUDpZiCu", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6RV0PKZln7y", "6eqdVyC1mZG", "6HkzUDpZiCu"] },
    { quiz: 1, statusId: "6QqIkVipoCp", copyId: "5ZyWkGicGp9", continueId: "5oGyh8aLrxH", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6QqIkVipoCp", "5ZyWkGicGp9", "5oGyh8aLrxH"] },
    { quiz: 1, statusId: "6VZ2b1tYElL", copyId: "5XE9OZR766l", continueId: "6EDTDsVoW7t", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6VZ2b1tYElL", "5XE9OZR766l", "6EDTDsVoW7t"] },
    { quiz: 1, statusId: "6lPxnvnTIik", copyId: "5uzcITqrdnl", continueId: "5tdYwJMlbFB", hideIds: ["5mewLlHORot", "63OnlFMyJnD", "5deSe0Huhez", "6W7IkchC0Jj", "6lPxnvnTIik", "5uzcITqrdnl", "5tdYwJMlbFB"] },
    { quiz: 2, statusId: "6ZQXwvKPlfn", copyId: "6ldibnWdCl9", continueId: "6cJfhTrRYvR", hideIds: ["5mewLlHORot", "63OnlFMyJnD", "5deSe0Huhez", "6W7IkchC0Jj", "6ZQXwvKPlfn", "6ldibnWdCl9", "6cJfhTrRYvR"] },
    { quiz: 2, statusId: "6L4t1K745ml", copyId: "65q2FV3Raml", continueId: "6dmb2rS8Yi4", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6L4t1K745ml", "65q2FV3Raml", "6dmb2rS8Yi4"] },
    { quiz: 2, statusId: "5VqkMySGJgS", copyId: "5hd5A6Fu9z3", continueId: "6ATUJSNFO3K", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "5VqkMySGJgS", "5hd5A6Fu9z3", "6ATUJSNFO3K"] },
    { quiz: 2, statusId: "6Qqi2kJhUHf", copyId: "6B5f7p0nRu5", continueId: "5zcpsCrs4So", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6Qqi2kJhUHf", "6B5f7p0nRu5", "5zcpsCrs4So"] },
    { quiz: 3, statusId: "63Gd8QEKc9F", copyId: "6WYjtYB36vx", continueId: "6qNAIoRRmlf", hideIds: ["5mewLlHORot", "63OnlFMyJnD", "5deSe0Huhez", "6W7IkchC0Jj", "63Gd8QEKc9F", "6WYjtYB36vx", "6qNAIoRRmlf"] },
    { quiz: 3, statusId: "5hJuffbuSsd", copyId: "6j97Wd3JTZm", continueId: "6Le3J3Mi5Ob", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "5hJuffbuSsd", "6j97Wd3JTZm", "6Le3J3Mi5Ob"] },
    { quiz: 3, statusId: "6HpP1rCfXL7", copyId: "6AKI9z0jTyZ", continueId: "5pa9gt6h7MM", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6HpP1rCfXL7", "6AKI9z0jTyZ", "5pa9gt6h7MM"] },
    { quiz: 3, statusId: "6IEc4j3H2Zq", copyId: "5s6BGAioQz7", continueId: "5ZrJgnPv15t", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6IEc4j3H2Zq", "5s6BGAioQz7", "5ZrJgnPv15t"] },
    { quiz: 4, statusId: "6fgkqQB8yTw", copyId: "681w294SPlU", continueId: "61BEZOqnSGQ", hideIds: ["5mewLlHORot", "63OnlFMyJnD", "5deSe0Huhez", "6W7IkchC0Jj", "6fgkqQB8yTw", "681w294SPlU", "61BEZOqnSGQ"] },
    { quiz: 4, statusId: "6eq9wz9whe8", copyId: "6aAuymOKYVM", continueId: "5mEYVrdKgQc", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "6eq9wz9whe8", "6aAuymOKYVM", "5mEYVrdKgQc"] },
    { quiz: 4, statusId: "5r7hiGrnu6x", copyId: "6Ld1CXxFu1w", continueId: "5wHvZavCU1v", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "5r7hiGrnu6x", "6Ld1CXxFu1w", "5wHvZavCU1v"] },
    { quiz: 4, statusId: "64mSE3a2NTw", copyId: "5fcCet8gLrC", continueId: "5e5ZTDqdSoq", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "64mSE3a2NTw", "5fcCet8gLrC", "5e5ZTDqdSoq"] },
    { quiz: 5, statusId: "6nvEBn7PLHv", copyId: "6hawcQVZbWV", continueId: "68qw9JUwSbH", hideIds: ["5mewLlHORot", "63OnlFMyJnD", "5deSe0Huhez", "6W7IkchC0Jj", "6nvEBn7PLHv", "6hawcQVZbWV", "68qw9JUwSbH"] },
    { quiz: 5, statusId: "61qhgQyaSr7", copyId: "6Bi3OKTV2Hn", continueId: "6k85td3WR5y", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "61qhgQyaSr7", "6Bi3OKTV2Hn", "6k85td3WR5y"] },
    { quiz: 5, statusId: "5ocLTSpYxZj", copyId: "6DZHmduH7iJ", continueId: "5kJ3ZuPVfSo", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "5ocLTSpYxZj", "6DZHmduH7iJ", "5kJ3ZuPVfSo"] },
    { quiz: 5, statusId: "5wkUahDp5rA", copyId: "6ofAujLrwD1", continueId: "60YQp83677V", hideIds: ["5mewLlHORot", "64f5tM7wAtz", "5WcSYfSCUGY", "5pJIWxtR4t9", "5wkUahDp5rA", "6ofAujLrwD1", "60YQp83677V"] }
  ];

  var RESULTS_KEY = "safetyWalkQuizResults";
  var SCORE_SEEN_KEY = "safetyWalkScoreSeen";
  var selectedByQuiz = {};
  var overlay = null;
  var lastRenderKey = "";

  function player() {
    try {
      return typeof GetPlayer === "function" ? GetPlayer() : null;
    } catch (err) {
      return null;
    }
  }

  function hideObject(id) {
    var p = player();
    if (!p || !id) return;
    try {
      var obj = p.object(id);
      if (!obj) return;
      obj.alpha = 0;
      obj.opacity = 0;
    } catch (err) {}
  }

  function showObject(id) {
    var p = player();
    if (!p || !id) return;
    try {
      var obj = p.object(id);
      if (!obj) return;
      obj.alpha = 100;
      obj.opacity = 100;
    } catch (err) {}
  }

  function acc(id) {
    return document.getElementById("acc-" + id);
  }

  function accText(id) {
    var el = acc(id);
    return el ? String(el.textContent || "").replace(/\s+/g, " ").trim() : "";
  }

  function isVisibleAcc(id) {
    var el = acc(id);
    if (!el) return false;
    var rect = el.getBoundingClientRect();
    return rect.width > 2 && rect.height > 2;
  }

  function currentQuiz() {
    for (var i = 0; i < QUIZZES.length; i++) {
      var quiz = QUIZZES[i];
      if (acc(quiz.questionId) || acc(quiz.choices[0].id) || acc(quiz.rectId)) {
        return quiz;
      }
    }
    return null;
  }

  function isThankYouSlide() {
    var label = document.getElementById("slide-label");
    if (label && /thank you/i.test(label.textContent || "")) return true;
    return !!(acc("6mVuURb5MHI") || acc("62Kgz1r7Daq"));
  }

  function readResults() {
    try {
      return JSON.parse(sessionStorage.getItem(RESULTS_KEY) || "{}") || {};
    } catch (err) {
      return {};
    }
  }

  function writeResults(results) {
    try {
      sessionStorage.setItem(RESULTS_KEY, JSON.stringify(results));
    } catch (err) {}
  }

  var Q1_CORRECT_ID = "611kjnMLqPZ";

  function q1ChoiceId(quiz) {
    return selectedChoice(quiz) || selectedByQuiz[quiz.questionId] || "";
  }

  function q1IsCorrect(quiz) {
    return q1ChoiceId(quiz) === Q1_CORRECT_ID;
  }

  function recordFeedback(feedback, quiz) {
    if (!feedback) return;
    var status = accText(feedback.statusId).toLowerCase();
    if (quiz && quiz.number === 1) {
      status = q1IsCorrect(quiz) ? "correct" : "incorrect";
    }
    if (status !== "correct" && status !== "incorrect") return;
    var results = readResults();
    results[String(feedback.quiz)] = status === "correct";
    writeResults(results);
    try {
      sessionStorage.removeItem(SCORE_SEEN_KEY);
    } catch (err) {}
  }

  function scoreSummary() {
    var results = readResults();
    var correct = 0;
    var answered = 0;
    for (var i = 1; i <= 5; i++) {
      if (Object.prototype.hasOwnProperty.call(results, String(i))) {
        answered += 1;
        if (results[String(i)]) correct += 1;
      }
    }
    return {
      correct: correct,
      answered: answered,
      total: 5,
      percent: Math.round((correct / 5) * 100)
    };
  }

  function scoreSeen() {
    try {
      return sessionStorage.getItem(SCORE_SEEN_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function markScoreSeen() {
    try {
      sessionStorage.setItem(SCORE_SEEN_KEY, "1");
    } catch (err) {}
  }

  function currentFeedback() {
    for (var i = 0; i < FEEDBACK.length; i++) {
      var item = FEEDBACK[i];
      if (isVisibleAcc(item.statusId) || isVisibleAcc(item.copyId) || isVisibleAcc(item.continueId)) {
        return item;
      }
    }
    return null;
  }

  function slideHost() {
    return document.getElementById("slide") || document.getElementById("slide-window");
  }

  function fitOverlayToSlide() {
    var host = slideHost();
    if (!overlay || !host) return;
    var width = host.clientWidth;
    var height = host.clientHeight;
    if (!width || !height) return;
    overlay.classList.toggle("sw-quiz-compact", width < 700 || height < 420);
  }

  function ensureOverlay() {
    var host = slideHost();
    if (!host) return null;
    host.classList.add("sw-quiz-active");
    document.body.classList.add("sw-quiz-page");
    if (overlay && overlay.parentNode !== host) {
      host.appendChild(overlay);
    }
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "sw-quiz-skin";
      overlay.setAttribute("aria-live", "polite");
      host.appendChild(overlay);
    }
    bindOverlayEvents();
    fitOverlayToSlide();
    return overlay;
  }

  function removeOverlay() {
    var host = slideHost();
    if (host) {
      host.classList.remove("sw-quiz-active");
      host.classList.remove("sw-quiz-feedback");
      host.classList.remove("sw-quiz-score-active");
    }
    document.body.classList.remove("sw-quiz-page");
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    lastRenderKey = "";
  }

  function orderedChoices(quiz) {
    return quiz.choices.slice().sort(function (a, b) {
      var aEl = acc(a.id);
      var bEl = acc(b.id);
      var aTop = aEl ? aEl.getBoundingClientRect().top : 0;
      var bTop = bEl ? bEl.getBoundingClientRect().top : 0;
      if (aTop === bTop) return 0;
      if (!aEl) return 1;
      if (!bEl) return -1;
      return aTop - bTop;
    });
  }

  function selectedChoice(quiz) {
    for (var i = 0; i < quiz.choices.length; i++) {
      var input = acc(quiz.choices[i].id);
      if (input && (input.checked || input.getAttribute("aria-checked") === "true")) {
        return quiz.choices[i].id;
      }
      try {
        var obj = player() && player().object(quiz.choices[i].id);
        if (obj && String(obj.state || "").indexOf("Selected") !== -1) {
          return quiz.choices[i].id;
        }
      } catch (err) {}
    }
    return selectedByQuiz[quiz.questionId] || "";
  }

  function selectChoice(choiceId) {
    var input = acc(choiceId);
    if (input) {
      input.click();
      input.checked = true;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    }
  }

  function submitQuiz() {
    var btn = document.getElementById("submit");
    if (btn && !btn.disabled) btn.click();
  }

  function continueFeedback(item) {
    var nodes = document.querySelectorAll("[id^='acc-']");
    for (var i = 0; i < nodes.length; i++) {
      var text = String(nodes[i].textContent || "").replace(/\s+/g, " ").trim();
      if (text === "Continue") {
        nodes[i].click();
        break;
      }
    }
    try {
      var obj = player() && player().object(item.continueId);
      if (obj && typeof obj.click === "function") obj.click();
    } catch (err) {}
  }

  function hideQuizArt(quiz) {
    hideObject(quiz.rectId);
    hideObject(quiz.questionId);
    hideObject(quiz.scrollId);
    hideObject("5YP5dAESo5E");
    hideObject("6HaOSp9u2ly");
    quiz.choices.forEach(function (choice) {
      hideObject(choice.id);
    });
  }

  function hideFeedbackArt(item) {
    item.hideIds.forEach(hideObject);
  }

  function renderQuiz(quiz, feedback) {
    var root = ensureOverlay();
    if (!root) return;

    var selected = selectedChoice(quiz);
    var submitBtn = document.getElementById("submit");
    var submitted = !!(submitBtn && submitBtn.disabled) || !!feedback;
    var renderKey = [
      quiz.questionId,
      selected,
      submitted ? "1" : "0",
      feedback ? feedback.statusId : "",
      feedback ? accText(feedback.copyId) : "",
      orderedChoices(quiz).map(function (c) { return c.id; }).join(",")
    ].join("|");

    hideQuizArt(quiz);
    var host = slideHost();
    if (host) host.classList.toggle("sw-quiz-feedback", !!feedback);
    if (feedback) {
      hideFeedbackArt(feedback);
      recordFeedback(feedback, quiz);
    }
    if (renderKey === lastRenderKey && root.childNodes.length) return;
    lastRenderKey = renderKey;

    var choices = orderedChoices(quiz);
    var choiceHtml = choices.map(function (choice) {
      var isSelected = choice.id === selected;
      return (
        '<button type="button" class="sw-quiz-choice' + (isSelected ? " is-selected" : "") + '" data-choice="' + choice.id + '"' +
        (submitted ? " disabled" : "") + ">" +
        '<span class="sw-quiz-choice-mark" aria-hidden="true"></span>' +
        "<span>" + choice.label + "</span>" +
        "</button>"
      );
    }).join("");

    var feedbackHtml = "";
    if (feedback) {
      var status = accText(feedback.statusId) || "Feedback";
      var copy = accText(feedback.copyId);
      if (quiz.number === 1) {
        var q1Correct = q1IsCorrect(quiz);
        status = q1Correct ? "Correct" : "Incorrect";
        if (q1Correct) {
          copy = "Medium risk is the correct answer. A wet floor where people and forklifts cross paths can cause a slip or a traffic conflict if it is left alone during the shift.";
        } else {
          copy = "The correct answer is Medium risk." + (copy ? " " + copy : "");
        }
      }
      var statusClass = status.toLowerCase() === "correct" ? "is-correct" : "is-incorrect";
      feedbackHtml =
        '<div class="sw-quiz-feedback">' +
          '<div class="sw-quiz-feedback-card">' +
            '<div class="sw-quiz-feedback-head ' + statusClass + '">' +
              '<p class="sw-quiz-feedback-status">' + status + "</p>" +
            "</div>" +
            '<p class="sw-quiz-feedback-copy">' + copy + "</p>" +
            '<div class="sw-quiz-feedback-actions">' +
              '<button type="button" class="sw-quiz-continue">Continue</button>' +
            "</div>" +
          "</div>" +
        "</div>";
    }

    root.innerHTML =
      '<div class="sw-quiz-fit">' +
        '<div class="sw-quiz-stage">' +
          '<div class="sw-quiz-banner">' +
            '<p class="sw-quiz-kicker">Quiz · Safety check</p>' +
            "<h2>Question " + quiz.number + " of 5</h2>" +
            '<div class="sw-quiz-rule"></div>' +
          "</div>" +
          '<div class="sw-quiz-body">' +
            '<div class="sw-quiz-question">' + quiz.question + "</div>" +
            '<div class="sw-quiz-choices' + (quiz.longChoices ? " sw-long" : "") + '">' + choiceHtml + "</div>" +
          "</div>" +
          '<div class="sw-quiz-actions">' +
            '<button type="button" class="sw-quiz-submit"' + (!selected || submitted ? " disabled" : "") + ">Submit</button>" +
          "</div>" +
        "</div>" +
        feedbackHtml +
      "</div>";
    fitOverlayToSlide();
  }

  function showThankYouArt() {
    showObject("5YP5dAESo5E");
    showObject("6HaOSp9u2ly");
    showObject("6mVuURb5MHI");
  }

  function renderScore() {
    var root = ensureOverlay();
    if (!root) return;
    var host = slideHost();
    if (host) {
      host.classList.remove("sw-quiz-feedback");
      host.classList.add("sw-quiz-score-active");
    }

    var score = scoreSummary();
    var renderKey = "score|" + score.correct + "|" + score.answered;
    if (renderKey === lastRenderKey && root.childNodes.length) return;
    lastRenderKey = renderKey;

    root.innerHTML =
      '<div class="sw-quiz-fit">' +
        '<div class="sw-quiz-stage sw-quiz-score">' +
          '<div class="sw-quiz-banner">' +
            '<p class="sw-quiz-kicker">Quiz · Safety check</p>' +
            "<h2>Your score</h2>" +
            '<div class="sw-quiz-rule"></div>' +
          "</div>" +
          '<div class="sw-quiz-score-card">' +
            '<p class="sw-quiz-score-value">' + score.correct + " / " + score.total + "</p>" +
            '<p class="sw-quiz-score-percent">' + score.percent + "%</p>" +
            '<p class="sw-quiz-score-copy">You answered ' + score.correct + " of " + score.total + " questions correctly.</p>" +
          "</div>" +
          '<div class="sw-quiz-actions">' +
            '<button type="button" class="sw-quiz-continue sw-quiz-score-continue">Continue</button>' +
          "</div>" +
        "</div>" +
      "</div>";
    fitOverlayToSlide();
  }

  function bindOverlayEvents() {
    if (!overlay || overlay.getAttribute("data-bound") === "1") return;
    overlay.setAttribute("data-bound", "1");
    overlay.addEventListener("click", function (event) {
      var target = event.target;
      if (target && target.nodeType === 3) target = target.parentNode;
      if (!target || !target.closest) return;

      var scoreContinue = target.closest(".sw-quiz-score-continue");
      if (scoreContinue) {
        markScoreSeen();
        lastRenderKey = "";
        removeOverlay();
        showThankYouArt();
        return;
      }

      var quiz = currentQuiz();
      if (!quiz) return;
      var choiceBtn = target.closest(".sw-quiz-choice");
      if (choiceBtn && !choiceBtn.disabled) {
        var choiceId = choiceBtn.getAttribute("data-choice");
        selectedByQuiz[quiz.questionId] = choiceId;
        selectChoice(choiceId);
        lastRenderKey = "";
        tick();
        return;
      }
      var submitBtn = target.closest(".sw-quiz-submit");
      if (submitBtn && !submitBtn.disabled) {
        if (!selectedChoice(quiz) && selectedByQuiz[quiz.questionId]) {
          selectChoice(selectedByQuiz[quiz.questionId]);
        }
        submitQuiz();
        lastRenderKey = "";
        setTimeout(tick, 80);
        return;
      }
      var continueBtn = target.closest(".sw-quiz-continue");
      var feedback = currentFeedback();
      if (continueBtn && feedback) {
        continueFeedback(feedback);
        lastRenderKey = "";
        setTimeout(tick, 80);
      }
    });
  }

  function tick() {
    var quiz = currentQuiz();
    if (quiz) {
      renderQuiz(quiz, currentFeedback());
      fitOverlayToSlide();
      return;
    }
    if (isThankYouSlide() && !scoreSeen() && scoreSummary().answered > 0) {
      renderScore();
      return;
    }
    if (overlay) removeOverlay();
    if (isThankYouSlide()) showThankYouArt();
  }

  function start() {
    tick();
    setInterval(tick, 250);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
