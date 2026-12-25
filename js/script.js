// =====================================================
// NATAL DA KUROMI — interações da página
// =====================================================

document.addEventListener("DOMContentLoaded", () => {
  const snowLayer = document.querySelector(".snow-layer");
  const openGiftButton = document.getElementById("open-gift");
  const welcomeSection = document.getElementById("welcome");
  const surpriseSection = document.getElementById("surprise");
  const backButton = document.getElementById("back-to-start");
  const music = document.getElementById("christmas-music");
  const musicButton = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");

  // Cria flocos de neve leves usando caracteres, sem imagens adicionais.
  function createSnowflakes() {
    if (!snowLayer) return;

    const amount = window.innerWidth <= 600 ? 24 : 42;
    const symbols = ["❄", "✧", "·"];

    for (let index = 0; index < amount; index += 1) {
      const flake = document.createElement("span");
      flake.className = "snowflake";
      flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      flake.style.left = `${Math.random() * 100}%`;
      flake.style.fontSize = `${8 + Math.random() * 12}px`;
      flake.style.opacity = `${0.25 + Math.random() * 0.65}`;
      flake.style.animationDuration = `${8 + Math.random() * 13}s`;
      flake.style.animationDelay = `${Math.random() * -18}s`;
      flake.style.setProperty("--drift", `${Math.round(Math.random() * 100 - 50)}px`);
      snowLayer.appendChild(flake);
    }
  }

  // O clique revela o presente, as quatro fotos e a carta.
  function openGift() {
    welcomeSection.hidden = true;
    surpriseSection.hidden = false;
    surpriseSection.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Retorna à primeira tela sem recarregar o site.
  function returnToStart() {
    surpriseSection.hidden = true;
    welcomeSection.hidden = false;
    welcomeSection.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  // A música é opcional e só começa depois do clique do visitante.
  async function toggleMusic() {
    if (!music) return;

    if (music.paused) {
      try {
        await music.play();
        musicButton.setAttribute("aria-pressed", "true");
        musicLabel.textContent = "Pausar musiquinha";
      } catch (error) {
        musicLabel.textContent = "Não foi possível tocar";
        console.warn("O navegador não conseguiu iniciar a música.", error);
      }
    } else {
      music.pause();
      musicButton.setAttribute("aria-pressed", "false");
      musicLabel.textContent = "Tocar nossa musiquinha";
    }
  }

  openGiftButton.addEventListener("click", openGift);
  backButton.addEventListener("click", returnToStart);
  musicButton.addEventListener("click", toggleMusic);

  createSnowflakes();
});
