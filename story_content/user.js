window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
var jumpToSlide = player.jumpToSlide;
var jumpToScene = player.jumpToScene;
var jumpToNextSlide = player.jumpToNextSlide;
var jumpToPreviousSlide = player.jumpToPreviousSlide;
var replayTimeline = player.replayTimeline;
var showLayer = player.showLayer;
var hideLayer = player.hideLayer;
var pauseTimeline = player.pauseTimeline;
var resumeTimeline = player.resumeTimeline;
var seekTimeline = player.seekTimeline;
};

(function loadSafetyWalkQuizSkin() {
  if (window.__safetyWalkQuizSkinLoader) return;
  window.__safetyWalkQuizSkinLoader = true;

  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "story_content/quiz-skin.css?v=20270101q6";
  document.head.appendChild(css);

  function injectScript() {
    if (window.__safetyWalkQuizSkin) return;
    var script = document.createElement("script");
    script.src = "story_content/quiz-skin.js?v=20270101q6";
    (document.body || document.documentElement).appendChild(script);
  }

  function injectBubbleSkin() {
    if (window.__safetyWalkBubbleSkin) return;
    var script = document.createElement("script");
    script.src = "story_content/bubble-skin.js?v=20270101b1";
    (document.body || document.documentElement).appendChild(script);
  }

  if (document.body) {
    injectScript();
    injectBubbleSkin();
  } else {
    document.addEventListener("DOMContentLoaded", function () {
      injectScript();
      injectBubbleSkin();
    });
  }
})();
