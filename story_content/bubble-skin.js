(function () {
  if (window.__safetyWalkBubbleSkin) return;
  window.__safetyWalkBubbleSkin = true;

  var STROKE = "#f5c400";
  var STROKE_WIDTH = "3";

  function numbers(text) {
    return (String(text || "").match(/-?\d*\.?\d+(?:[eE][+-]?\d+)?/g) || []).map(Number);
  }

  function points(d) {
    var pts = [];
    var re = /([MLCZmlcz])([^MLCZmlcz]*)/g;
    var match;
    while ((match = re.exec(d))) {
      var cmd = match[1].toUpperCase();
      if (cmd !== "M" && cmd !== "L" && cmd !== "C") continue;
      var vals = numbers(match[2]);
      for (var i = 0; i < vals.length - 1; i += 2) pts.push([vals[i], vals[i + 1]]);
    }
    return pts;
  }

  function outlier(values, side) {
    if (values.length < 5) return 0;
    var sorted = values.slice().sort(function (a, b) { return a - b; });
    if (side === "max") return sorted[sorted.length - 1] - sorted[sorted.length - 4];
    return sorted[3] - sorted[0];
  }

  function hasTail(d) {
    var pts = points(d);
    if (pts.length < 8) return false;
    var xs = pts.map(function (p) { return p[0]; });
    var ys = pts.map(function (p) { return p[1]; });
    return Math.max(
      outlier(ys, "min"),
      outlier(ys, "max"),
      outlier(xs, "min"),
      outlier(xs, "max")
    ) >= 6;
  }

  function isSpeechBubble(path) {
    var fill = String(path.getAttribute("fill") || "").toUpperCase();
    var stroke = String(path.getAttribute("stroke") || "").toUpperCase();
    var d = path.getAttribute("d") || "";
    if (fill !== "#FFFFFF" && fill !== "#FFF") return false;
    if (stroke !== "#385D8A" && stroke !== "#F5C400") return false;
    if (d.indexOf("C") === -1) return false;
    return hasTail(d);
  }

  function restyle(root) {
    var scope = root && root.querySelectorAll ? root : document;
    var paths = scope.querySelectorAll("path");
    for (var i = 0; i < paths.length; i++) {
      var path = paths[i];
      if (!isSpeechBubble(path)) continue;
      if (path.getAttribute("stroke") !== STROKE) path.setAttribute("stroke", STROKE);
      if (path.getAttribute("stroke-width") !== STROKE_WIDTH) path.setAttribute("stroke-width", STROKE_WIDTH);
    }
  }

  function start() {
    restyle(document);
    setInterval(function () { restyle(document); }, 300);
    if (window.MutationObserver) {
      var observer = new MutationObserver(function () { restyle(document); });
      observer.observe(document.documentElement, { childList: true, subtree: true });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
