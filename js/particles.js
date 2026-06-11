/**
 * Reusable gold-star particle animation.
 *
 * Usage:
 *   initParticles("particles", { count: 180, color: "rgba(255,215,0,0.8)" });
 *
 * @param {string}  canvasId          - id of the <canvas> element
 * @param {Object}  [opts]            - optional overrides
 * @param {number}  [opts.count=180]  - number of particles
 * @param {string}  [opts.color]      - fill colour (CSS)
 */
function initParticles(canvasId, opts) {
  var o = opts || {};
  var count = o.count || 180;
  var color = o.color || "rgba(255,215,0,0.8)";

  var canvas = document.getElementById(canvasId);
  var ctx    = canvas.getContext("2d");
  var particles = [];

  function resize() {
    canvas.width  = innerWidth;
    canvas.height = innerHeight;
  }
  resize();
  addEventListener("resize", resize);

  for (var i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2,
      s: Math.random() * 0.8
    });
  }

  (function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      p.y += p.s;
      if (p.y > canvas.height) {
        p.y = 0;
        p.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(animate);
  })();
}
