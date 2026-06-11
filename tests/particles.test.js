const {
  createParticles,
  resizeCanvas,
  updateParticle,
  drawParticle,
  animateFrame,
} = require('../src/particles');

describe('createParticles', () => {
  test('creates the correct number of particles', () => {
    const ps = createParticles(50, 800, 600);
    expect(ps).toHaveLength(50);
  });

  test('each particle has required properties', () => {
    const ps = createParticles(5, 800, 600);
    ps.forEach(p => {
      expect(p).toHaveProperty('x');
      expect(p).toHaveProperty('y');
      expect(p).toHaveProperty('r');
      expect(p).toHaveProperty('s');
    });
  });

  test('particle positions are within canvas bounds', () => {
    const width = 800;
    const height = 600;
    const ps = createParticles(100, width, height);
    ps.forEach(p => {
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.x).toBeLessThanOrEqual(width);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeLessThanOrEqual(height);
    });
  });

  test('particle radius is between 0 and 2', () => {
    const ps = createParticles(100, 800, 600);
    ps.forEach(p => {
      expect(p.r).toBeGreaterThanOrEqual(0);
      expect(p.r).toBeLessThanOrEqual(2);
    });
  });

  test('particle speed is between 0 and 0.8', () => {
    const ps = createParticles(100, 800, 600);
    ps.forEach(p => {
      expect(p.s).toBeGreaterThanOrEqual(0);
      expect(p.s).toBeLessThanOrEqual(0.8);
    });
  });

  test('returns empty array when count is 0', () => {
    expect(createParticles(0, 800, 600)).toEqual([]);
  });

  test('throws on negative count', () => {
    expect(() => createParticles(-1, 800, 600)).toThrow('count must be non-negative');
  });

  test('throws when width or height is non-positive', () => {
    expect(() => createParticles(1, 0, 600)).toThrow('width and height must be positive');
    expect(() => createParticles(1, 800, 0)).toThrow('width and height must be positive');
  });
});

describe('resizeCanvas', () => {
  test('sets canvas dimensions to window inner size', () => {
    const canvas = { width: 0, height: 0 };

    Object.defineProperty(window, 'innerWidth', { value: 1024, writable: true });
    Object.defineProperty(window, 'innerHeight', { value: 768, writable: true });

    resizeCanvas(canvas);

    expect(canvas.width).toBe(1024);
    expect(canvas.height).toBe(768);
  });
});

describe('updateParticle', () => {
  test('moves particle downward by its speed', () => {
    const p = { x: 100, y: 50, r: 1, s: 0.5 };
    updateParticle(p, 800, 600);
    expect(p.y).toBe(50.5);
  });

  test('wraps particle to top when it falls past canvas height', () => {
    const p = { x: 100, y: 600, r: 1, s: 1 };
    updateParticle(p, 800, 600);
    expect(p.y).toBe(0);
    expect(p.x).toBeGreaterThanOrEqual(0);
    expect(p.x).toBeLessThanOrEqual(800);
  });

  test('does not wrap when particle is still within bounds', () => {
    const p = { x: 100, y: 300, r: 1, s: 0.5 };
    const origX = p.x;
    updateParticle(p, 800, 600);
    expect(p.y).toBe(300.5);
    expect(p.x).toBe(origX);
  });

  test('returns the mutated particle', () => {
    const p = { x: 10, y: 20, r: 1, s: 0.1 };
    const result = updateParticle(p, 800, 600);
    expect(result).toBe(p);
  });
});

describe('drawParticle', () => {
  test('calls canvas context drawing methods', () => {
    const ctx = {
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      fillStyle: '',
    };
    const p = { x: 10, y: 20, r: 1.5, s: 0.5 };

    drawParticle(ctx, p);

    expect(ctx.beginPath).toHaveBeenCalledTimes(1);
    expect(ctx.arc).toHaveBeenCalledWith(10, 20, 1.5, 0, Math.PI * 2);
    expect(ctx.fillStyle).toBe('rgba(255,215,0,0.8)');
    expect(ctx.fill).toHaveBeenCalledTimes(1);
  });
});

describe('animateFrame', () => {
  test('clears canvas and processes all particles', () => {
    const ctx = {
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      fillStyle: '',
    };
    const particles = [
      { x: 10, y: 20, r: 1, s: 0.5 },
      { x: 30, y: 40, r: 2, s: 0.3 },
    ];

    animateFrame(ctx, particles, 800, 600);

    expect(ctx.clearRect).toHaveBeenCalledWith(0, 0, 800, 600);
    expect(ctx.beginPath).toHaveBeenCalledTimes(2);
    expect(ctx.arc).toHaveBeenCalledTimes(2);
    expect(ctx.fill).toHaveBeenCalledTimes(2);
  });

  test('updates particle positions during frame', () => {
    const ctx = {
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      fillStyle: '',
    };
    const p = { x: 10, y: 100, r: 1, s: 2 };
    animateFrame(ctx, [p], 800, 600);
    expect(p.y).toBe(102);
  });

  test('handles empty particle array', () => {
    const ctx = {
      clearRect: jest.fn(),
      beginPath: jest.fn(),
      arc: jest.fn(),
      fill: jest.fn(),
      fillStyle: '',
    };
    animateFrame(ctx, [], 800, 600);
    expect(ctx.clearRect).toHaveBeenCalledTimes(1);
    expect(ctx.beginPath).not.toHaveBeenCalled();
  });
});
