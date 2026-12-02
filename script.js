
// Select video and custom controls
const video = document.getElementById('video');
const play = document.getElementById('play');
const stop = document.getElementById('stop');
const progress = document.getElementById('progress');
const timestamp = document.getElementById('timestamp');
const centerPlay = document.getElementById('center-play');

// Play and pause video
function toggleVideoStatus() {
  if (video.paused || video.ended) {
    video.play().catch(error => {
      console.error('Playback error:', error);
    });
  } else {
    video.pause();
  }
}

// Update play and pause icons
function updatePlayIcon() {
  if (video.paused || video.ended) {
    play.innerHTML = '<i class="fa fa-play fa-2x"></i>';
    centerPlay.style.display = 'flex';
  } else {
    play.innerHTML = '<i class="fa fa-pause fa-2x"></i>';
    centerPlay.style.display = 'none';
  }
}

// Stop and reset video
function stopVideo() {
  video.pause();
  video.currentTime = 0;
  progress.value = 0;
  timestamp.textContent = '00:00';
}

// Update progress bar and timestamp
function updateProgress() {
  if (Number.isFinite(video.duration) && video.duration > 0) {
    progress.value = (video.currentTime / video.duration) * 100;
  }

  const minutes = String(
    Math.floor(video.currentTime / 60)
  ).padStart(2, '0');

  const seconds = String(
    Math.floor(video.currentTime % 60)
  ).padStart(2, '0');

  timestamp.textContent = `${minutes}:${seconds}`;
}

// Move to a different part of the video
function setVideoProgress() {
  if (Number.isFinite(video.duration) && video.duration > 0) {
    video.currentTime = (Number(progress.value) / 100) * video.duration;
  }
}

// Detect video loading errors
video.addEventListener('error', () => {
  console.error('Video loading error:', video.error);
  timestamp.textContent = 'Video error';
});

// Event listeners
video.addEventListener('click', toggleVideoStatus);
video.addEventListener('play', updatePlayIcon);
video.addEventListener('pause', updatePlayIcon);
video.addEventListener('ended', updatePlayIcon);
video.addEventListener('timeupdate', updateProgress);
video.addEventListener('loadedmetadata', updateProgress);

play.addEventListener('click', toggleVideoStatus);
centerPlay.addEventListener('click', toggleVideoStatus);
stop.addEventListener('click', stopVideo);
progress.addEventListener('input', setVideoProgress);
