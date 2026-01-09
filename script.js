const pianoKeys = document.querySelectorAll(".piano-keys .key"),
  volumeSlider = document.querySelector(".volume-slider input"),
  keysCheckbox = document.querySelector(".keys-checkbox input");

let allKeys = [],
  audio = new Audio(`tunes/a.wav`); // by default "a" note chalega

// Function to play note
const playTune = (key) => {
  audio.src = `tunes/${key}.wav`; // jo key dabaya, uska audio file set
  audio.play(); // audio play karo

  const clickedKey = document.querySelector(`[data-key="${key}"]`);
  clickedKey.classList.add("active"); // active effect

  setTimeout(() => {
    clickedKey.classList.remove("active"); // 150ms ke baad remove
  }, 150);
};

// Mouse click par tune play
pianoKeys.forEach((key) => {
  allKeys.push(key.dataset.key); // data-key values array me push karo
  key.addEventListener("click", () => {
    playTune(key.dataset.key);
  });
});

// Volume control
const handleVolume = (e) => {
  audio.volume = e.target.value; // slider value = volume
};

// Show / Hide keys text
const showHideKeys = () => {
  pianoKeys.forEach((key) => key.classList.toggle("hide"));
};

// Keyboard press se piano play
const pressedKey = (e) => {
  if (allKeys.includes(e.key)) {
    playTune(e.key); // keyboard key press par sound play
  }
};

// Listeners
keysCheckbox.addEventListener("click", showHideKeys);
volumeSlider.addEventListener("input", handleVolume);
document.addEventListener("keydown", pressedKey);
