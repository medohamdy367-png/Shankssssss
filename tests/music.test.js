const { createMusicPlayer } = require('../src/music');

function makeAudio(paused) {
  return {
    paused,
    play: jest.fn(function () { this.paused = false; }),
    pause: jest.fn(function () { this.paused = true; }),
  };
}

function makeButton() {
  const icon = document.createElement('i');
  icon.className = 'fas fa-play';
  const btn = document.createElement('button');
  btn.appendChild(icon);
  return { btn, icon };
}

describe('createMusicPlayer', () => {
  test('throws when audioEl is missing', () => {
    const { btn } = makeButton();
    expect(() => createMusicPlayer(null, btn)).toThrow('audioEl and buttonEl are required');
  });

  test('throws when buttonEl is missing', () => {
    expect(() => createMusicPlayer(makeAudio(true), null)).toThrow('audioEl and buttonEl are required');
  });

  test('throws when button has no icon element', () => {
    const btn = document.createElement('button');
    expect(() => createMusicPlayer(makeAudio(true), btn)).toThrow('Button must contain an <i> icon element');
  });

  test('plays audio and sets pause icon when toggled from paused', () => {
    const audio = makeAudio(true);
    const { btn, icon } = makeButton();
    const player = createMusicPlayer(audio, btn);

    player.toggle();

    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(audio.pause).not.toHaveBeenCalled();
    expect(icon.className).toBe('fas fa-pause');
  });

  test('pauses audio and sets play icon when toggled from playing', () => {
    const audio = makeAudio(false);
    const { btn, icon } = makeButton();
    icon.className = 'fas fa-pause';
    const player = createMusicPlayer(audio, btn);

    player.toggle();

    expect(audio.pause).toHaveBeenCalledTimes(1);
    expect(audio.play).not.toHaveBeenCalled();
    expect(icon.className).toBe('fas fa-play');
  });

  test('toggling twice returns to original state', () => {
    const audio = makeAudio(true);
    const { btn, icon } = makeButton();
    const player = createMusicPlayer(audio, btn);

    player.toggle();
    expect(icon.className).toBe('fas fa-pause');

    player.toggle();
    expect(icon.className).toBe('fas fa-play');
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(audio.pause).toHaveBeenCalledTimes(1);
  });

  test('registers onclick handler on button', () => {
    const audio = makeAudio(true);
    const { btn } = makeButton();
    createMusicPlayer(audio, btn);

    expect(typeof btn.onclick).toBe('function');
  });

  test('onclick handler triggers toggle behaviour', () => {
    const audio = makeAudio(true);
    const { btn, icon } = makeButton();
    createMusicPlayer(audio, btn);

    btn.onclick();
    expect(audio.play).toHaveBeenCalledTimes(1);
    expect(icon.className).toBe('fas fa-pause');
  });
});
