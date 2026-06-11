/**
 * Particle system module.
 *
 * Creates and animates falling star-like particles on a canvas.
 */

function createParticles(count, width, height) {
  if (count < 0) throw new RangeError('count must be non-negative');
  if (width <= 0 || height <= 0) throw new RangeError('width and height must be positive');

  const particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2,
      s: Math.random() * 0.8,
    });
  }
  return particles;
}

function resizeCanvas(canvas) {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function updateParticle(particle, canvasWidth, canvasHeight) {
  particle.y += particle.s;
  if (particle.y > canvasHeight) {
    particle.y = 0;
    particle.x = Math.random() * canvasWidth;
  }
  return particle;
}

function drawParticle(ctx, particle) {
  ctx.beginPath();
  ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,215,0,0.8)';
  ctx.fill();
}

function animateFrame(ctx, particles, canvasWidth, canvasHeight) {
  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  particles.forEach(p => {
    drawParticle(ctx, p);
    updateParticle(p, canvasWidth, canvasHeight);
  });
}

module.exports = {
  createParticles,
  resizeCanvas,
  updateParticle,
  drawParticle,
  animateFrame,
};
