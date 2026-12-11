export function startRadio() {
  const radio = document.querySelector("[data-radio]");
  if (!radio) return;

  const trigger = radio.querySelector(".radio-toggle");
  const audio = radio.querySelector("audio");
  const title = radio.querySelector("[data-radio-title]");
  const artist = radio.querySelector("[data-radio-artist]");
  const play = radio.querySelector("[data-radio-play]");
  const mute = radio.querySelector("[data-radio-mute]");
  const volume = radio.querySelector("#radio-volume");
  const notice = radio.querySelector("[data-radio-error]");
  const tracks = Array.from(radio.querySelectorAll("[data-track]"), (track) => ({
    url: track.dataset.track,
    title: track.querySelector("[data-track-title]").textContent,
    artist: track.querySelector("[data-track-artist]").textContent,
  }));

  let selected = 0;
  let loaded = -1;
  let request = 0;
  let mixer;

  audio.volume = volume.valueAsNumber / 100;
  const nativeVolume = audio.volume === volume.valueAsNumber / 100;
  volume.disabled = !nativeVolume && !window.AudioContext;

  function adjustVolume() {
    const level = volume.valueAsNumber / 100;
    if (mixer) {
      mixer.gain.gain.setTargetAtTime(level, mixer.context.currentTime, 0.015);
    } else if (nativeVolume) {
      audio.volume = level;
    }
  }

  function resumeOutput() {
    if (nativeVolume || !window.AudioContext) return;

    // iOS can leave media element volume under hardware control.
    if (!mixer) {
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = volume.valueAsNumber / 100;
      context.createMediaElementSource(audio).connect(gain).connect(context.destination);
      mixer = { context, gain };
    }
    return mixer.context.resume();
  }

  function updateControls() {
    play.textContent = audio.paused || audio.ended ? "Play" : "Pause";
    mute.setAttribute("aria-pressed", String(audio.muted));
  }

  function showError() {
    radio.removeAttribute("data-on-air");
    notice.textContent = "This track couldn’t play. Try again or choose another.";
    notice.hidden = false;
    updateControls();
  }

  async function playTrack() {
    const currentRequest = ++request;
    notice.hidden = true;
    if (loaded !== selected || audio.error) {
      audio.src = tracks[selected].url;
      loaded = selected;
    }
    try {
      const output = resumeOutput();
      const playback = audio.play();
      updateControls();
      await Promise.all([output, playback]);
    } catch (error) {
      if (currentRequest !== request || error.name === "AbortError") return;
      audio.pause();
      showError();
    }
  }

  function selectTrack(step, keepPlaying = !audio.paused && !audio.ended) {
    selected = (selected + step + tracks.length) % tracks.length;
    title.textContent = tracks[selected].title;
    artist.textContent = tracks[selected].artist;
    notice.hidden = true;
    if (keepPlaying) playTrack();
  }

  play.addEventListener("click", () => {
    if (audio.paused || audio.ended) {
      playTrack();
    } else {
      request++;
      audio.pause();
      updateControls();
    }
  });
  radio.querySelector("[data-radio-previous]").addEventListener("click", () => selectTrack(-1));
  radio.querySelector("[data-radio-next]").addEventListener("click", () => selectTrack(1));
  volume.addEventListener("input", adjustVolume);
  mute.addEventListener("click", () => { audio.muted = !audio.muted; });
  audio.addEventListener("volumechange", updateControls);
  audio.addEventListener("play", updateControls);
  audio.addEventListener("playing", () => radio.setAttribute("data-on-air", ""));
  for (const event of ["pause", "waiting", "emptied", "ended"]) {
    audio.addEventListener(event, () => {
      radio.removeAttribute("data-on-air");
      updateControls();
    });
  }
  audio.addEventListener("ended", () => selectTrack(1, true));
  audio.addEventListener("error", showError);

  document.addEventListener("click", (event) => {
    if (radio.open && !radio.contains(event.target)) radio.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !radio.open) return;
    const restoreFocus = radio.contains(document.activeElement);
    radio.open = false;
    if (restoreFocus) trigger.focus();
  });
}
