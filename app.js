
const games = [
  {
    number: "01",
    name: "MARIO TURNAMEN 20P",
    category: "PLATFORMER MULTIPLAYER",
    description: "Berlari, melompat, melewati rintangan, dan berlomba menjadi pemain pertama.",
    emoji: "🍄",
    art: "art-mario",
    players: "20 PEMAIN",
    mode: "ONLINE",
    url: ""
  },
  {
    number: "02",
    name: "WEREWOLF VILLAGE 3D",
    category: "SOCIAL DEDUCTION",
    description: "Cari tahu siapa Werewolf sebenarnya. Berdiskusi dan bertahan bersama pemain lain.",
    emoji: "🐺",
    art: "art-werewolf",
    players: "MULTIPLAYER",
    mode: "ONLINE",
    url: ""
  },
  {
    number: "03",
    name: "ZOMBIE INFECTION 3D",
    category: "SURVIVAL ACTION",
    description: "Bertahan hidup dari serangan zombie dan bekerja sama dengan teman.",
    emoji: "🧟",
    art: "art-zombie",
    players: "MULTIPLAYER",
    mode: "ONLINE",
    url: ""
  }
];

const grid = document.getElementById("game-grid");

function renderGames() {
  grid.innerHTML = "";

  document.getElementById("game-count").textContent =
    String(games.length).padStart(2, "0");

  games.forEach((game) => {
    const connected = Boolean(game.url && game.url.trim());

    const card = document.createElement("article");
    card.className = "game-card";

    const art = document.createElement("div");
    art.className = `game-art ${game.art}`;

    const number = document.createElement("span");
    number.className = "game-number";
    number.textContent = `GAME ${game.number}`;

    const status = document.createElement("span");
    status.className = `game-status ${connected ? "" : "waiting"}`;
    status.textContent = connected ? "TERHUBUNG" : "BELUM TERHUBUNG";

    const emoji = document.createElement("div");
    emoji.className = "game-emoji";
    emoji.textContent = game.emoji;

    art.append(number, status, emoji);

    const info = document.createElement("div");
    info.className = "game-info";

    const category = document.createElement("div");
    category.className = "game-category";
    category.textContent = game.category;

    const title = document.createElement("h3");
    title.textContent = game.name;

    const description = document.createElement("p");
    description.textContent = game.description;

    const meta = document.createElement("div");
    meta.className = "game-meta";

    [game.players, game.mode].forEach((item) => {
      const tag = document.createElement("span");
      tag.textContent = item;
      meta.appendChild(tag);
    });

    const button = document.createElement(connected ? "a" : "button");
    button.className = `play-button ${connected ? "" : "disabled"}`;
    button.textContent = connected ? "▶ MAIN SEKARANG" : "SEGERA HADIR";

    if (connected) {
      button.href = game.url;
      button.target = "_blank";
      button.rel = "noopener noreferrer";
    } else {
      button.disabled = true;
      button.title = "Alamat game belum dihubungkan";
    }

    info.append(category, title, description, meta, button);
    card.append(art, info);
    grid.appendChild(card);
  });
}

renderGames();
