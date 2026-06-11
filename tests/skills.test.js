const { animateSkillBars } = require('../src/skills');

jest.useFakeTimers();

function buildSkillsDOM(widths) {
  const container = document.createElement('div');
  widths.forEach(w => {
    const bar = document.createElement('div');
    bar.className = 'skill-bar';
    const span = document.createElement('span');
    span.dataset.width = w;
    span.style.width = '0';
    bar.appendChild(span);
    container.appendChild(bar);
  });
  return container;
}

describe('animateSkillBars', () => {
  afterEach(() => jest.clearAllTimers());

  test('sets width on all skill bars after default delay', () => {
    const container = buildSkillsDOM(['90%', '80%', '95%']);
    animateSkillBars(container);

    const spans = container.querySelectorAll('.skill-bar span');
    spans.forEach(s => expect(s.style.width).toBe('0px'));

    jest.advanceTimersByTime(500);

    expect(spans[0].style.width).toBe('90%');
    expect(spans[1].style.width).toBe('80%');
    expect(spans[2].style.width).toBe('95%');
  });

  test('respects custom delay', () => {
    const container = buildSkillsDOM(['50%']);
    animateSkillBars(container, 1000);

    const span = container.querySelector('.skill-bar span');
    jest.advanceTimersByTime(500);
    expect(span.style.width).toBe('0px');

    jest.advanceTimersByTime(500);
    expect(span.style.width).toBe('50%');
  });

  test('skips bars without data-width attribute', () => {
    const container = document.createElement('div');
    const bar = document.createElement('div');
    bar.className = 'skill-bar';
    const span = document.createElement('span');
    span.style.width = '0';
    bar.appendChild(span);
    container.appendChild(bar);

    const timers = animateSkillBars(container);
    jest.advanceTimersByTime(500);

    expect(span.style.width).toBe('0px');
    expect(timers).toHaveLength(0);
  });

  test('returns timer ids for all scheduled animations', () => {
    const container = buildSkillsDOM(['90%', '80%', '95%', '100%', '95%']);
    const timers = animateSkillBars(container);
    expect(timers).toHaveLength(5);
    timers.forEach(id => expect(typeof id).toBe('number'));
  });

  test('handles empty container gracefully', () => {
    const container = document.createElement('div');
    const timers = animateSkillBars(container);
    expect(timers).toHaveLength(0);
  });

  test('handles zero delay', () => {
    const container = buildSkillsDOM(['75%']);
    animateSkillBars(container, 0);

    jest.advanceTimersByTime(0);
    const span = container.querySelector('.skill-bar span');
    expect(span.style.width).toBe('75%');
  });

  test('throws on negative delay', () => {
    const container = buildSkillsDOM(['50%']);
    expect(() => animateSkillBars(container, -1)).toThrow('delay must be non-negative');
  });

  test('handles 100% width correctly', () => {
    const container = buildSkillsDOM(['100%']);
    animateSkillBars(container);
    jest.advanceTimersByTime(500);

    const span = container.querySelector('.skill-bar span');
    expect(span.style.width).toBe('100%');
  });
});
