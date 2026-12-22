
document.addEventListener("DOMContentLoaded", () => {
  const atmosphere = document.getElementById("atmosphere");

  if (!atmosphere) return;

  const particlesLayer = atmosphere.querySelector(".particles-layer");
  const sparklesLayer = atmosphere.querySelector(".sparkles-layer");
  const petalsLayer = atmosphere.querySelector(".petals-layer");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const random = (min, max) =>
    Math.random() * (max - min) + min;

  // Küçük ışık parçacıkları
  const isMobile = window.matchMedia("(max-width: 600px)").matches;
  const particleCount = reducedMotion ? 8 : isMobile ? 10 : 26;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("span");

    particle.className = "particle";

    particle.style.setProperty("--x", `${random(2, 98)}%`);
    particle.style.setProperty("--y", `${random(5, 95)}%`);
    particle.style.setProperty("--size", `${random(2, 4)}px`);
    particle.style.setProperty("--duration", `${random(9, 17)}s`);
    particle.style.setProperty("--delay", `${random(-17, 0)}s`);
    particle.style.setProperty("--drift", `${random(-35, 35)}px`);
    particle.style.setProperty("--opacity", random(0.2, 0.55));
    particle.style.setProperty(
      "--particle-color",
      Math.random() > 0.5
        ? "rgba(255, 238, 221, 0.8)"
        : "rgba(222, 205, 226, 0.8)"
    );

    particlesLayer.appendChild(particle);
  }

  // Ara sıra parlayan yıldızlar
  const sparkleCount = reducedMotion ? 3 : isMobile ? 5 : 11;

  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.setProperty("--x", `${random(8, 92)}%`);
    sparkle.style.setProperty("--y", `${random(10, 88)}%`);
    sparkle.style.setProperty("--size", `${random(5, 11)}px`);
    sparkle.style.setProperty("--duration", `${random(4, 8)}s`);
    sparkle.style.setProperty("--delay", `${random(-8, 0)}s`);
    sparkle.style.setProperty("--opacity", random(0.35, 0.8));

    sparklesLayer.appendChild(sparkle);
  }

  // Yavaşça süzülen gül yaprakları
  if (!reducedMotion) {
    const petalCount = isMobile ? 2 : 5;

    for (let i = 0; i < petalCount; i++) {
      const petal = document.createElement("span");

      petal.className = "floating-petal";

      petal.style.setProperty("--x", `${random(5, 95)}%`);
      petal.style.setProperty("--width", `${random(8, 13)}px`);
      petal.style.setProperty("--duration", `${random(17, 27)}s`);
      petal.style.setProperty("--delay", `${random(-25, 0)}s`);

      petalsLayer.appendChild(petal);
    }
  }
});
