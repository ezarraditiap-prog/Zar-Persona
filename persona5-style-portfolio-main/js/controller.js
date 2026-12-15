/* =====================================================================
   CONTROLLER — listens to the user, updates the Model, tells the View.
   ===================================================================== */

// HANYA BOLEH ADA SATU 'const Controller' DI SINI!
const Controller = {

  transitioning: false,
  audioUnlocked: false,

  init() {
    View.init();
    this.bindMenu();
    this.bindKeyboard();
    this.bindAudioUnlock();
    this.bindContactForm();
    this.bindMusicPlayer(); // Memanggil Music Player P3R
  },

  /* ---------- Contact form ---------- */
  bindContactForm() {
    const form = document.getElementById("contact-form");
    if (!form) return;
    const status = document.getElementById("form-status");
    const btn = form.querySelector(".form-send");

    form.addEventListener("submit", async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      if (data._honey) return; 
      if (!data.name.trim() || !data.email.trim() || !data.message.trim()) {
        status.textContent = "Fill in all three fields first.";
        return;
      }
      btn.disabled = true;
      status.textContent = "Sending…";
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${Model.contactEmail}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({
            name: data.name, email: data.email, message: data.message,
            _subject: `Portfolio message from ${data.name}`,
          }),
        });
        if (!res.ok) throw new Error(res.status);
        status.textContent = "Sent! I'll get back to you soon.";
        form.reset();
        this.play();
      } catch {
        status.textContent = "Couldn't reach the relay, opening your email app instead…";
        const subject = encodeURIComponent(`Portfolio message from ${data.name}`);
        const body = encodeURIComponent(`${data.message}\n\nReply to: ${data.email}`);
        location.href = `mailto:${Model.contactEmail}?subject=${subject}&body=${body}`;
      } finally {
        btn.disabled = false;
      }
    });
  },

  /* ---------- Navigation ---------- */
  goTo(screen) {
    if (this.transitioning || screen === Model.state.screen) return;
    this.transitioning = true;
    this.play();

    View.wipe(
      () => {
        Model.state.screen = screen;
        View.showScreen(screen);
        if (screen === "projects") this.loadProjects();
        if (screen === "skills") this.loadSkills();
      },
      () => { this.transitioning = false; }
    );
  },

  select(index) {
    const n = View.els.menuItems.length;
    const next = (index + n) % n;
    if (next !== Model.state.menuIndex) this.play();
    Model.state.menuIndex = next;
    View.setMenuSelection(next);
  },

  async loadProjects() {
    View.renderFeatured(Model.featured);
    if (Model.state.reposLoaded) return;
    const { repos, live } = await Model.fetchRepos();
    const status = live ? `${repos.length} repositories · live from GitHub` : "Showing pinned work · GitHub API unavailable";
    View.renderRepos(repos, status, Model);
    Model.state.reposLoaded = true;
  },

  loadSkills() {
    if (!Model.state.skillsBuilt) {
      View.renderSkills(Model.skills);
      Model.state.skillsBuilt = true;
    }
    View.animateSkillBars();
  },

  /* ---------- Sound ---------- */
  play() {
    if (this.audioUnlocked) View.playSelect();
  },

  bindAudioUnlock() {
    const unlock = () => { this.audioUnlocked = true; };
    addEventListener("pointerdown", unlock, { once: true, capture: true });
    addEventListener("keydown", unlock, { once: true, capture: true });
  },

  /* ---------- Input bindings ---------- */
  bindMenu() {
    View.els.menuItems.forEach((item, i) => {
      item.addEventListener("mouseenter", () => this.select(i));
      item.addEventListener("click", () => this.goTo(item.dataset.target));
    });
    document.querySelectorAll("[data-back]").forEach(b =>
      b.addEventListener("click", () => this.goTo("home")));
    document.getElementById("big-name").addEventListener("click", () => {
      if (Model.state.screen !== "home") this.goTo("home");
      else this.play();
    });
  },

  bindKeyboard() {
    addEventListener("keydown", e => {
      if (Model.state.screen === "home") {
        if (e.key === "ArrowDown") { this.select(Model.state.menuIndex + 1); e.preventDefault(); }
        else if (e.key === "ArrowUp") { this.select(Model.state.menuIndex - 1); e.preventDefault(); }
        else if (e.key === "Enter") {
          this.goTo(View.els.menuItems[Model.state.menuIndex].dataset.target);
        }
      } else if (e.key === "Escape") {
        this.goTo("home");
      }
    });
  },

/* ---------- CUSTOM IMAGE Music Player ---------- */
  bindMusicPlayer() {
    const playlist = [
      { title: "It's Going Down Now", artist: "Azumi Takahashi & Lotus Juice", src: "assets/audio/itsgoingdown.mp3" },
      { title: "Last Surprise", artist: "Lyn Inaizumi", src: "assets/audio/lastsurprise.mp3" },
      { title: "Color Your Night", artist: "Lotus Juice & Azumi", src: "assets/audio/coloryournight.mp3" },
      { title: "Heartbeat", artist: "Shihoko Hirata", src: "assets/audio/heartbreak.mp3" },
      { title: "Life Will Change", artist: "Lyn Inaizumi", src: "assets/audio/lifewillchange.mp3" }
    ];

    let currentTrackIndex = 0;
    let isPlaying = false;

    const musicTriggerBtn = document.getElementById("music-trigger-btn");
    const customMusicPlayer = document.getElementById("custom-music-player"); 
    const audio = document.getElementById("bgm-player");
    
    if (!musicTriggerBtn || !customMusicPlayer || !audio) return;

    const playPauseBtn = document.getElementById("play-pause-btn");
    const playIcon = document.getElementById("play-icon");
    const pauseIcon = document.getElementById("pause-icon");
    const seekBar = document.getElementById("seek-bar");
    const currentTimeEl = document.getElementById("current-time");
    const totalTimeEl = document.getElementById("total-time");
    const titleEl = document.getElementById("track-title");
    const artistEl = document.getElementById("track-artist");

    audio.volume = 0.3;

    musicTriggerBtn.addEventListener("click", () => {
      customMusicPlayer.classList.toggle("show-player");
      this.play(); 
    });

    const formatTime = (seconds) => {
      if (isNaN(seconds)) return "0:00";
      let min = Math.floor(seconds / 60);
      let sec = Math.floor(seconds % 60);
      return `${min}:${sec < 10 ? '0'+sec : sec}`;
    };

    const loadTrack = (index) => {
      const track = playlist[index];
      titleEl.innerText = track.title;
      artistEl.innerText = track.artist;
      audio.src = track.src;
      seekBar.value = 0; 
      currentTimeEl.innerText = "0:00";
    };

    const safePlayAudio = () => {
      setTimeout(() => { audio.play().catch(e => console.log("AutoPlay diblokir:", e)); }, 50);
    };

    // Cari bagian ini dan ubah:
    const togglePlay = () => {
      if (isPlaying) {
        audio.pause();
        playIcon.style.display = "block"; pauseIcon.style.display = "none";
        musicTriggerBtn.classList.remove("playing-echo"); 
        customMusicPlayer.classList.remove("playing-echo"); // <--- TAMBAHKAN INI (Matikan Cahaya)
      } else {
        safePlayAudio();
        playIcon.style.display = "none"; pauseIcon.style.display = "block";
        musicTriggerBtn.classList.add("playing-echo"); 
        customMusicPlayer.classList.add("playing-echo"); // <--- TAMBAHKAN INI (Nyalakan Cahaya)
      }
      isPlaying = !isPlaying;
    };

    const changeTrack = (step) => {
      currentTrackIndex = (currentTrackIndex + step + playlist.length) % playlist.length;
      loadTrack(currentTrackIndex);
      
      isPlaying = true;
      safePlayAudio();
      playIcon.style.display = "none"; 
      pauseIcon.style.display = "block";
      musicTriggerBtn.classList.add("playing-echo");
      customMusicPlayer.classList.add("playing-echo"); // <--- TAMBAHKAN INI JUGA
      
      this.play(); 
    };

    playPauseBtn.addEventListener("click", togglePlay);
    document.getElementById("btn-play-prev").addEventListener("click", () => changeTrack(-1));
    document.getElementById("btn-play-next").addEventListener("click", () => changeTrack(1));
    audio.addEventListener("ended", () => changeTrack(1));

    audio.addEventListener("loadedmetadata", () => { totalTimeEl.innerText = formatTime(audio.duration); });
    audio.addEventListener("timeupdate", () => {
      if (audio.duration) {
        seekBar.value = (audio.currentTime / audio.duration) * 100;
        currentTimeEl.innerText = formatTime(audio.currentTime);
      }
    });
    seekBar.addEventListener("input", () => { audio.currentTime = (seekBar.value / 100) * audio.duration; });

    loadTrack(currentTrackIndex);
  }
}; // <-- Penutup const Controller yang HANYA BOLEH ADA SATU

// Inisialisasi DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  Controller.init();
});