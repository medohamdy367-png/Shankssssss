/**
 * Music player toggle module.
 *
 * Manages play/pause state and keeps the button icon in sync.
 */

function createMusicPlayer(audioEl, buttonEl) {
  if (!audioEl || !buttonEl) {
    throw new Error('audioEl and buttonEl are required');
  }

  const iconEl = buttonEl.querySelector('i');
  if (!iconEl) {
    throw new Error('Button must contain an <i> icon element');
  }

  function toggle() {
    if (audioEl.paused) {
      audioEl.play();
      iconEl.className = 'fas fa-pause';
    } else {
      audioEl.pause();
      iconEl.className = 'fas fa-play';
    }
  }

  buttonEl.onclick = toggle;

  return { toggle };
}

module.exports = { createMusicPlayer };
