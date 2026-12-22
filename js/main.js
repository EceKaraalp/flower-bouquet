document.addEventListener("DOMContentLoaded", () => {
  const replay = document.getElementById("replayButton");
  let running = false;

  async function play(reset = false) {
    if (running) return;
    running = true;
    if (reset) {
      window.resetBouquet();
      await new Promise(resolve => setTimeout(resolve, 120));
    }
    await window.playBouquetAnimation();
    running = false;
  }

  play();
  replay.addEventListener("click", () => play(true));
});
