/**
 * Skill bar animation module.
 *
 * Reads `data-width` from each `.skill-bar span` and applies it
 * as an inline width after a short delay so the CSS transition fires.
 */

function animateSkillBars(container, delay) {
  if (delay === undefined) delay = 500;
  if (delay < 0) throw new RangeError('delay must be non-negative');

  const bars = container.querySelectorAll('.skill-bar span');
  const timers = [];

  bars.forEach(bar => {
    const target = bar.dataset.width;
    if (target) {
      const id = setTimeout(() => {
        bar.style.width = target;
      }, delay);
      timers.push(id);
    }
  });

  return timers;
}

module.exports = { animateSkillBars };
