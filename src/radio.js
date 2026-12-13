const chiptunes = "https://opengameart.org/content/5-chiptunes-action";

const tracks = [
  {
    label: "Title Theme",
    file: "level-3.mp3",
    artist: "Juhani Junkala",
    name: "Level 3",
    credit: "5 Chiptunes (Action) · CC0 1.0",
    source: chiptunes,
  },
  {
    label: "Opening Cutscene",
    file: "opening.mp3",
    artist: "Juhani Junkala",
    name: "Title Screen",
    credit: "5 Chiptunes (Action) · CC0 1.0",
    source: chiptunes,
  },
  {
    label: "OBSOLETE Awakens",
    file: "dark-intro.mp3",
    artist: "Nikke",
    name: "Dark Intro",
    credit: "CC0 1.0",
    source: "https://opengameart.org/content/dark-intro",
  },
  {
    label: "Made in Germany",
    file: "level-1.mp3",
    artist: "Juhani Junkala",
    name: "Level 1",
    credit: "5 Chiptunes (Action) · CC0 1.0",
    source: chiptunes,
  },
  {
    label: "Heavy Metal Madness",
    file: "megasong.mp3",
    artist: "Emma_MA",
    name: "Megasong",
    credit: "CC0 1.0",
    source: "https://opengameart.org/content/megasong",
  },
  {
    label: "Brazil.exe",
    file: "lagoa-v2.mp3",
    artist: "Kevin MacLeod",
    name: "Lagoa v2",
    credit: "incompetech.com · CC BY 4.0 · Web level adjusted",
    source: "https://incompetech.com/music/royalty-free/index.html?Search=Search&isrc=USUAN1100865",
  },
  {
    label: "The Crypto Mines",
    file: "jail-break.mp3",
    artist: "Szymat",
    name: "Jail Break",
    credit: "Szymon Matuszewski · Little Game Music Pack · CC BY 3.0 · Web level adjusted",
    source: "https://opengameart.org/content/little-game-music-pack",
  },
  {
    label: "The Artificial Idiocracy",
    file: "level-2.mp3",
    artist: "Juhani Junkala",
    name: "Level 2",
    credit: "5 Chiptunes (Action) · CC0 1.0",
    source: chiptunes,
  },
  {
    label: "The Birthday Party",
    file: "birthday-cake.mp3",
    artist: "Viktor Kraus",
    name: "Birthday Cake",
    credit: "CC BY 3.0 · Vienna Symphonic Library · Web level adjusted",
    source: "https://opengameart.org/content/birthday-cake",
  },
  {
    label: "Final Toast & Score",
    file: "final-toast.mp3",
    artist: "ISAo",
    name: "A Second a Day From Birth",
    credit: "SOUND AIRYLUVS by ISAo · OGA-BY 3.0 · Web level adjusted",
    source: "https://opengameart.org/content/funny-and-cute-acoustic-ending-theme",
  },
  {
    label: "Game Over",
    file: "game-over.mp3",
    artist: "Joth",
    name: "Bossa Nova (8bit Bossa)",
    credit: "CC0 1.0",
    source: "https://opengameart.org/content/bossa-nova",
  },
];

export function startRadio() {
  const radio = document.querySelector("[data-radio]");
  if (!radio) return;

  const audio = radio.querySelector("audio");
  const title = radio.querySelector("[data-radio-title]");
  const credit = radio.querySelector("[data-radio-credit]");
  const picker = radio.querySelector("[data-radio-picker]");
  const play = radio.querySelector("[data-radio-play]");
  const mute = radio.querySelector("[data-radio-mute]");
  const volume = radio.querySelector("#radio-volume");
  const progress = radio.querySelector("[data-radio-progress]");
  const notice = radio.querySelector("[data-radio-error]");

  let selected = 0;
  let loaded = -1;
  let request = 0;
  let mixer;

  picker.append(...tracks.map((track) => new Option(track.label)));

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
    const paused = audio.paused || audio.ended;
    play.setAttribute("aria-label", paused ? "Play" : "Pause");
    play.title = paused ? "Play" : "Pause";
    play.classList.toggle("is-playing", !paused);
    mute.setAttribute("aria-pressed", String(audio.muted));
  }

  function updateTrack() {
    const track = tracks[selected];
    picker.selectedIndex = selected;
    title.textContent = track.label;
    credit.textContent = `${track.name} · ${track.artist}`;
    credit.href = track.source;
    credit.title = track.credit;
    credit.setAttribute("aria-label", `${credit.textContent} (opens in a new tab)`);
    progress.value = 0;
  }

  function updateProgress() {
    if (loaded !== selected || !(audio.duration > 0)) return;
    progress.value = audio.currentTime / audio.duration;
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
      audio.src = `./audio/${tracks[selected].file}`;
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

  function selectTrack(index, keepPlaying = !audio.paused && !audio.ended) {
    selected = index;
    updateTrack();
    notice.hidden = true;
    if (keepPlaying) playTrack();
  }

  function stepTrack(step, keepPlaying) {
    selectTrack((selected + step + tracks.length) % tracks.length, keepPlaying);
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
  radio.querySelector("[data-radio-previous]").addEventListener("click", () => stepTrack(-1));
  radio.querySelector("[data-radio-next]").addEventListener("click", () => stepTrack(1));
  picker.addEventListener("change", () => selectTrack(picker.selectedIndex));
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
  audio.addEventListener("ended", () => stepTrack(1, true));
  audio.addEventListener("error", showError);
  audio.addEventListener("timeupdate", updateProgress);
  updateTrack();
}
