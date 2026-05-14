/*
The JavaScript makes the custom media player work. The main button plays and pauses
the video, the side buttons move the video backward and forward by 10 seconds, and
the progress bar updates while the video is playing. I also added a volume slider
because it makes the player feel more complete.

The four mode buttons are my extra feature. They change the filter on the same video
instead of changing the file. They also update the current mode text, so the user
gets clear feedback after clicking. This fits the video art idea because the same
video can feel different depending on the selected mode.
*/

const video = document.querySelector("#custom-video-player");
const playPauseBtn = document.querySelector("#play-pause-btn");
const previousBtn = document.querySelector("#previous-btn");
const nextBtn = document.querySelector("#next-btn");
const progressBarFill = document.querySelector("#progress-bar-fill");
const volumeSlider = document.querySelector("#volume-slider");
const timeDisplay = document.querySelector("#time-display");
const modeButtons = document.querySelectorAll(".mode-btn");
const modeTitle = document.querySelector("#mode-title");
const modeDescription = document.querySelector("#mode-description");

const modes = [
  {
    className: "",
    title: "MODE 01",
    description: "Base Signal - The image stays close to its original state."
  },
  {
    className: "mode-two",
    title: "MODE 02",
    description: "Signal Bloom - The image becomes brighter and more radiant."
  },
  {
    className: "mode-three",
    title: "MODE 03",
    description: "Pulse Distortion - The image becomes stronger and more intense."
  },
  {
    className: "mode-four",
    title: "MODE 04",
    description: "Slow Fade - The image becomes softer and more subdued."
  }
];

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return minutes + ":" + seconds;
}

function updateMode(modeNumber) {
  const mode = modes[modeNumber];

  document.body.classList.remove("mode-two", "mode-three", "mode-four");

  if (mode.className !== "") {
    document.body.classList.add(mode.className);
  }

  modeTitle.textContent = mode.title;
  modeDescription.textContent = mode.description;

  modeButtons.forEach(function (button) {
    button.classList.remove("active");
  });

  modeButtons[modeNumber].classList.add("active");
}

function togglePlayPause() {
  if (video.paused) {
    video.play();
    playPauseBtn.textContent = "Ⅱ";
  } else {
    video.pause();
    playPauseBtn.textContent = "▶";
  }
}

playPauseBtn.addEventListener("click", togglePlayPause);

previousBtn.addEventListener("click", function () {
  video.currentTime = Math.max(0, video.currentTime - 10);
});

nextBtn.addEventListener("click", function () {
  video.currentTime = Math.min(video.duration, video.currentTime + 10);
});

video.addEventListener("timeupdate", function () {
  const progress = (video.currentTime / video.duration) * 100;
  progressBarFill.style.width = progress + "%";
  timeDisplay.textContent = formatTime(video.currentTime) + " / " + formatTime(video.duration);
});

volumeSlider.addEventListener("input", function () {
  video.volume = volumeSlider.value;
});

modeButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedMode = Number(button.dataset.mode);
    updateMode(selectedMode);
  });
});