/* --- Music Player Toggle --- */
(function () {
  var music = document.getElementById("music");
  var btn   = document.getElementById("musicBtn");
  var icon  = btn.querySelector("i");

  btn.onclick = function () {
    if (music.paused) {
      music.play();
      icon.className = "fas fa-pause";
    } else {
      music.pause();
      icon.className = "fas fa-play";
    }
  };
})();

/* --- Skill Bar Animation --- */
document.querySelectorAll(".skill-bar span").forEach(function (el) {
  setTimeout(function () {
    el.style.width = el.dataset.width;
  }, 500);
});

/* --- Particle Canvas --- */
initParticles("particles");
