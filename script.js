let musicPlaying = false;

function start() {
  document.getElementById("welcome").style.display = "none";
  document.getElementById("main").style.display = "block";
  document.getElementById("musicBtn").style.display = "block";
  document.getElementById("musicLine").style.display = "block";

  startCountdown();
  startWishes();
}

function toggleMusic() {
  const music = document.getElementById("bgMusic");
  if (!musicPlaying) {
    music.play();
    musicPlaying = true;
    document.getElementById("musicBtn").innerText = "⏸️";
  } else {
    music.pause();
    musicPlaying = false;
    document.getElementById("musicBtn").innerText = "🎵";
  }
}

/* COUNTDOWN */
function startCountdown() {
  const el = document.getElementById("countdown");
  const date = new Date("January 1, 2026 00:00:00").getTime();

  setInterval(() => {
    const now = new Date().getTime();
    const diff = date - now;

    if (diff < 0) {
      el.innerText = "🎉 Happy Birthday Ramesh Mama Ji 🎉";
      return;
    }

    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

    el.innerText = `⏳ ${d} Days ${h} Hours ${m} Minutes Left`;
  }, 1000);
}

/* WISHES */
function startWishes() {
  const wishes = [
    "💙 Kailash: Happy Birthday Ramesh!!!.",
    "🎉 Anshu: Love u So much Mama.",
    "✨ Krishna: Bhagwan aapko lambi umar aur khushiyan de.",
    "🌸 Rekha: Happy Birthday Jiii.",
    "🌸 Rakhi: Aap humesha yun hi haste raho.",
    "😄 Bachha Party Gang: Cake bada hona chahiye 🎂😂"
  ];

  let i = 0;
  const el = document.getElementById("wishText");

  setInterval(() => {
    el.innerText = wishes[i];
    i = (i + 1) % wishes.length;
  }, 2500);
}
