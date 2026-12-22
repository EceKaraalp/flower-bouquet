const SVG_NS = "http://www.w3.org/2000/svg";

const flowers = [
  { x: 245, y: 130, size: 1.04, type: "peony", color: "blush" },
  { x: 305, y: 116, size: 1.02, type: "rose", color: "coral" },
  { x: 365, y: 135, size: 1.04, type: "tulip", color: "gold" },
  { x: 195, y: 168, size: 1.02, type: "rose", color: "cream" },
  { x: 250, y: 176, size: 1.05, type: "peony", color: "coral" },
  { x: 310, y: 170, size: 1.02, type: "daisy", color: "cream" },
  { x: 368, y: 177, size: 1.06, type: "rose", color: "blush" },
  { x: 420, y: 195, size: 1.02, type: "tulip", color: "violet" },
  { x: 162, y: 220, size: 1.02, type: "poppy", color: "coral" },
  { x: 217, y: 225, size: 1.06, type: "peony", color: "cream" },
  { x: 274, y: 218, size: 1.05, type: "rose", color: "blush" },
  { x: 330, y: 225, size: 1.06, type: "peony", color: "violet" },
  { x: 388, y: 225, size: 1.04, type: "daisy", color: "gold" },
  { x: 438, y: 240, size: 1.02, type: "rose", color: "coral" },
  { x: 180, y: 277, size: 1.02, type: "tulip", color: "gold" },
  { x: 240, y: 280, size: 1.06, type: "rose", color: "violet" },
  { x: 300, y: 275, size: 1.08, type: "peony", color: "coral" },
  { x: 360, y: 282, size: 1.06, type: "rose", color: "cream" },
  { x: 418, y: 278, size: 1.02, type: "poppy", color: "blush" },
  { x: 220, y: 325, size: 1.02, type: "daisy", color: "cream" },
  { x: 280, y: 332, size: 1.05, type: "peony", color: "blush" },
  { x: 340, y: 330, size: 1.04, type: "rose", color: "coral" },
  { x: 390, y: 320, size: 1.02, type: "tulip", color: "gold" }
];

const flowerFill = {
  coral: "url(#coralPetal)",
  blush: "url(#blushPetal)",
  gold: "url(#goldPetal)",
  violet: "url(#violetPetal)",
  cream: "url(#creamPetal)"
};

const flowerCenter = {
  coral: "#793f37",
  blush: "#78505a",
  gold: "#80572a",
  violet: "#684863",
  cream: "#bd8b45"
};

function svgElement(name, attributes = {}) {
  const element = document.createElementNS(SVG_NS, name);
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
  return element;
}

function setDrawLength(path) {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${length}`;
  path.style.strokeDashoffset = `${length}`;
}

function createLeaf(centerX, centerY, angle, scale, delay) {
  const leaf = svgElement("g", {
    class: "leaf",
    transform: `translate(${centerX} ${centerY}) rotate(${angle})`,
    filter: "url(#leafShadow)",
    "data-delay": delay
  });
  const blade = svgElement("g", { class: "leaf-blade", transform: `scale(${scale})` });
  blade.appendChild(svgElement("path", {
    d: "M0 2 C-10 -5 -15 -19 -9 -32 Q-4 -42 1 -47 Q7 -39 13 -31 C20 -17 12 -4 0 2Z",
    fill: "url(#leafGradient)", stroke: "#4e7656", "stroke-width": "1.1"
  }));
  blade.appendChild(svgElement("path", {
    d: "M0 0 Q2 -19 1 -43 M1 -15 L-6 -27 M1 -24 L9 -34",
    fill: "none", stroke: "#d2dfb6", "stroke-width": "1", opacity: ".8", "stroke-linecap": "round"
  }));
  leaf.appendChild(svgElement("path", {
    d: "M0 20 Q2 11 0 2",
    fill: "none", stroke: "#648851", "stroke-width": "1.2", "stroke-linecap": "round"
  }));
  leaf.appendChild(blade);
  return leaf;
}

function createBudSprig(centerX, centerY, angle, scale, delay) {
  const sprig = svgElement("g", {
    class: "bud-sprig",
    transform: `translate(${centerX} ${centerY}) rotate(${angle}) scale(${scale})`,
    filter: "url(#budShadow)",
    "data-delay": delay
  });
  const stems = [
    "M0 22 Q1 0 0 -25",
    "M0 8 Q-9 -1 -17 -14",
    "M0 1 Q10 -8 17 -20",
    "M0 -8 Q-4 -16 -7 -25",
    "M0 -13 Q6 -20 9 -28"
  ];
  stems.forEach(d => sprig.appendChild(svgElement("path", {
    d, fill: "none", stroke: "#789569", "stroke-width": "1.5", "stroke-linecap": "round"
  })));
  [[-17, -14, 3.2], [-12, -9, 3.7], [-7, -25, 3.2], [-4, -16, 3.8], [9, -28, 3.2], [13, -23, 3.8], [17, -20, 3.3], [0, -25, 3.6]].forEach(([x, y, radius]) => {
    sprig.appendChild(svgElement("circle", {
      cx: x, cy: y, r: radius, fill: "#fffdf4", stroke: "#d8d9c6", "stroke-width": ".8"
    }));
    sprig.appendChild(svgElement("circle", { cx: x - 1, cy: y - 1, r: "1", fill: "#ffffff", opacity: ".9" }));
  });
  return sprig;
}

function createSparkle(centerX, centerY, scale, color, index) {
  const driftX = index % 2 === 0 ? -3 : 3;
  const driftY = index % 3 === 0 ? -4 : 3;
  const motion = svgElement("g", {
    class: "sparkle-motion",
    style: `--drift-x:${driftX}px;--drift-y:${driftY}px;--drift-duration:${2.1 + (index % 4) * .35}s`
  });
  motion.appendChild(svgElement("circle", {
    class: "sparkle-halo", r: 4.4 * scale, fill: color, filter: "url(#sparkleGlow)"
  }));
  motion.appendChild(svgElement("circle", {
    class: "sparkle-core", r: 2 * scale, fill: "#fffdf4"
  }));
  const sparkle = svgElement("g", { class: "sparkle", transform: `translate(${centerX} ${centerY})` });
  sparkle.appendChild(motion);
  return sparkle;
}

function createButterfly(centerX, centerY, angle, scale, palette, flightDuration) {
  const butterfly = svgElement("g", {
    class: "butterfly",
    transform: `translate(${centerX} ${centerY}) rotate(${angle}) scale(${scale})`,
    filter: "url(#petalShadow)",
    style: `--flight-duration:${flightDuration}s`
  });
  const motion = svgElement("g", { class: "butterfly-motion" });
  const wings = svgElement("g", { class: "butterfly-wings" });
  const leftWing = svgElement("g", { class: "butterfly-wing wing-left" });
  leftWing.appendChild(svgElement("path", {
    d: "M0 0 C-6 -8 -17 -18 -23 -12 C-30 -5 -19 5 -3 5Z",
    fill: palette, stroke: "#9b6575", "stroke-width": "1"
  }));
  leftWing.appendChild(svgElement("path", {
    d: "M0 2 C-11 0 -17 5 -14 12 C-11 19 -4 14 0 4Z",
    fill: "url(#creamPetal)", stroke: "#9b6575", "stroke-width": ".8"
  }));
  const rightWing = svgElement("g", { class: "butterfly-wing wing-right" });
  rightWing.appendChild(svgElement("path", {
    d: "M0 0 C6 -8 17 -18 23 -12 C30 -5 19 5 3 5Z",
    fill: palette, stroke: "#9b6575", "stroke-width": "1"
  }));
  rightWing.appendChild(svgElement("path", {
    d: "M0 2 C11 0 17 5 14 12 C11 19 4 14 0 4Z",
    fill: "url(#goldPetal)", stroke: "#9b6575", "stroke-width": ".8"
  }));
  wings.appendChild(leftWing);
  wings.appendChild(rightWing);
  motion.appendChild(wings);
  motion.appendChild(svgElement("path", {
    d: "M0 -5 Q-2 2 0 11 Q2 2 0 -5Z",
    fill: "#55434a", stroke: "#3f333b", "stroke-width": ".8"
  }));
  motion.appendChild(svgElement("path", {
    d: "M-1 -3 Q-7 -11 -10 -10 M1 -3 Q7 -11 10 -10",
    fill: "none", stroke: "#55434a", "stroke-width": ".8", "stroke-linecap": "round"
  }));
  butterfly.appendChild(motion);
  return butterfly;
}

function closestBranchPoint(branches, targetX, targetY) {
  let closestPoint = null;
  let closestDistance = Infinity;
  branches.forEach(branch => {
    const length = branch.getTotalLength();
    for (let sampleIndex = 0; sampleIndex <= 24; sampleIndex += 1) {
      const point = branch.getPointAtLength(length * sampleIndex / 24);
      const distance = Math.hypot(point.x - targetX, point.y - targetY);
      if (distance < closestDistance) {
        closestPoint = point;
        closestDistance = distance;
      }
    }
  });
  return closestPoint;
}

function addPetal(parent, d, angle, fill, stroke, scale = 1) {
  parent.appendChild(svgElement("path", {
    d: d,
    transform: `rotate(${angle}) scale(${scale})`,
    fill: fill,
    stroke: stroke,
    "stroke-width": ".9",
    "stroke-linejoin": "round"
  }));
}

function createRose(head, fill, stroke, center) {
  const outerPetal = "M0 7 C-15 1 -25 -12 -20 -25 Q-17 -36 -8 -33 Q-2 -31 0 -23 Q5 -38 15 -33 Q25 -27 20 -13 Q15 2 0 7Z";
  for (let petalIndex = 0; petalIndex < 7; petalIndex += 1) {
    addPetal(head, outerPetal, petalIndex * 51, fill, stroke, 1 + (petalIndex % 2) * .06);
  }
  const innerPetal = "M0 5 C-12 -1 -14 -13 -6 -20 Q0 -25 4 -18 Q12 -24 15 -14 Q17 -3 0 5Z";
  for (let petalIndex = 0; petalIndex < 5; petalIndex += 1) {
    addPetal(head, innerPetal, petalIndex * 72 + 18, fill, stroke, .65);
  }
  head.appendChild(svgElement("path", {
    d: "M-3 -3 Q-12 -12 -3 -17 Q7 -22 10 -13 Q12 -6 3 -5 Q-2 -5 -1 -10 Q0 -13 4 -12",
    fill: "none", stroke: center, "stroke-width": "2", "stroke-linecap": "round"
  }));
}

function createPeony(head, fill, stroke, center) {
  const outerPetal = "M0 7 C-18 2 -27 -10 -23 -22 Q-20 -33 -11 -31 Q-3 -29 0 -21 Q4 -35 14 -31 Q26 -25 22 -12 Q17 1 0 7Z";
  for (let petalIndex = 0; petalIndex < 9; petalIndex += 1) {
    addPetal(head, outerPetal, petalIndex * 40 + 7, fill, stroke, 1 + (petalIndex % 3) * .04);
  }
  const innerPetal = "M0 4 C-13 0 -16 -12 -8 -19 Q-1 -24 3 -17 Q10 -24 16 -14 Q19 -3 0 4Z";
  for (let petalIndex = 0; petalIndex < 6; petalIndex += 1) {
    addPetal(head, innerPetal, petalIndex * 60, fill, stroke, .63);
  }
  head.appendChild(svgElement("path", {
    d: "M-4 0 Q0 -9 6 -4 Q8 0 2 2",
    fill: "none", stroke: center, "stroke-width": "1.6"
  }));
}

function createTulip(head, fill, stroke, center) {
  const cup = "M-25 16 C-38 4 -33 -19 -20 -29 Q-8 -38 -2 -18 Q2 -38 15 -31 Q31 -22 24 -4 Q20 9 10 16 Q0 23 -10 15 Q-18 21 -25 16Z";
  addPetal(head, cup, 0, fill, stroke, 1);
  addPetal(head, "M-8 12 Q-20 -7 -12 -24 Q-4 -34 0 -17 Q5 -34 14 -24 Q20 -7 8 12 Q0 19 -8 12Z", -5, fill, stroke, .8);
  head.appendChild(svgElement("path", { d: "M0 12 Q0 1 2 -16", fill: "none", stroke: center, "stroke-width": "1.4", opacity: ".65" }));
}

function createDaisy(head, fill, stroke, center) {
  for (let petalIndex = 0; petalIndex < 13; petalIndex += 1) {
    const angle = petalIndex * (360 / 13) + 4;
    head.appendChild(svgElement("path", {
      d: "M0 -7 C-6 -15 -7 -27 -2 -36 Q0 -41 3 -35 C9 -24 7 -14 0 -7Z",
      transform: `rotate(${angle})`, fill: fill, stroke: stroke, "stroke-width": ".8"
    }));
  }
  head.appendChild(svgElement("path", { d: "M-13 0 Q-13 -14 0 -15 Q13 -14 13 0 Q12 13 0 14 Q-12 13 -13 0Z", fill: center, stroke: "#8c6438", "stroke-width": "1" }));
  for (let seedIndex = 0; seedIndex < 8; seedIndex += 1) {
    const angle = seedIndex * Math.PI / 4;
    head.appendChild(svgElement("circle", {
      cx: Math.cos(angle) * 7,
      cy: Math.sin(angle) * 7,
      r: "1.3",
      fill: "#f6d991",
      opacity: ".8"
    }));
  }
}

function createPoppy(head, fill, stroke, center) {
  const broadPetal = "M0 5 C-17 -1 -29 -15 -23 -29 Q-18 -39 -7 -31 Q0 -26 0 -19 Q5 -34 16 -32 Q29 -27 22 -12 Q16 1 0 5Z";
  for (let petalIndex = 0; petalIndex < 5; petalIndex += 1) {
    addPetal(head, broadPetal, petalIndex * 72 + 12, fill, stroke, 1 + (petalIndex % 2) * .08);
  }
  head.appendChild(svgElement("path", { d: "M-12 -2 Q-15 -13 0 -16 Q15 -13 12 -2 Q9 10 0 10 Q-9 10 -12 -2Z", fill: center, stroke: "#554238", "stroke-width": "1" }));
  for (let seedIndex = 0; seedIndex < 7; seedIndex += 1) {
    const angle = seedIndex * Math.PI * 2 / 7;
    head.appendChild(svgElement("circle", {
      cx: Math.cos(angle) * 6,
      cy: Math.sin(angle) * 6 - 3,
      r: "1.2",
      fill: "#ead5a2"
    }));
  }
}

function createFlower(flower, index) {
  const group = svgElement("g", { class: "flower", transform: `translate(${flower.x} ${flower.y})`, "data-delay": index * 95 });
  const head = svgElement("g", { class: "flower-head", style: `--flower-scale:${flower.size}`, filter: "url(#petalShadow)" });
  const fill = flowerFill[flower.color];
  const center = flowerCenter[flower.color];
  const stroke = flower.color === "cream" ? "#d7cabe" : "#a45c62";

  if (flower.type === "rose") createRose(head, fill, stroke, center);
  if (flower.type === "peony") createPeony(head, fill, stroke, center);
  if (flower.type === "tulip") createTulip(head, fill, stroke, center);
  if (flower.type === "daisy") createDaisy(head, fill, stroke, center);
  if (flower.type === "poppy") createPoppy(head, fill, stroke, center);

  group.appendChild(head);
  return group;
}

function buildBouquet() {
  const lowerStems = document.getElementById("lowerStems");
  const branches = document.getElementById("branches");
  const rearLeaves = document.getElementById("rearLeaves");
  const leaves = document.getElementById("leaves");
  const flowersGroup = document.getElementById("flowers");
  const rearBudSprigs = document.getElementById("rearBudSprigs");
  const budSprigs = document.getElementById("budSprigs");
  const decorations = document.getElementById("decorations");

  lowerStems.replaceChildren();
  branches.replaceChildren();
  rearLeaves.replaceChildren();
  leaves.replaceChildren();
  flowersGroup.replaceChildren();
  rearBudSprigs.replaceChildren();
  budSprigs.replaceChildren();
  decorations.replaceChildren();

  flowers.forEach((flower, index) => {
    const rootX = 252 + index * (96 / (flowers.length - 1)) + Math.sin(index * 2) * 2;
    const rootY = 565 + (index * 7 % 9) * 3;
    const joinX = 300 + (rootX - 300) * .5;
    const stemColor = "#63864f";
    const lowerStem = svgElement("path", {
      class: "draw-stem lower-stem",
      d: `M${rootX} ${rootY} C${rootX + (index % 2 ? 5 : -5)} 528 ${joinX + (index % 3 ? 3 : -3)} 489 ${joinX} 445`,
      style: `stroke:${stemColor}`,
      filter: "url(#stemShadow)",
      "data-index": index
    });
    setDrawLength(lowerStem);
    lowerStems.appendChild(lowerStem);

    const flowerBaseX = flower.x;
    const flowerBaseY = flower.y + 8;
    const branch = svgElement("path", {
      class: "draw-stem branch",
      d: `M${joinX} 445 L${flowerBaseX} ${flowerBaseY}`,
      style: `stroke:${stemColor}`,
      filter: "url(#stemShadow)",
      "data-index": index
    });
    setDrawLength(branch);
    branches.appendChild(branch);

    flowersGroup.appendChild(createFlower(flower, index));
  });

  const mainBranches = [...branches.children];
  const outerLeaves = [
    { x: 124, y: 176, angle: -72, size: .7 },
    { x: 162, y: 118, angle: -48, size: .68 },
    { x: 222, y: 82, angle: -22, size: .64 },
    { x: 298, y: 64, angle: -4, size: .62 },
    { x: 374, y: 82, angle: 65, size: .66, branchIndex: 2, branchT: .92 },
    { x: 438, y: 125, angle: 75, size: .69, branchIndex: 6, branchT: .92 },
    { x: 477, y: 184, angle: 77, size: .68 },
    { x: 490, y: 248, angle: 102, size: .7 },
    { x: 449, y: 307, angle: 132, size: .68 },
    { x: 378, y: 348, angle: 158, size: .66 },
    { x: 287, y: 365, angle: 178, size: .64 },
    { x: 190, y: 341, angle: -145, size: .69 }
  ];
  outerLeaves.forEach((leaf, index) => {
    const angleRadians = leaf.angle * Math.PI / 180;
    const petioleX = leaf.x - Math.sin(angleRadians) * 20;
    const petioleY = leaf.y + Math.cos(angleRadians) * 20;
    const branch = Number.isInteger(leaf.branchIndex) ? mainBranches[leaf.branchIndex] : null;
    const attachment = branch
      ? branch.getPointAtLength(branch.getTotalLength() * leaf.branchT)
      : closestBranchPoint(mainBranches, petioleX, petioleY);
    const attachedX = attachment.x + Math.sin(angleRadians) * 20;
    const attachedY = attachment.y - Math.cos(angleRadians) * 20;
    const leafGroup = createLeaf(attachedX, attachedY, leaf.angle, leaf.size, index * 45 + 100);
    leaves.appendChild(leafGroup);
  });

  [
    { x: 112, y: 224, angle: -89, size: .56 },
    { x: 126, y: 284, angle: -118, size: .54 },
    { x: 412, y: 103, angle: 85, size: .54, branchIndex: 12, branchT: .92 },
    { x: 240, y: 361, angle: 172, size: .52 }
  ].forEach((leaf, index) => {
    const angleRadians = leaf.angle * Math.PI / 180;
    const petioleX = leaf.x - Math.sin(angleRadians) * 20;
    const petioleY = leaf.y + Math.cos(angleRadians) * 20;
    const branch = Number.isInteger(leaf.branchIndex) ? mainBranches[leaf.branchIndex] : null;
    const attachment = branch
      ? branch.getPointAtLength(branch.getTotalLength() * leaf.branchT)
      : closestBranchPoint(mainBranches, petioleX, petioleY);
    const attachedX = attachment.x + Math.sin(angleRadians) * 20;
    const attachedY = attachment.y - Math.cos(angleRadians) * 20;
    leaves.appendChild(createLeaf(attachedX, attachedY, leaf.angle, leaf.size, 700 + index * 55));
  });

  [3, 7, 12, 17].forEach((branchIndex, leafIndex) => {
    const branch = branches.children[branchIndex];
    const branchLength = branch.getTotalLength();
    const leafPoint = branch.getPointAtLength(branchLength * .72);
    const nextPoint = branch.getPointAtLength(branchLength * .75);
    const branchAngle = Math.atan2(nextPoint.x - leafPoint.x, leafPoint.y - nextPoint.y) * 180 / Math.PI;
    const side = leafIndex % 2 === 0 ? -1 : 1;
    const leafAngle = branchAngle + side * 62;
    const angleRadians = leafAngle * Math.PI / 180;
    const attachedX = leafPoint.x + Math.sin(angleRadians) * 20;
    const attachedY = leafPoint.y - Math.cos(angleRadians) * 20;
    rearLeaves.appendChild(createLeaf(attachedX, attachedY, leafAngle, .46, 620 + leafIndex * 55));
  });

  [
    { x: 178, y: 150, angle: -44, size: .52, behind: true },
    { x: 420, y: 150, angle: 44, size: .52, behind: true },
    { x: 160, y: 295, angle: -135, size: .52, behind: true },
    { x: 440, y: 295, angle: 135, size: .52, behind: true },
    { x: 455, y: 190, angle: 72, size: .48, branchIndex: 7, branchT: .99 },
    { x: 145, y: 230, angle: -75, size: .42, branchIndex: 8, branchT: .9 },
    { x: 455, y: 238, angle: 75, size: .42, branchIndex: 13, branchT: .9 },
    { x: 400, y: 323, angle: 140, size: .55 }
  ].forEach((sprig, index) => {
    const angleRadians = sprig.angle * Math.PI / 180;
    const stemBaseX = sprig.x - Math.sin(angleRadians) * 22 * sprig.size;
    const stemBaseY = sprig.y + Math.cos(angleRadians) * 22 * sprig.size;
    const branch = Number.isInteger(sprig.branchIndex) ? mainBranches[sprig.branchIndex] : null;
    const attachment = branch
      ? branch.getPointAtLength(branch.getTotalLength() * sprig.branchT)
      : closestBranchPoint(mainBranches, stemBaseX, stemBaseY);
    const attachedX = attachment.x + Math.sin(angleRadians) * 22 * sprig.size;
    const attachedY = attachment.y - Math.cos(angleRadians) * 22 * sprig.size;
    const sprigLayer = sprig.behind ? rearBudSprigs : budSprigs;
    sprigLayer.appendChild(createBudSprig(attachedX, attachedY, sprig.angle, sprig.size, 360 + index * 65));
  });

  const sparkleColors = ["#fff4d8", "#ffe1e7", "#f5d894", "#d9edc3", "#f0d9fa", "#c5e7ee"];
  const sparkles = [];
  let sparkleAttempts = 0;
  while (sparkles.length < 30 && sparkleAttempts < 1000) {
    sparkleAttempts += 1;
    const sparkle = {
      x: 65 + Math.random() * 470,
      y: 38 + Math.random() * 372,
      size: .4 + Math.random() * .3,
      color: sparkleColors[Math.floor(Math.random() * sparkleColors.length)]
    };
    if (sparkles.every(existing => Math.hypot(existing.x - sparkle.x, existing.y - sparkle.y) > 32)) {
      sparkles.push(sparkle);
    }
  }
  sparkles.forEach((sparkle, index) => {
    decorations.appendChild(createSparkle(sparkle.x, sparkle.y, sparkle.size, sparkle.color, index));
  });

  decorations.appendChild(createButterfly(125, 112, -12, .5, "url(#blushPetal)", 4.1));
  decorations.appendChild(createButterfly(478, 116, 14, .52, "url(#violetPetal)", 4.8));
}

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function playBouquetAnimation() {
  const stems = [...document.querySelectorAll(".lower-stem")];
  const branches = [...document.querySelectorAll(".branch")];
  const leaves = [...document.querySelectorAll(".leaf")];
  const budSprigs = [...document.querySelectorAll(".bud-sprig")];
  const flowerGroups = [...document.querySelectorAll(".flower")];
  const decorations = [...document.querySelectorAll(".sparkle, .butterfly")];
  const ribbon = [...document.querySelectorAll(".ribbon-part")];

  stems.forEach((stem, index) => setTimeout(() => stem.classList.add("animate"), index * 12));
  ribbon.forEach((part, index) => setTimeout(() => part.classList.add("animate"), index * 24));
  branches.forEach((branch, index) => setTimeout(() => branch.classList.add("animate"), 180 + index * 8));
  leaves.forEach(leaf => setTimeout(() => leaf.classList.add("animate"), Number(leaf.dataset.delay)));
  budSprigs.forEach(sprig => setTimeout(() => sprig.classList.add("animate"), Number(sprig.dataset.delay)));
  await wait(1750);

  flowerGroups.forEach(flower => {
    setTimeout(() => flower.classList.add("animate"), Number(flower.dataset.delay));
  });
  await wait(3350);

  decorations.forEach((decoration, index) => {
    setTimeout(() => decoration.classList.add("animate"), index * 60);
  });
  await wait(decorations.length * 60 + 700);

}

function resetBouquet() {
  document.querySelectorAll(".animate").forEach(element => element.classList.remove("animate"));
}

buildBouquet();
window.playBouquetAnimation = playBouquetAnimation;
window.resetBouquet = resetBouquet;