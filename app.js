const video = document.getElementById('live-video');
const chatFrame = document.getElementById('chat-frame');
const nickDialog = document.getElementById('nick-dialog');
const nickForm = document.getElementById('nick-form');
const nickInput = document.getElementById('nick-input');

const liveUrl = 'https://test-streams.mux.dev/x36xhzz/x36xhzz.m3u8';
const chatChannel = 'canal-streamer-unico-demo';

function setupVideoPlayer() {
  if (window.Hls && Hls.isSupported()) {
    const hls = new Hls();
    hls.loadSource(liveUrl);
    hls.attachMedia(video);
    return;
  }

  if (video.canPlayType('application/vnd.apple.mpegurl')) {
    video.src = liveUrl;
  }
}

nickDialog.showModal();
nickInput.focus();

nickForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nick = nickInput.value.trim().slice(0, 24);
  if (!nick) return;

  const url = `https://tlk.io/${encodeURIComponent(chatChannel)}?nick=${encodeURIComponent(nick)}`;
  chatFrame.src = url;

  nickDialog.close();
});

setupVideoPlayer();
