import * as THREE from "three";
import { GLTFLoader } from "./vendor/GLTFLoader.js";

const TEXTURE_SIZE = 1024;
const IMAGE_DIR = "./assets/流程效果图/";
const IMAGE_FILES = ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"];
const STORAGE_KEY = "brick-carving-3d-v2";

const IMAGE_FRAMES = [
  { x: .1341, y: .1250, width: .7415, height: .7389 },
  { x: .1641, y: .1602, width: .6790, height: .6960 },
  { x: .1276, y: .1029, width: .7611, height: .8092 },
  { x: .1185, y: .0833, width: .7988, height: .8171 },
  { x: .0755, y: .0599, width: .8639, height: .8796 },
  { x: .1523, y: .1445, width: .7383, height: .7461 }
];

const STEPS = [
  {
    name: "素砖坯",
    numeral: "第一序",
    tool: "观察与选坯",
    description: "择良土，制方砖。观察砖面纹理与边缘，准备开始打磨。",
    instructionTitle: "观察素砖坯",
    instructionText: "检查砖面纹理，准备进入打磨整平。",
    noteTitle: "选坯",
    note: "砖坯平整，后续落样才能不走形。",
    target: 0,
    easyTarget: 0
  },
  {
    name: "打磨整平",
    numeral: "第二序",
    tool: "砂纸",
    description: "往复推磨，去除浮粒与起伏，让砖面平顺，为落样准备均匀底子。",
    instructionTitle: "均匀打磨砖面",
    instructionText: "按住左键或单指拖动砂纸，覆盖砖面并观察粗糙度逐渐变细。",
    noteTitle: "磨面",
    note: "磨面讲匀，不可只磨一处，以免砖面失平。",
    target: .8,
    easyTarget: .6
  },
  {
    name: "落样勾线",
    numeral: "第三序",
    tool: "铅笔",
    description: "沿样稿勾出山水、人物与树木轮廓，定住整幅渔樵耕读构图。",
    instructionTitle: "沿样稿勾线",
    instructionText: "铅笔只在纹样线稿附近留下痕迹，偏离时进度会明显放慢。",
    noteTitle: "落样",
    note: "墨线是刀路的先声，线稳则形不乱。",
    target: .85,
    easyTarget: .64
  },
  {
    name: "粗雕起形",
    numeral: "第四序",
    tool: "宽口凿",
    description: "大刀阔斧凿去背景地子，让山体、人物和树木从砖面中逐渐起突。",
    instructionTitle: "凿出主体大形",
    instructionText: "宽口凿覆盖大块背景区域，砖屑会随锤击向外迸出。",
    noteTitle: "粗雕",
    note: "先定大形，再求细部，凿口起落要留有余地。",
    target: .8,
    easyTarget: .6
  },
  {
    name: "细雕出层次",
    numeral: "第五序",
    tool: "窄口刀",
    description: "以窄刀刻衣褶、树叶、房檐与人物五官，压出深浅有致的细节。",
    instructionTitle: "细刻人物与景物",
    instructionText: "窄刀适合慢走，沿人物衣褶、树叶与檐口细刻。",
    noteTitle: "细雕",
    note: "细处见功夫，刀锋要稳，层层递进而不伤大形。",
    target: .9,
    easyTarget: .7
  },
  {
    name: "修光成品",
    numeral: "第六序",
    tool: "细磨石",
    description: "收去毛刺、柔化棱边，在含蓄光泽中显出完整浅浮雕层次。",
    instructionTitle: "修光提亮棱边",
    instructionText: "用细磨石轻扫高光与棱边，完成最后的收光。",
    noteTitle: "修光",
    note: "修光不求亮，只求润。刀痕退去，气韵方显。",
    target: .95,
    easyTarget: .78
  }
];

const TOOLS = [
  {
    step: 1,
    name: "砂纸",
    description: "柔和磨平砖面",
    icon: "i-sand",
    kind: "sand",
    radius: 67,
    softness: .92,
    opacity: .82,
    slotClass: "tool-sand",
    cursorClass: "cursor-sand"
  },
  {
    step: 2,
    name: "铅笔",
    description: "沿样稿勾线",
    icon: "i-pencil",
    kind: "pencil",
    radius: 6,
    softness: .02,
    opacity: .96,
    slotClass: "tool-pencil",
    cursorClass: "cursor-pencil"
  },
  {
    step: 3,
    name: "宽口凿",
    description: "去地子起大形",
    icon: "i-chisel",
    kind: "chisel",
    radius: 42,
    softness: .015,
    opacity: .95,
    square: true,
    slotClass: "tool-chisel-wide",
    cursorClass: "cursor-chisel"
  },
  {
    step: 6,
    name: "中口凿",
    description: "尺寸不合适的刻刀",
    icon: "i-chisel",
    kind: "chisel",
    radius: 31,
    softness: .015,
    opacity: .95,
    square: true,
    slotClass: "tool-chisel-mid",
    cursorClass: "cursor-chisel",
    decoy: true
  },
  {
    step: 4,
    name: "窄口刀",
    description: "刻衣褶与细节",
    icon: "i-knife",
    kind: "blade",
    radius: 10,
    softness: .015,
    opacity: .95,
    slotClass: "tool-knife",
    cursorClass: "cursor-knife"
  },
  {
    step: 5,
    name: "细磨石",
    description: "收光提亮棱边",
    icon: "i-polish",
    kind: "polish",
    radius: 8,
    softness: .74,
    opacity: .72,
    slotClass: "tool-stone",
    cursorClass: "cursor-stone"
  }
];

const ELEMENTS = {
  screens: {
    home: document.querySelector("#homeScreen"),
    levels: document.querySelector("#levelsScreen"),
    game: document.querySelector("#gameScreen"),
    gallery: document.querySelector("#galleryScreen")
  },
  homeCanvas: document.querySelector("#homeCanvas"),
  gameCanvas: document.querySelector("#gameCanvas"),
  resultCanvas: document.querySelector("#resultCanvas"),
  gameCanvasShell: document.querySelector("#canvasShell"),
  carveCursor: document.querySelector("#carveCursor"),
  soundButton: document.querySelector("#soundButton"),
  headerBackButton: document.querySelector("#headerBackButton"),
  continueButton: document.querySelector("#continueButton"),
  continueLabel: document.querySelector("#continueLabel"),
  homeProgressTitle: document.querySelector("#homeProgressTitle"),
  homeProgressBar: document.querySelector("#homeProgressBar"),
  homeProgressValue: document.querySelector("#homeProgressValue"),
  levelStatus: document.querySelector("#levelStatus"),
  mainLevelCard: document.querySelector("#mainLevelCard"),
  overallValue: document.querySelector("#overallValue"),
  overallBar: document.querySelector("#overallBar"),
  compareButton: document.querySelector("#compareButton"),
  orbitButton: document.querySelector("#orbitButton"),
  toolList: document.querySelector("#toolList"),
  brushRange: document.querySelector("#brushRange"),
  brushValue: document.querySelector("#brushValue"),
  brushMinus: document.querySelector("#brushMinus"),
  brushPlus: document.querySelector("#brushPlus"),
  stageCode: document.querySelector("#stageCode"),
  renderStatus: document.querySelector("#renderStatus"),
  stepIndex: document.querySelector("#stepIndex"),
  stepName: document.querySelector("#stepName"),
  stepTool: document.querySelector("#stepTool"),
  instructionTitle: document.querySelector("#instructionTitle"),
  instructionText: document.querySelector("#instructionText"),
  stageProgressText: document.querySelector("#stageProgressText"),
  targetText: document.querySelector("#targetText"),
  stagePercent: document.querySelector("#stagePercent"),
  stageBar: document.querySelector("#stageBar"),
  targetMarker: document.querySelector("#targetMarker"),
  processList: document.querySelector("#processList"),
  craftNoteIndex: document.querySelector("#craftNoteIndex"),
  craftNoteTitle: document.querySelector("#craftNoteTitle"),
  craftNoteText: document.querySelector("#craftNoteText"),
  undoButton: document.querySelector("#undoButton"),
  resetButton: document.querySelector("#resetButton"),
  hintButton: document.querySelector("#hintButton"),
  demoButton: document.querySelector("#demoButton"),
  nextButton: document.querySelector("#nextButton"),
  nextButtonLabel: document.querySelector("#nextButtonLabel"),
  resultModal: document.querySelector("#resultModal"),
  resultStars: document.querySelector("#resultStars"),
  resultTime: document.querySelector("#resultTime"),
  closeResultButton: document.querySelector("#closeResultButton"),
  replayButton: document.querySelector("#replayButton"),
  galleryResultButton: document.querySelector("#galleryResultButton"),
  mainCollectionCard: document.querySelector("#mainCollectionCard"),
  collectionStatus: document.querySelector("#collectionStatus"),
  toastRegion: document.querySelector("#toastRegion"),
  loadingScreen: document.querySelector("#loadingScreen"),
  loadingBar: document.querySelector("#loadingBar"),
  timerValue: document.querySelector("#timerValue"),
  timerTarget: document.querySelector("#timerTarget"),
  selectedToolStatus: document.querySelector("#selectedToolStatus"),
  damageMeter: document.querySelector("#damageMeter"),
  failModal: document.querySelector("#failModal"),
  failRestartButton: document.querySelector("#failRestartButton"),
  failLevelsButton: document.querySelector("#failLevelsButton"),
  toolPanel: document.querySelector(".tool-panel")
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const sleep = (time) => new Promise((resolve) => window.setTimeout(resolve, time));

function createCanvas(size = TEXTURE_SIZE) {
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  return canvas;
}

function cloneCanvas(source) {
  const canvas = createCanvas(source.width);
  canvas.getContext("2d").drawImage(source, 0, 0);
  return canvas;
}

function loadImage(path) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = "async";
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = path;
  });
}

async function loadContent() {
  const images = [];
  for (let index = 0; index < IMAGE_FILES.length; index += 1) {
    try {
      images.push(await loadImage(IMAGE_DIR + encodeURIComponent(IMAGE_FILES[index])));
    } catch (error) {
      images.push(null);
    }
    ELEMENTS.loadingBar.style.width = `${18 + (index + 1) / IMAGE_FILES.length * 64}%`;
  }

  const targets = IMAGE_FILES.map((file, index) => cropImage(images[index], IMAGE_FRAMES[index]));
  const silhouette = createBrickSilhouette(targets[0]);
  targets.forEach((target, index) => {
    const ctx = target.getContext("2d");
    if (index <= 1) {
      ctx.save();
      ctx.globalCompositeOperation = "source-atop";
      ctx.globalAlpha = .3;
      ctx.drawImage(createSlabTexture(), 0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      ctx.restore();
    }
    ctx.globalCompositeOperation = "destination-in";
    ctx.drawImage(silhouette, 0, 0);
    ctx.globalCompositeOperation = "source-over";
  });
  const heights = targets.map((canvas, index) => createHeightMap(canvas, index));
  const regions = STEPS.map((step, index) => createRegionMask(index, targets[index]));

  return {
    images,
    targets,
    heights,
    regions,
    blank: cloneCanvas(targets[0]),
    finalColor: cloneCanvas(targets[5]),
    finalHeight: cloneCanvas(heights[5])
  };
}

function loadBrickModel() {
  const loader = new GLTFLoader();
  return new Promise((resolve, reject) => {
    loader.load(
      "./assets/brick-relief.glb",
      (gltf) => {
        ELEMENTS.loadingBar.style.width = "96%";
        resolve(gltf.scene);
      },
      (event) => {
        if (event.total) {
          const percent = 82 + event.loaded / event.total * 13;
          ELEMENTS.loadingBar.style.width = `${Math.min(95, percent)}%`;
        }
      },
      reject
    );
  });
}

function createBrickSilhouette(blankCanvas) {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d");
  const image = ctx.createImageData(TEXTURE_SIZE, TEXTURE_SIZE);
  const source = blankCanvas.getContext("2d", { willReadFrequently: true })
    .getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data;
  for (let index = 0; index < source.length; index += 4) {
    const luminance =
      source[index] * .2126 + source[index + 1] * .7152 + source[index + 2] * .0722;
    const alpha = clamp((luminance - 94) * 18, 0, 255);
    image.data[index] = 255;
    image.data[index + 1] = 255;
    image.data[index + 2] = 255;
    image.data[index + 3] = alpha;
  }
  ctx.putImageData(image, 0, 0);

  const softened = createCanvas();
  const softenedCtx = softened.getContext("2d");
  if ("filter" in softenedCtx) {
    softenedCtx.filter = "blur(1.2px)";
  }
  softenedCtx.drawImage(canvas, 0, 0);
  return softened;
}

function cropImage(image, frame) {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d");
  if (!image) {
    drawFallbackStone(ctx, canvas.width);
    return canvas;
  }
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;
  ctx.drawImage(
    image,
    frame.x * sourceWidth,
    frame.y * sourceHeight,
    frame.width * sourceWidth,
    frame.height * sourceHeight,
    0,
    0,
    canvas.width,
    canvas.height
  );
  return canvas;
}

function drawFallbackStone(ctx, size) {
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, "#888984");
  gradient.addColorStop(.5, "#6f716d");
  gradient.addColorStop(1, "#5d605c");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  let seed = 1931;
  for (let index = 0; index < 2600; index += 1) {
    seed = seed * 16807 % 2147483647;
    const x = seed / 2147483647 * size;
    seed = seed * 16807 % 2147483647;
    const y = seed / 2147483647 * size;
    ctx.fillStyle = index % 2 ? "rgba(235,232,220,.06)" : "rgba(28,30,28,.08)";
    ctx.fillRect(x, y, 1.5, 1.5);
  }
  ctx.strokeStyle = "rgba(234,230,219,.32)";
  ctx.lineWidth = 5;
  ctx.strokeRect(15, 15, size - 30, size - 30);
}

function createSlabTexture() {
  const size = 512;
  const canvas = createCanvas(size);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#969991";
  ctx.fillRect(0, 0, size, size);
  let seed = 7127;
  const random = () => {
    seed = seed * 16807 % 2147483647;
    return seed / 2147483647;
  };
  for (let index = 0; index < 3800; index += 1) {
    const light = random() > .48;
    ctx.fillStyle = light ? "rgba(232,229,218,.075)" : "rgba(29,32,29,.09)";
    const x = random() * size;
    const y = random() * size;
    const width = .6 + random() * 3.4;
    ctx.fillRect(x, y, width, .7 + random() * 2);
  }
  for (let index = 0; index < 24; index += 1) {
    ctx.strokeStyle = `rgba(37,40,36,${.025 + random() * .045})`;
    ctx.lineWidth = .6 + random();
    ctx.beginPath();
    ctx.moveTo(random() * size, random() * size);
    ctx.bezierCurveTo(random() * size, random() * size, random() * size, random() * size, random() * size, random() * size);
    ctx.stroke();
  }
  return canvas;
}

function createHeightMap(colorCanvas, stepIndex) {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d");
  const smoothed = createCanvas();
  const smoothedCtx = smoothed.getContext("2d", { willReadFrequently: true });
  if ("filter" in smoothedCtx) {
    smoothedCtx.filter = "grayscale(1) contrast(1.18) brightness(1.04) blur(2.2px)";
  }
  smoothedCtx.drawImage(colorCanvas, 0, 0);
  const source = smoothedCtx.getImageData(0, 0, canvas.width, canvas.height);
  const data = source.data;

  for (let index = 0; index < data.length; index += 4) {
    const luminance = data[index] * .2126 + data[index + 1] * .7152 + data[index + 2] * .0722;
    let height;
    if (stepIndex === 0) {
      height = 0;
    } else {
      height = clamp((luminance - 58) / 178, 0, 1);
      height = Math.pow(height, 1.16) * 210;
    }
    data[index] = height;
    data[index + 1] = height;
    data[index + 2] = height;
    data[index + 3] = 255;
  }
  ctx.putImageData(source, 0, 0);

  if (stepIndex === 0) {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  return canvas;
}

function createRegionMask(stepIndex, targetCanvas) {
  const canvas = createCanvas();
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  if (stepIndex <= 1) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(8, 8, TEXTURE_SIZE - 16, TEXTURE_SIZE - 16);
    return canvas;
  }

  const sourceCanvas = createCanvas();
  const sourceCtx = sourceCanvas.getContext("2d", { willReadFrequently: true });
  sourceCtx.drawImage(targetCanvas, 0, 0);
  const source = sourceCtx.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data;
  const luminance = new Float32Array(TEXTURE_SIZE * TEXTURE_SIZE);
  for (let y = 0; y < TEXTURE_SIZE; y += 1) {
    for (let x = 0; x < TEXTURE_SIZE; x += 1) {
      const index = (y * TEXTURE_SIZE + x) * 4;
      luminance[y * TEXTURE_SIZE + x] =
        source[index] * .2126 + source[index + 1] * .7152 + source[index + 2] * .0722;
    }
  }

  const mask = ctx.createImageData(TEXTURE_SIZE, TEXTURE_SIZE);
  const data = mask.data;
  const thresholds = [0, 0, 10, 7, 5, 4];
  const threshold = thresholds[stepIndex];

  for (let y = 8; y < TEXTURE_SIZE - 8; y += 1) {
    for (let x = 8; x < TEXTURE_SIZE - 8; x += 1) {
      const index = y * TEXTURE_SIZE + x;
      const gradient = Math.abs(luminance[index + 1] - luminance[index - 1]) +
        Math.abs(luminance[index + TEXTURE_SIZE] - luminance[index - TEXTURE_SIZE]);
      let alpha = clamp((gradient - threshold) * 12, 0, 255);
      if (stepIndex === 3) {
        const dx = (x - TEXTURE_SIZE / 2) / (TEXTURE_SIZE * .48);
        const dy = (y - TEXTURE_SIZE / 2) / (TEXTURE_SIZE * .45);
        alpha = Math.max(alpha, clamp((1 - Math.hypot(dx, dy)) * 79, 0, 46));
      }
      if (stepIndex === 5) {
        alpha = Math.max(alpha, clamp(Math.max(0, gradient - 2) * 5.2, 0, 118));
      }
      if (alpha > 0) {
        const pixel = index * 4;
        data[pixel] = 255;
        data[pixel + 1] = 255;
        data[pixel + 2] = 255;
        data[pixel + 3] = alpha;
      }
    }
  }
  ctx.putImageData(mask, 0, 0);

  const soft = createCanvas();
  const softCtx = soft.getContext("2d", { willReadFrequently: true });
  const radii = [0, 0, 3.1, 6.5, 3.4, 2.2];
  if ("filter" in softCtx && radii[stepIndex] > 0) {
    softCtx.filter = `blur(${radii[stepIndex]}px)`;
  }
  softCtx.drawImage(canvas, 0, 0);

  const check = softCtx.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data;
  let weight = 0;
  for (let index = 3; index < check.length; index += 32) {
    weight += check[index];
  }
  if (weight < 26000) {
    softCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    softCtx.fillStyle = "#fff";
    softCtx.beginPath();
    softCtx.ellipse(256, 256, 210, 192, 0, 0, Math.PI * 2);
    softCtx.fill();
  }
  return soft;
}

function defaultSave() {
  return {
    version: 2,
    currentStep: 0,
    completed: Array(STEPS.length).fill(false),
    progress: Array(STEPS.length).fill(0),
    strokes: Array.from({ length: STEPS.length }, () => []),
    difficulty: "normal",
    brushScale: 1,
    collected: false,
    muted: false,
    runStartedAt: 0,
    elapsedMs: 0,
    finishedTimeMs: 0,
    stars: 0,
    damage: 0,
    crashed: false
  };
}

function loadSave() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (!parsed || parsed.version !== 2) {
      return defaultSave();
    }
    const fallback = defaultSave();
    return {
      ...fallback,
      ...parsed,
      currentStep: clamp(Number(parsed.currentStep) || 0, 0, STEPS.length - 1),
      completed: Array.from({ length: STEPS.length }, (_, index) => Boolean(parsed.completed?.[index])),
      progress: Array.from({ length: STEPS.length }, (_, index) => clamp(Number(parsed.progress?.[index]) || 0, 0, 1)),
      strokes: Array.from({ length: STEPS.length }, (_, index) =>
        Array.isArray(parsed.strokes?.[index]) ? parsed.strokes[index].slice(-80) : []
      ),
      difficulty: parsed.difficulty === "easy" ? "easy" : "normal",
      brushScale: clamp(Number(parsed.brushScale) || 1, .55, 1.8),
      collected: Boolean(parsed.collected),
      muted: Boolean(parsed.muted),
      runStartedAt: Number(parsed.runStartedAt) || 0,
      elapsedMs: Number(parsed.elapsedMs) || 0,
      finishedTimeMs: Number(parsed.finishedTimeMs) || 0,
      stars: clamp(Number(parsed.stars) || 0, 0, 3),
      damage: clamp(Number(parsed.damage) || 0, 0, 3),
      crashed: Boolean(parsed.crashed)
    };
  } catch (error) {
    return defaultSave();
  }
}

function persistSave(save) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch (error) {
    // The game remains playable when local storage is unavailable.
  }
}

class AudioEngine {
  constructor() {
    this.context = null;
    this.master = null;
    this.musicGain = null;
    this.started = false;
    this.lastToolAt = 0;
    this.muted = false;
    this.pluckTimer = 0;
    this.musicBar = 0;
    this.musicDelay = null;
  }

  ensure() {
    if (!this.context) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) {
        return false;
      }
      this.context = new AudioCtor();
      this.master = this.context.createGain();
      this.master.gain.value = this.muted ? 0 : .45;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === "suspended") {
      this.context.resume();
    }
    return true;
  }

  startAmbient() {
    if (this.started || !this.ensure()) {
      return;
    }
    this.started = true;
    this.musicGain = this.context.createGain();
    this.musicGain.gain.value = .075;
    this.musicGain.connect(this.master);

    this.musicDelay = this.context.createDelay(1);
    const feedback = this.context.createGain();
    const wet = this.context.createGain();
    this.musicDelay.delayTime.value = .31;
    feedback.gain.value = .18;
    wet.gain.value = .28;
    this.musicGain.connect(this.musicDelay);
    this.musicDelay.connect(feedback).connect(this.musicDelay);
    this.musicDelay.connect(wet).connect(this.master);

    [110, 164.81, 220].forEach((frequency, index) => {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index === 1 ? -7 : 4;
      gain.gain.value = index === 0 ? .65 : .26;
      oscillator.connect(gain).connect(this.musicGain);
      oscillator.start();
    });

    this.playMusicPhrase();
  }

  setMuted(muted) {
    this.muted = muted;
    if (this.master && this.context) {
      this.master.gain.setTargetAtTime(muted ? 0 : .45, this.context.currentTime, .05);
    }
  }

  tone(frequency, duration, type, volume, destination, delay = 0) {
    if (!this.ensure()) {
      return;
    }
    const now = this.context.currentTime + delay;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    oscillator.type = type || "sine";
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume || .04, now + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    oscillator.connect(gain).connect(destination || this.master);
    oscillator.start(now);
    oscillator.stop(now + duration + .04);
  }

  playMusicPhrase() {
    if (!this.context) {
      return;
    }
    const roots = [146.83, 130.81, 110, 123.47];
    const patterns = [
      [[.22, 440, 1.25], [1.15, 523.25, 1.05], [2.35, 659.25, 1.55], [4.1, 523.25, 1.15], [5.45, 440, 1.8]],
      [[.2, 392, 1.3], [1.18, 440, 1.1], [2.55, 523.25, 1.65], [4.15, 493.88, 1.1], [5.4, 392, 1.8]],
      [[.18, 329.63, 1.35], [1.22, 392, 1.15], [2.45, 440, 1.7], [4.12, 523.25, 1.1], [5.55, 440, 1.9]],
      [[.22, 392, 1.4], [1.2, 440, 1.05], [2.35, 523.25, 1.55], [4.05, 659.25, 1.1], [5.38, 523.25, 1.85]]
    ];
    const root = roots[this.musicBar % roots.length];
    const pattern = patterns[this.musicBar % patterns.length];

    this.tone(root / 2, 7.35, "sine", .024, this.musicGain, .02);
    this.tone(root * .75, 7.15, "sine", .012, this.musicGain, .08);
    pattern.forEach(([delay, frequency, duration], index) => {
      const type = index % 2 === 0 ? "triangle" : "sine";
      this.tone(frequency, duration, type, .026, this.musicGain, delay);
      if (index % 2 === 1) {
        this.tone(frequency * 2, .42, "sine", .007, this.musicGain, delay + .03);
      }
    });
    this.tone(146.83, .18, "triangle", .018, this.musicGain, 3.3);
    this.tone(110, .22, "triangle", .015, this.musicGain, 6.7);

    this.musicBar += 1;
    clearTimeout(this.pluckTimer);
    this.pluckTimer = window.setTimeout(() => this.playMusicPhrase(), 7800);
  }

  tool(kind) {
    if (!this.ensure() || this.muted) {
      return;
    }
    const now = performance.now();
    if (now - this.lastToolAt < (kind === "chisel" ? 88 : 115)) {
      return;
    }
    this.lastToolAt = now;

    if (kind === "chisel") {
      this.tone(78 + Math.random() * 18, .075, "triangle", .035);
      return;
    }

    const duration = kind === "sand" ? .07 : .045;
    const length = Math.floor(this.context.sampleRate * duration);
    const buffer = this.context.createBuffer(1, length, this.context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < length; index += 1) {
      data[index] = (Math.random() * 2 - 1) * (1 - index / length);
    }
    const source = this.context.createBufferSource();
    const filter = this.context.createBiquadFilter();
    const gain = this.context.createGain();
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.value = kind === "sand" ? 980 : kind === "polish" ? 1900 : 1450;
    filter.Q.value = .65;
    gain.gain.value = kind === "sand" ? .018 : .012;
    source.connect(filter).connect(gain).connect(this.master);
    source.start();
  }

  complete() {
    if (!this.ensure() || this.muted) {
      return;
    }
    [523.25, 659.25, 783.99].forEach((frequency, index) => {
      window.setTimeout(() => this.tone(frequency, .5, "sine", .04), index * 95);
    });
  }
}

const audio = new AudioEngine();

class MuseumScene {
  constructor(canvas, options = {}) {
    this.canvas = canvas;
    this.options = options;
    this.autoRotate = Boolean(options.autoRotate);
    this.autoSpeed = Number(options.autoSpeed) || .2;
    this.limitedOrbit = Boolean(options.limitedOrbit);
    this.yaw = options.yaw || 0;
    this.pitch = options.pitch || .02;
    this.distance = options.distance || 4.35;
    this.cameraTarget = new THREE.Vector3(0, .01, 0);
    this.rayPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), -.122);
    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.chipDummy = new THREE.Object3D();
    this.chips = [];
    this.lastResizeWidth = 0;
    this.lastResizeHeight = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = .9;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(Math.min(1.75, window.devicePixelRatio || 1));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 1, .1, 80);
    this.scene.add(this.camera);
    this.createLights();
    this.createBrick(options.colorCanvas, options.heightCanvas);
    if (options.showPedestal) {
      this.createPedestal();
    }
    this.createChips();
    this.resize();
    this.updateCamera();

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas.parentElement || canvas);
  }

  createLights() {
    const hemisphere = new THREE.HemisphereLight(0xf1ece1, 0x51534d, 1.5);
    this.scene.add(hemisphere);

    const key = new THREE.DirectionalLight(0xfff5e6, 2.7);
    key.position.set(-2.5, 4.1, 4.8);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -3;
    key.shadow.camera.near = .5;
    key.shadow.camera.far = 12;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xc9d4ce, .78);
    fill.position.set(3.6, .8, 2.7);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xd6b996, .92);
    rim.position.set(1.8, 2.8, -3);
    this.scene.add(rim);
  }

  createBrick(colorCanvas, heightCanvas) {
    this.brickGroup = new THREE.Group();
    this.scene.add(this.brickGroup);

    const slabTexture = new THREE.CanvasTexture(createSlabTexture());
    slabTexture.colorSpace = THREE.SRGBColorSpace;
    slabTexture.wrapS = THREE.RepeatWrapping;
    slabTexture.wrapT = THREE.RepeatWrapping;
    slabTexture.repeat.set(.8, .8);
    const slabMaterial = new THREE.MeshStandardMaterial({
      color: 0xf0efe8,
      map: slabTexture,
      roughness: .82,
      metalness: .02
    });
    const half = 1.13;
    const radius = .055;
    const shape = new THREE.Shape();
    shape.moveTo(-half + radius, -half);
    shape.lineTo(half - radius, -half);
    shape.quadraticCurveTo(half, -half, half, -half + radius);
    shape.lineTo(half, half - radius);
    shape.quadraticCurveTo(half, half, half - radius, half);
    shape.lineTo(-half + radius, half);
    shape.quadraticCurveTo(-half, half, -half, half - radius);
    shape.lineTo(-half, -half + radius);
    shape.quadraticCurveTo(-half, -half, -half + radius, -half);
    const slabGeometry = new THREE.ExtrudeGeometry(shape, {
      depth: .18,
      steps: 1,
      bevelEnabled: true,
      bevelThickness: .018,
      bevelSize: .022,
      bevelSegments: 3,
      curveSegments: 8
    });
    slabGeometry.center();
    slabGeometry.computeVertexNormals();
    this.slab = new THREE.Mesh(slabGeometry, slabMaterial);
    this.slab.castShadow = true;
    this.slab.receiveShadow = true;
    this.brickGroup.add(this.slab);

    this.colorCanvas = colorCanvas || createCanvas();
    this.heightCanvas = heightCanvas || createCanvas();
    if (!colorCanvas) {
      drawFallbackStone(this.colorCanvas.getContext("2d"), TEXTURE_SIZE);
    }
    if (!heightCanvas) {
      const ctx = this.heightCanvas.getContext("2d");
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    }

    this.colorTexture = new THREE.CanvasTexture(this.colorCanvas);
    this.colorTexture.colorSpace = THREE.SRGBColorSpace;
    this.colorTexture.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
    this.colorTexture.minFilter = THREE.LinearMipmapLinearFilter;
    this.colorTexture.magFilter = THREE.LinearFilter;
    this.heightTexture = new THREE.CanvasTexture(this.heightCanvas);
    this.heightTexture.colorSpace = THREE.NoColorSpace;
    this.heightTexture.anisotropy = Math.min(4, this.renderer.capabilities.getMaxAnisotropy());

    const segments = window.innerWidth < 720 ? 128 : 224;
    const planeGeometry = new THREE.PlaneGeometry(2.12, 2.12, segments, segments);
    this.surfaceMaterial = new THREE.MeshStandardMaterial({
      map: this.colorTexture,
      bumpMap: this.heightTexture,
      bumpScale: .05,
      displacementMap: this.heightTexture,
      displacementScale: .078,
      displacementBias: -.022,
      color: 0xe4e1d9,
      roughness: .8,
      metalness: .01,
      alphaTest: .2
    });
    this.surface = new THREE.Mesh(planeGeometry, this.surfaceMaterial);
    this.surface.position.z = .126;
    this.surface.castShadow = true;
    this.surface.receiveShadow = true;
    this.brickGroup.add(this.surface);

  }

  createPedestal() {
    const pedestalMaterial = new THREE.MeshStandardMaterial({
      color: 0xbbb5a8,
      roughness: .92,
      metalness: .01
    });
    this.pedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(1.47, 1.56, .18, 64),
      pedestalMaterial
    );
    this.pedestal.position.set(0, -1.31, -.06);
    this.pedestal.receiveShadow = true;
    this.pedestal.castShadow = true;
    this.scene.add(this.pedestal);

    const floorMaterial = new THREE.MeshStandardMaterial({
      color: 0x9e9b92,
      roughness: .98,
      transparent: true,
      opacity: .35
    });
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), floorMaterial);
    this.floor.rotation.x = -Math.PI / 2;
    this.floor.position.y = -1.405;
    this.floor.receiveShadow = true;
    this.scene.add(this.floor);
  }

  createChips() {
    const max = window.innerWidth < 720 ? 130 : 220;
    this.maxChips = max;
    const geometry = new THREE.BoxGeometry(.032, .018, .048);
    const material = new THREE.MeshStandardMaterial({
      color: 0xaaa89f,
      roughness: .95,
      metalness: 0
    });
    this.chipMesh = new THREE.InstancedMesh(geometry, material, max);
    this.chipMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.chipMesh.castShadow = true;
    this.chipMesh.frustumCulled = false;
    this.scene.add(this.chipMesh);

    for (let index = 0; index < max; index += 1) {
      this.chips.push({
        active: false,
        position: new THREE.Vector3(),
        velocity: new THREE.Vector3(),
        rotation: new THREE.Vector3(),
        spin: new THREE.Vector3(),
        scale: 1,
        life: 0,
        maxLife: 1
      });
      this.chipDummy.position.set(0, 0, -10);
      this.chipDummy.scale.setScalar(0);
      this.chipDummy.updateMatrix();
      this.chipMesh.setMatrixAt(index, this.chipDummy.matrix);
    }
    this.chipMesh.instanceMatrix.needsUpdate = true;
  }

  setSurface(colorCanvas, heightCanvas) {
    if (colorCanvas) {
      this.colorCanvas = colorCanvas;
      this.colorTexture.image = colorCanvas;
      this.colorTexture.needsUpdate = true;
    }
    if (heightCanvas) {
      this.heightCanvas = heightCanvas;
      this.heightTexture.image = heightCanvas;
      this.heightTexture.needsUpdate = true;
    }
  }

  markSurfaceDirty() {
    this.colorTexture.needsUpdate = true;
    this.heightTexture.needsUpdate = true;
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    if (width === this.lastResizeWidth && height === this.lastResizeHeight) {
      return;
    }
    this.lastResizeWidth = width;
    this.lastResizeHeight = height;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  orbitBy(deltaX, deltaY) {
    this.yaw += deltaX * .006;
    this.pitch = clamp(this.pitch + deltaY * .005, -.38, .42);
    if (this.limitedOrbit) {
      this.yaw = clamp(this.yaw, -.72, .72);
    }
    this.updateCamera();
  }

  zoomBy(delta) {
    this.distance = clamp(this.distance + delta, 2.85, 5.7);
    this.updateCamera();
  }

  updateCamera() {
    const horizontal = Math.cos(this.pitch) * this.distance;
    this.camera.position.set(
      Math.sin(this.yaw) * horizontal,
      Math.sin(this.pitch) * this.distance + .06,
      Math.cos(this.yaw) * horizontal
    );
    this.camera.lookAt(this.cameraTarget);
  }

  update(delta) {
    if (this.autoRotate) {
      this.yaw += delta * this.autoSpeed;
      this.updateCamera();
    }
    this.updateChips(delta);
  }

  updateChips(delta) {
    let changed = false;
    for (let index = 0; index < this.chips.length; index += 1) {
      const chip = this.chips[index];
      if (!chip.active) {
        continue;
      }
      chip.life -= delta;
      if (chip.life <= 0) {
        chip.active = false;
        this.chipDummy.position.set(0, 0, -20);
        this.chipDummy.scale.setScalar(0);
        this.chipDummy.updateMatrix();
        this.chipMesh.setMatrixAt(index, this.chipDummy.matrix);
        changed = true;
        continue;
      }

      chip.velocity.y -= 3.9 * delta;
      chip.position.addScaledVector(chip.velocity, delta);
      if (chip.position.y < -1.28) {
        chip.position.y = -1.28;
        chip.velocity.y *= -.22;
        chip.velocity.x *= .72;
        chip.velocity.z *= .72;
      }
      chip.rotation.addScaledVector(chip.spin, delta);
      const fade = Math.min(1, chip.life / .22);
      this.chipDummy.position.copy(chip.position);
      this.chipDummy.rotation.set(chip.rotation.x, chip.rotation.y, chip.rotation.z);
      this.chipDummy.scale.setScalar(chip.scale * fade);
      this.chipDummy.updateMatrix();
      this.chipMesh.setMatrixAt(index, this.chipDummy.matrix);
      changed = true;
    }
    if (changed) {
      this.chipMesh.instanceMatrix.needsUpdate = true;
    }
  }

  spawnChips(point, kind = "chisel") {
    const count = kind === "chisel" ? 7 : kind === "sand" ? 3 : kind === "polish" ? 2 : 3;
    const baseScale = kind === "chisel" ? 1.1 : kind === "sand" ? .65 : .45;
    for (let amount = 0; amount < count; amount += 1) {
      const chip = this.chips.find((item) => !item.active);
      if (!chip) {
        return;
      }
      chip.active = true;
      chip.position.set(
        point.x + (Math.random() - .5) * .035,
        point.y + (Math.random() - .5) * .035,
        point.z + .025
      );
      chip.velocity.set(
        (Math.random() - .5) * 1.05,
        .32 + Math.random() * .78,
        .16 + Math.random() * .62
      );
      chip.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      chip.spin.set((Math.random() - .5) * 6, (Math.random() - .5) * 6, (Math.random() - .5) * 6);
      chip.scale = baseScale * (.55 + Math.random() * .9);
      chip.maxLife = .65 + Math.random() * .8;
      chip.life = chip.maxLife;
    }
  }

  getPointerUV(event) {
    const rect = this.canvas.getBoundingClientRect();
    this.pointer.set(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const hit = new THREE.Vector3();
    if (!this.raycaster.ray.intersectPlane(this.rayPlane, hit)) {
      return null;
    }
    if (Math.abs(hit.x) > 1.075 || Math.abs(hit.y) > 1.075) {
      return null;
    }
    return {
      u: clamp((hit.x + 1.06) / 2.12, 0, 1),
      v: clamp((hit.y + 1.06) / 2.12, 0, 1),
      point: hit
    };
  }

  uvToScreen(u, v) {
    this.camera.updateMatrixWorld();
    const point = new THREE.Vector3((u - .5) * 2.12, (v - .5) * 2.12, .145);
    const projected = point.project(this.camera);
    const rect = this.canvas.getBoundingClientRect();
    return {
      x: (projected.x + 1) * .5 * rect.width,
      y: (-projected.y + 1) * .5 * rect.height,
      world: point
    };
  }

  render() {
    this.resize();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.resizeObserver?.disconnect();
    this.renderer.dispose();
    this.surfaceMaterial?.dispose();
    this.colorTexture?.dispose();
    this.heightTexture?.dispose();
  }
}

class ModelScene {
  constructor(canvas, sourceModel, options = {}) {
    this.canvas = canvas;
    this.options = options;
    this.autoRotate = Boolean(options.autoRotate);
    this.autoSpeed = Number(options.autoSpeed) || .08;
    this.yaw = options.yaw || 0;
    this.pitch = options.pitch || .035;
    this.distance = options.distance || 3.25;
    this.target = new THREE.Vector3(options.targetX || 0, options.targetY || 0, 0);
    this.lastWidth = 0;
    this.lastHeight = 0;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance"
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = .96;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setPixelRatio(Math.min(1.8, window.devicePixelRatio || 1));

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(33, 1, .1, 80);
    this.scene.add(this.camera);
    this.createLights();

    this.model = sourceModel.clone(true);
    this.model.traverse((object) => {
      if (!object.isMesh) {
        return;
      }
      object.castShadow = true;
      object.receiveShadow = true;
      if (object.geometry && !object.geometry.attributes.normal) {
        object.geometry.computeVertexNormals();
      }
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      materials.forEach((material) => {
        if (!material) {
          return;
        }
        material.roughness = .72;
        material.metalness = .02;
        material.envMapIntensity = .9;
        if (material.normalScale) {
          material.normalScale.set(1.15, 1.15);
        }
        ["map", "normalMap"].forEach((key) => {
          if (material[key]) {
            material[key].anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
            material[key].needsUpdate = true;
          }
        });
      });
    });

    const bounds = new THREE.Box3().setFromObject(this.model);
    const size = bounds.getSize(new THREE.Vector3());
    const scale = 2.18 / Math.max(size.x, size.y);
    this.model.scale.setScalar(scale);
    this.model.updateMatrixWorld(true);
    const scaledBounds = new THREE.Box3().setFromObject(this.model);
    const scaledCenter = scaledBounds.getCenter(new THREE.Vector3());
    this.model.position.sub(scaledCenter);

    this.modelGroup = new THREE.Group();
    this.modelGroup.add(this.model);
    this.scene.add(this.modelGroup);

    this.resize();
    this.updateCamera();
    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(canvas.parentElement || canvas);
  }

  createLights() {
    this.scene.add(new THREE.HemisphereLight(0xf5efe5, 0x5a5b55, 1.25));

    const key = new THREE.DirectionalLight(0xfff4e1, 2.8);
    key.position.set(-3.1, 3.8, 4.5);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -3;
    key.shadow.camera.right = 3;
    key.shadow.camera.top = 3;
    key.shadow.camera.bottom = -3;
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0xc6d4cd, .85);
    fill.position.set(3.3, .6, 3.4);
    this.scene.add(fill);

    const rim = new THREE.DirectionalLight(0xd2b28f, .9);
    rim.position.set(1.8, 2.4, -3.6);
    this.scene.add(rim);
  }

  resize() {
    const rect = this.canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    if (width === this.lastWidth && height === this.lastHeight) {
      return;
    }
    this.lastWidth = width;
    this.lastHeight = height;
    this.renderer.setSize(width, height, false);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  orbitBy(deltaX, deltaY) {
    this.yaw += deltaX * .006;
    this.pitch = clamp(this.pitch + deltaY * .005, -.4, .42);
    this.updateCamera();
  }

  zoomBy(delta) {
    this.distance = clamp(this.distance + delta, 2.35, 5.3);
    this.updateCamera();
  }

  updateCamera() {
    const horizontal = Math.cos(this.pitch) * this.distance;
    this.camera.position.set(
      Math.sin(this.yaw) * horizontal,
      Math.sin(this.pitch) * this.distance + .05,
      Math.cos(this.yaw) * horizontal
    );
    this.camera.lookAt(this.target);
  }

  update(delta) {
    if (this.autoRotate) {
      this.yaw += delta * this.autoSpeed;
      this.updateCamera();
    }
  }

  render() {
    this.resize();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.resizeObserver?.disconnect();
    this.renderer.dispose();
  }
}

class SculptSurface {
  constructor(content) {
    this.content = content;
    this.currentStep = 0;
    this.difficulty = "normal";
    this.brushScale = 1;
    this.preview = false;
    this.maskCanvas = createCanvas();
    this.maskCtx = this.maskCanvas.getContext("2d", { willReadFrequently: true });
    this.strokeCanvas = createCanvas();
    this.strokeCtx = this.strokeCanvas.getContext("2d");
    this.colorCanvas = createCanvas();
    this.colorCtx = this.colorCanvas.getContext("2d");
    this.heightCanvas = createCanvas();
    this.heightCtx = this.heightCanvas.getContext("2d");
    this.tempCanvas = createCanvas();
    this.tempCtx = this.tempCanvas.getContext("2d");
    this.hatchCanvas = createCanvas(22);
    const hatchCtx = this.hatchCanvas.getContext("2d");
    hatchCtx.clearRect(0, 0, 22, 22);
    hatchCtx.strokeStyle = "rgba(44, 50, 45, .13)";
    hatchCtx.lineWidth = 1;
    hatchCtx.beginPath();
    hatchCtx.moveTo(-6, 22);
    hatchCtx.lineTo(22, -6);
    hatchCtx.stroke();
    this.hatchPattern = this.colorCtx.createPattern(this.hatchCanvas, "repeat");
    this.baseColor = cloneCanvas(content.blank);
    this.baseHeight = cloneCanvas(content.heights[0]);
    this.targetColor = content.targets[0];
    this.targetHeight = content.heights[0];
    this.regionMask = content.regions[0];
    this.progress = 0;
    this.strokes = [];
    this.completed = false;
    this.dirty = true;
    this.lastProgressAt = 0;
  }

  setDifficulty(difficulty) {
    this.difficulty = difficulty === "easy" ? "easy" : "normal";
  }

  setBrushScale(scale) {
    this.brushScale = clamp(scale, .55, 1.8);
  }

  getTarget() {
    return this.difficulty === "easy" ? STEPS[this.currentStep].easyTarget : STEPS[this.currentStep].target;
  }

  setStage(stepIndex, strokes = [], completed = false) {
    this.currentStep = clamp(stepIndex, 0, STEPS.length - 1);
    this.strokes = strokes.map((stroke) => ({
      points: stroke.points.map((point) => ({ x: point.x, y: point.y }))
    }));
    this.completed = completed;
    this.targetColor = this.content.targets[this.currentStep];
    this.targetHeight = this.content.heights[this.currentStep];
    this.regionMask = this.content.regions[this.currentStep];

    if (this.currentStep === 0) {
      this.baseColor = cloneCanvas(this.content.blank);
      this.baseHeight = cloneCanvas(this.content.heights[0]);
    } else {
      const baseIndex = this.currentStep - 1;
      this.baseColor = cloneCanvas(this.content.targets[baseIndex]);
      this.baseHeight = cloneCanvas(this.content.heights[baseIndex]);
    }

    this.maskCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    if (completed) {
      this.maskCtx.fillStyle = "#fff";
      this.maskCtx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.progress = 1;
    } else {
      for (const stroke of this.strokes) {
        this.replayStroke(stroke);
      }
      this.refreshProgress(true);
    }
    this.composite();
  }

  getTool() {
    return TOOLS.find((tool) => tool.step === this.currentStep) || null;
  }

  getBrush() {
    const tool = this.getTool();
    if (!tool) {
      return null;
    }
    return {
      ...tool,
      radius: tool.radius * this.brushScale
    };
  }

  replayStroke(stroke) {
    if (!stroke.points.length) {
      return;
    }
    if (stroke.points.length === 1) {
      this.stampSegment(stroke.points[0], stroke.points[0], false);
      return;
    }
    for (let index = 1; index < stroke.points.length; index += 1) {
      this.stampSegment(stroke.points[index - 1], stroke.points[index], false);
    }
  }

  drawDab(ctx, x, y, brush, alpha, rotation = 0) {
    ctx.save();
    if (brush.softness > .4) {
      const gradient = ctx.createRadialGradient(
        x,
        y,
        Math.max(0, brush.radius * (1 - brush.softness)),
        x,
        y,
        brush.radius
      );
      gradient.addColorStop(0, `rgba(255,255,255,${alpha})`);
      gradient.addColorStop(.6, `rgba(255,255,255,${alpha * .55})`);
      gradient.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(x - brush.radius, y - brush.radius, brush.radius * 2, brush.radius * 2);
    } else if (brush.square) {
      ctx.translate(x, y);
      ctx.rotate(rotation);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fillRect(-brush.radius, -brush.radius, brush.radius * 2, brush.radius * 2);
    } else {
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, brush.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawDabLine(ctx, from, to, brush) {
    const distance = Math.hypot(to.x - from.x, to.y - from.y);
    const spacing = Math.max(.9, brush.radius * .17);
    const count = Math.max(1, Math.ceil(distance / spacing));
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    for (let index = 0; index <= count; index += 1) {
      const amount = index / count;
      this.drawDab(
        ctx,
        from.x + (to.x - from.x) * amount,
        from.y + (to.y - from.y) * amount,
        brush,
        brush.opacity,
        angle + (brush.square ? .08 : 0)
      );
    }
  }

  stampSegment(fromUV, toUV, register = true) {
    const brush = this.getBrush();
    if (!brush) {
      return;
    }
    const from = { x: fromUV.x * TEXTURE_SIZE, y: (1 - fromUV.y) * TEXTURE_SIZE };
    const to = { x: toUV.x * TEXTURE_SIZE, y: (1 - toUV.y) * TEXTURE_SIZE };

    if (this.currentStep === 2) {
      this.strokeCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.drawDabLine(this.strokeCtx, from, to, brush);
      this.maskCtx.save();
      this.maskCtx.globalAlpha = .09;
      this.maskCtx.drawImage(this.strokeCanvas, 0, 0);
      this.maskCtx.restore();
      this.strokeCtx.globalCompositeOperation = "destination-in";
      this.strokeCtx.drawImage(this.regionMask, 0, 0);
      this.strokeCtx.globalCompositeOperation = "source-over";
      this.maskCtx.drawImage(this.strokeCanvas, 0, 0);
    } else {
      this.strokeCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.drawDabLine(this.strokeCtx, from, to, brush);
      this.maskCtx.drawImage(this.strokeCanvas, 0, 0);
    }

    this.dirty = true;
    if (register) {
      this.refreshProgress(false);
    }
  }

  composite() {
    const color = this.colorCtx;
    color.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    color.drawImage(this.preview ? this.targetColor : this.baseColor, 0, 0);

    if (this.preview) {
      color.drawImage(this.targetColor, 0, 0);
    } else {
      color.save();
      color.globalCompositeOperation = "source-atop";
      color.fillStyle = this.hatchPattern;
      color.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      color.restore();

      this.tempCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.tempCtx.drawImage(this.targetColor, 0, 0);
      this.tempCtx.globalCompositeOperation = "destination-in";
      this.tempCtx.drawImage(this.maskCanvas, 0, 0);
      this.tempCtx.globalCompositeOperation = "source-over";
      color.drawImage(this.tempCanvas, 0, 0);

      this.tempCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.tempCtx.drawImage(this.maskCanvas, 0, 0);
      this.tempCtx.globalCompositeOperation = "source-in";
      this.tempCtx.fillStyle = "rgba(198, 226, 208, .16)";
      this.tempCtx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.tempCtx.globalCompositeOperation = "source-over";
      color.save();
      color.globalCompositeOperation = "screen";
      color.drawImage(this.tempCanvas, 0, 0);
      color.restore();
    }

    const height = this.heightCtx;
    height.fillStyle = "#000";
    height.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    height.drawImage(this.preview ? this.targetHeight : this.baseHeight, 0, 0);

    if (!this.preview) {
      this.tempCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
      this.tempCtx.drawImage(this.targetHeight, 0, 0);
      this.tempCtx.globalCompositeOperation = "destination-in";
      this.tempCtx.drawImage(this.maskCanvas, 0, 0);
      this.tempCtx.globalCompositeOperation = "source-over";
      height.globalCompositeOperation = "lighter";
      height.drawImage(this.tempCanvas, 0, 0);
      height.globalCompositeOperation = "source-over";
    }

    this.dirty = false;
  }

  refreshProgress(force = false) {
    const now = performance.now();
    if (!force && now - this.lastProgressAt < 64) {
      return this.progress;
    }
    this.lastProgressAt = now;
    if (this.completed) {
      this.progress = 1;
      return 1;
    }
    const visible = this.maskCtx.getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data;
    const region = this.regionMask.getContext("2d", { willReadFrequently: true })
      .getImageData(0, 0, TEXTURE_SIZE, TEXTURE_SIZE).data;
    let done = 0;
    let total = 0;
    for (let y = 6; y < TEXTURE_SIZE - 6; y += 3) {
      for (let x = 6; x < TEXTURE_SIZE - 6; x += 3) {
        const alphaIndex = (y * TEXTURE_SIZE + x) * 4 + 3;
        const regionAlpha = region[alphaIndex];
        if (!regionAlpha) {
          continue;
        }
        total += regionAlpha;
        done += visible[alphaIndex] * regionAlpha / 255;
      }
    }
    this.progress = total > 0 ? clamp(done / total, 0, 1) : 0;
    return this.progress;
  }

  setPreview(enabled) {
    this.preview = Boolean(enabled);
    this.composite();
  }

  beginDemoReveal() {
    this.demoBaseMask = cloneCanvas(this.maskCanvas);
  }

  revealDemoPortion(portion) {
    if (!this.demoBaseMask) {
      this.beginDemoReveal();
    }
    const amount = clamp(portion, 0, 1);
    this.maskCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    this.maskCtx.drawImage(this.demoBaseMask, 0, 0);
    this.maskCtx.save();
    this.maskCtx.beginPath();
    this.maskCtx.rect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE * amount);
    this.maskCtx.clip();
    this.maskCtx.drawImage(this.regionMask, 0, 0);
    this.maskCtx.restore();
    this.dirty = true;
    this.refreshProgress(true);
    return this.progress;
  }

  commitStroke(points) {
    if (!points.length) {
      return;
    }
    this.strokes.push({
      points: points.map((point) => ({ x: point.x, y: point.y }))
    });
    if (this.strokes.length > 80) {
      this.strokes.splice(0, this.strokes.length - 80);
    }
    this.refreshProgress(true);
  }

  undo() {
    if (!this.strokes.length || this.completed) {
      return false;
    }
    this.strokes.pop();
    const strokes = this.strokes.slice();
    this.setStage(this.currentStep, strokes, false);
    return true;
  }

  reset() {
    if (this.currentStep === 0 || this.completed) {
      return false;
    }
    this.strokes = [];
    this.maskCtx.clearRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    this.progress = 0;
    this.composite();
    return true;
  }

  complete() {
    if (this.currentStep === 0 || this.completed) {
      return false;
    }
    this.completed = true;
    this.progress = 1;
    this.maskCtx.fillStyle = "#fff";
    this.maskCtx.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    this.composite();
    return true;
  }

  serializeStrokes() {
    return this.strokes.map((stroke) => ({
      points: stroke.points.map((point) => ({ x: point.x, y: point.y }))
    }));
  }
}

class CarvingApp {
  constructor(content, brickModel) {
    this.content = content;
    this.brickModel = brickModel;
    this.save = loadSave();
    this.screen = "home";
    this.orbitMode = false;
    this.previewing = false;
    this.activeStroke = null;
    this.activePointerId = null;
    this.pointers = new Map();
    this.gesture = null;
    this.transitionTimer = 0;
    this.idleTimer = 0;
    this.lastUiAt = 0;
    this.demoMode = new URLSearchParams(location.search).has("demo");
    this.selectedTool = null;
    this.wrongAttempts = 0;
    this.failed = false;
    this.timerInterval = 0;
    this.demoRunning = false;
    this.demoToken = 0;
    this.sculpt = new SculptSurface(content);
    this.sculpt.setDifficulty(this.save.difficulty);
    this.sculpt.setBrushScale(this.save.brushScale);

    this.homeScene = new ModelScene(ELEMENTS.homeCanvas, brickModel, {
      autoRotate: true,
      autoSpeed: .055,
      yaw: -.18,
      pitch: .035,
      targetX: 0,
      distance: 3.55
    });
    this.gameScene = new MuseumScene(ELEMENTS.gameCanvas, {
      colorCanvas: this.sculpt.colorCanvas,
      heightCanvas: this.sculpt.heightCanvas,
      limitedOrbit: true,
      yaw: 0,
      pitch: .015,
      distance: 4.05
    });
    this.resultScene = new ModelScene(ELEMENTS.resultCanvas, brickModel, {
      autoRotate: true,
      autoSpeed: .055,
      yaw: .26,
      pitch: .045,
      distance: 3.42
    });

    this.bindEvents();
    this.bindExhibitOrbit(ELEMENTS.homeCanvas, this.homeScene);
    this.bindExhibitOrbit(ELEMENTS.resultCanvas, this.resultScene);
    this.bindGamePointer();
    this.renderToolList();
    this.renderProcessList();
    this.applySoundState();
    this.setScreen("home");
    this.updateAllUi();
    this.startTimerLoop();
    this.animate(performance.now());

    window.requestAnimationFrame(() => {
      ELEMENTS.loadingScreen.classList.add("is-hidden");
      ELEMENTS.loadingBar.style.width = "100%";
      clearTimeout(window.__v4LoadingWatchdog);
      ELEMENTS.homeCanvas.parentElement?.classList.add("is-ready");
    });
  }

  setScreen(name) {
    this.screen = name;
    Object.entries(ELEMENTS.screens).forEach(([key, screen]) => {
      screen.classList.toggle("is-active", key === name);
    });
    document.body.dataset.screen = name;
    ELEMENTS.headerBackButton.hidden = name === "home";
    if (name === "levels") {
      this.updateHomeUi();
    } else if (name === "gallery") {
      this.updateGalleryUi();
    } else if (name === "home") {
      this.updateHomeUi();
    }
  }

  getThreshold(stepIndex = this.save.currentStep) {
    return this.save.difficulty === "easy" ? STEPS[stepIndex].easyTarget : STEPS[stepIndex].target;
  }

  getElapsedMs() {
    if (this.save.finishedTimeMs) {
      return this.save.finishedTimeMs;
    }
    if (!this.save.runStartedAt) {
      return this.save.elapsedMs || 0;
    }
    return this.save.elapsedMs + Math.max(0, Date.now() - this.save.runStartedAt);
  }

  getStarCount(elapsedMs) {
    if (elapsedMs <= 3 * 60 * 1000) {
      return 3;
    }
    if (elapsedMs <= 5 * 60 * 1000) {
      return 2;
    }
    return 1;
  }

  formatTime(milliseconds) {
    const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  }

  updateTimerUi() {
    const elapsed = this.getElapsedMs();
    const stars = this.getStarCount(elapsed);
    ELEMENTS.timerValue.textContent = this.formatTime(elapsed);
    ELEMENTS.timerTarget.textContent = stars === 3
      ? "三星目标 03:00"
      : stars === 2
        ? "当前二星 · 三星需 03:00"
        : "当前一星 · 二星需 05:00";
  }

  startTimerLoop() {
    clearInterval(this.timerInterval);
    this.timerInterval = window.setInterval(() => {
      if (this.screen === "game" && !this.failed) {
        this.updateTimerUi();
      }
    }, 1000);
  }

  getOverallProgress() {
    let total = 0;
    for (let index = 0; index < STEPS.length; index += 1) {
      if (this.save.completed[index]) {
        total += 1;
      } else if (index === this.save.currentStep) {
        const target = Math.max(.001, this.getThreshold(index));
        total += clamp((this.save.progress[index] || 0) / target, 0, .99);
      }
    }
    return total / STEPS.length;
  }

  isAllComplete() {
    return this.save.completed.every(Boolean);
  }

  saveNow() {
    this.save.progress[this.save.currentStep] = this.sculpt.progress || this.save.progress[this.save.currentStep];
    persistSave(this.save);
  }

  startGame(options = {}) {
    audio.ensure();
    audio.startAmbient();
    clearTimeout(this.transitionTimer);
    this.failed = false;
    ELEMENTS.failModal.hidden = true;
    this.orbitMode = false;
    ELEMENTS.orbitButton.classList.remove("is-active");

    if (options.fresh) {
      this.save = {
        ...defaultSave(),
        difficulty: this.save.difficulty,
        brushScale: this.save.brushScale,
        muted: this.save.muted,
        runStartedAt: Date.now()
      };
      this.sculpt = new SculptSurface(this.content);
      this.sculpt.setDifficulty(this.save.difficulty);
      this.sculpt.setBrushScale(this.save.brushScale);
      this.gameScene.setSurface(this.sculpt.colorCanvas, this.sculpt.heightCanvas);
    }

    if (!this.save.runStartedAt) {
      this.save.runStartedAt = Date.now();
    }

    if (this.save.crashed) {
      this.setScreen("game");
      this.failGame();
      return;
    }

    if (this.isAllComplete() && !options.fresh) {
      this.openResult();
      return;
    }

    let step = this.save.currentStep;
    if (this.save.completed[step] && step < STEPS.length - 1) {
      step = this.save.completed.findIndex((complete) => !complete);
      if (step < 0) {
        step = STEPS.length - 1;
      }
    }
    this.setScreen("game");
    this.enterStep(step, true);
    window.setTimeout(() => this.gameScene.resize(), 80);
  }

  enterStep(stepIndex, restoring = false) {
    this.demoToken += 1;
    this.demoRunning = false;
    const step = clamp(stepIndex, 0, STEPS.length - 1);
    if (step > 0 && !this.save.completed[step - 1] && step > this.save.currentStep) {
      return;
    }
    this.save.currentStep = step;
    this.selectedTool = null;
    this.wrongAttempts = 0;
    ELEMENTS.selectedToolStatus.textContent = step === 0
      ? "观察砖坯，进入打磨后选择工具"
      : `请从工具台选择「${STEPS[step].tool}」`;
    ELEMENTS.selectedToolStatus.style.color = "";
    const strokes = restoring ? (this.save.strokes[step] || []) : [];
    if (!restoring) {
      this.save.strokes[step] = strokes;
    }
    this.sculpt.setDifficulty(this.save.difficulty);
    this.sculpt.setBrushScale(this.save.brushScale);
    this.sculpt.setStage(step, strokes, Boolean(this.save.completed[step]));
    this.save.progress[step] = this.sculpt.progress;
    this.gameScene.markSurfaceDirty();
    this.updateAllUi();
    this.saveNow();
    this.scheduleIdleHint();
    this.resetPointerState();
    this.updateTimerUi();
  }

  nextStep() {
    if (this.save.currentStep === 0) {
      this.save.completed[0] = true;
      this.save.progress[0] = 1;
      this.enterStep(1);
      audio.tone(440, .28, "sine", .025);
      return;
    }
    if (!this.save.completed[this.save.currentStep]) {
      return;
    }
    if (this.save.currentStep < STEPS.length - 1) {
      clearTimeout(this.transitionTimer);
      this.enterStep(this.save.currentStep + 1);
    } else {
      this.openResult();
    }
  }

  completeCurrentStep(options = {}) {
    const stepIndex = this.save.currentStep;
    if (stepIndex === 0 || this.save.completed[stepIndex]) {
      return false;
    }
    this.sculpt.complete();
    this.gameScene.markSurfaceDirty();
    this.save.completed[stepIndex] = true;
    this.save.progress[stepIndex] = 1;
    this.save.strokes[stepIndex] = this.sculpt.serializeStrokes();
    if (stepIndex === STEPS.length - 1) {
      this.save.collected = true;
      this.save.finishedTimeMs = this.getElapsedMs();
      this.save.stars = this.getStarCount(this.save.finishedTimeMs);
    }
    this.saveNow();
    this.updateAllUi();
    this.playCompletionFeedback();
    if (!options.silent) {
      this.showToast(`「${STEPS[stepIndex].name}」完成，工序印记已落。`, "success");
    }
    clearTimeout(this.transitionTimer);
    if (stepIndex < STEPS.length - 1) {
      this.transitionTimer = window.setTimeout(() => {
        this.enterStep(stepIndex + 1);
      }, 1550);
    } else {
      this.transitionTimer = window.setTimeout(() => this.openResult(), 1500);
    }
    return true;
  }

  playCompletionFeedback() {
    audio.complete();
    ELEMENTS.gameCanvasShell.classList.remove("is-complete");
    void ELEMENTS.gameCanvasShell.offsetWidth;
    ELEMENTS.gameCanvasShell.classList.add("is-complete");
    this.gameScene.spawnChips(new THREE.Vector3(0, .18, .18), "chisel");
    window.setTimeout(() => {
      ELEMENTS.gameCanvasShell.classList.remove("is-complete");
    }, 1600);
  }

  async runAutoDemo() {
    const stepIndex = this.save.currentStep;
    if (this.demoRunning || this.failed || stepIndex === 0 || this.save.completed[stepIndex]) {
      return;
    }
    const token = ++this.demoToken;
    this.demoRunning = true;
    this.selectedTool = stepIndex;
    ELEMENTS.selectedToolStatus.textContent = `自动选择：${STEPS[stepIndex].tool}，演示制作中`;
    ELEMENTS.selectedToolStatus.style.color = "var(--jade-deep)";
    this.updateToolUi();
    this.applyCursorToolStyle();
    this.updateCursorSize();
    this.sculpt.beginDemoReveal();
    const duration = stepIndex === 2 ? 5200 : 4300;
    const startedAt = performance.now();
    let lastChipAt = 0;

    return new Promise((resolve) => {
      const tick = (now) => {
        if (
          token !== this.demoToken ||
          this.screen !== "game" ||
          this.save.currentStep !== stepIndex ||
          this.failed
        ) {
          this.demoRunning = false;
          ELEMENTS.carveCursor.classList.remove("is-visible");
          resolve();
          return;
        }

        const amount = clamp((now - startedAt) / duration, 0, 1);
        const progress = this.sculpt.revealDemoPortion(amount);
        this.save.progress[stepIndex] = progress;
        this.gameScene.markSurfaceDirty();
        this.updateStageUi();

        const u = .5 + Math.sin(amount * Math.PI * (stepIndex === 2 ? 8 : 5)) * .34;
        const v = 1 - amount * .96;
        const screenPoint = this.gameScene.uvToScreen(u, v);
        ELEMENTS.carveCursor.style.left = `${screenPoint.x}px`;
        ELEMENTS.carveCursor.style.top = `${screenPoint.y}px`;
        ELEMENTS.carveCursor.classList.add("is-visible");
        this.applyCursorToolStyle();
        this.updateCursorSize();

        if (now - lastChipAt > 130) {
          lastChipAt = now;
          this.gameScene.spawnChips(screenPoint.world, this.sculpt.getTool()?.kind || "chisel");
          audio.tool(this.sculpt.getTool()?.kind || "chisel");
        }

        if (amount < 1) {
          window.requestAnimationFrame(tick);
          return;
        }

        this.sculpt.revealDemoPortion(1);
        this.sculpt.composite();
        this.gameScene.markSurfaceDirty();
        this.save.progress[stepIndex] = 1;
        this.demoRunning = false;
        ELEMENTS.carveCursor.classList.remove("is-visible");
        this.completeCurrentStep({ silent: true });
        resolve();
      };
      window.requestAnimationFrame(tick);
    });
  }

  checkCompletion() {
    const stepIndex = this.save.currentStep;
    if (stepIndex === 0 || this.save.completed[stepIndex]) {
      return;
    }
    const progress = this.sculpt.refreshProgress(true);
    this.save.progress[stepIndex] = progress;
    this.updateStageUi();
    if (progress + .0001 >= this.getThreshold(stepIndex)) {
      this.completeCurrentStep();
    }
  }

  updateAllUi() {
    this.updateHomeUi();
    this.updateToolUi();
    this.updateProcessUi();
    this.updateStageUi();
    this.updateGalleryUi();
  }

  updateHomeUi() {
    const overall = this.getOverallProgress();
    const percent = Math.round(overall * 100);
    const nextIncomplete = this.save.completed.findIndex((complete) => !complete);
    const displayStep = nextIncomplete >= 0 ? nextIncomplete : STEPS.length - 1;
    ELEMENTS.homeProgressBar.style.width = `${percent}%`;
    ELEMENTS.homeProgressValue.textContent = `${percent}%`;
    ELEMENTS.homeProgressTitle.textContent = percent === 0
      ? "尚未开始"
      : this.isAllComplete()
        ? "作品已完成"
        : `进行至 · ${STEPS[displayStep].name}`;
    ELEMENTS.continueLabel.textContent = this.isAllComplete()
      ? "查看三维成品"
      : percent > 0
        ? "继续雕刻"
        : "开始雕刻";
    ELEMENTS.levelStatus.textContent = this.isAllComplete()
      ? `已完成 · ${this.save.stars || 1} 星`
      : percent > 0
        ? `进行中 · ${percent}%`
        : "尚未开始";
  }

  updateGalleryUi() {
    ELEMENTS.mainCollectionCard.classList.toggle("is-locked", !this.save.collected);
    const stars = this.save.stars || 0;
    ELEMENTS.collectionStatus.textContent = this.save.collected
      ? `已收录 · ${"★".repeat(Math.max(1, stars))}`
      : "未收录";
    const lock = ELEMENTS.mainCollectionCard.querySelector(".collection-lock");
    if (lock) {
      lock.hidden = this.save.collected;
    }
  }

  renderToolList() {
    ELEMENTS.toolList.innerHTML = TOOLS.map((tool) => `
      <button class="tool-card ${tool.slotClass}${tool.decoy ? " is-decoy" : ""}" type="button" data-tool-step="${tool.step}">
        <span class="tool-icon"><svg><use href="#${tool.icon}"></use></svg></span>
        <span class="tool-copy">
          <strong>${tool.name}</strong>
          <small>${tool.description}</small>
        </span>
        <svg class="tool-state"><use href="#i-lock"></use></svg>
        <i data-tool-progress="${tool.step}"></i>
      </button>
    `).join("");

    ELEMENTS.toolList.querySelectorAll("[data-tool-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const step = Number(button.dataset.toolStep);
        this.selectTool(step);
      });
    });
  }

  selectTool(step) {
    if (this.failed || this.save.currentStep === 0 || this.save.completed[this.save.currentStep]) {
      this.showToast("当前处于观察状态，请进入可雕刻工序后选择工具。");
      return;
    }
    this.selectedTool = step;
    const correct = step === this.save.currentStep;
    ELEMENTS.selectedToolStatus.textContent = correct
      ? `已选择：${STEPS[this.save.currentStep].tool}，可以开始制作`
      : "工具不匹配，尝试雕刻会损伤砖坯";
    ELEMENTS.selectedToolStatus.style.color = correct ? "var(--jade-deep)" : "var(--danger)";
    this.updateToolUi();
    this.applyCursorToolStyle();
    this.updateCursorSize();
    const button = ELEMENTS.toolList.querySelector(`[data-tool-step="${step}"]`);
    if (!correct && button) {
      button.classList.remove("is-wrong");
      void button.offsetWidth;
      button.classList.add("is-wrong");
    }
    if (correct) {
      this.showToast(`已拿起${STEPS[this.save.currentStep].tool}，左键或单指拖动开始制作。`);
    } else {
      this.showToast(`工具不合适。本工序需要「${STEPS[this.save.currentStep].tool}」。`, "error");
    }
  }

  updateDamageUi() {
    const pips = ELEMENTS.damageMeter.querySelectorAll("i");
    pips.forEach((pip, index) => {
      pip.classList.toggle("is-damaged", index < this.save.damage);
    });
  }

  updateToolUi() {
    ELEMENTS.toolList.querySelectorAll("[data-tool-step]").forEach((button) => {
      const step = Number(button.dataset.toolStep);
      const complete = Boolean(this.save.completed[step]);
      const selected = step === this.selectedTool;
      const correct = step === this.save.currentStep && !complete;
      button.classList.toggle("is-active", correct && selected);
      button.classList.toggle("is-selected", selected);
      button.classList.toggle("is-wrong", selected && !correct);
      button.disabled = this.failed || this.demoRunning ||
        this.save.currentStep === 0 || this.save.completed[this.save.currentStep];
      const stateIcon = button.querySelector(".tool-state use");
      if (stateIcon) {
        stateIcon.setAttribute("href", complete ? "#i-check" : selected ? "#i-check" : "#i-lock");
      }
      const bar = button.querySelector("[data-tool-progress]");
      if (bar) {
        const progress = complete ? 1 : correct ? (this.save.progress[step] || 0) : 0;
        bar.style.transform = `scaleX(${progress})`;
      }
    });
    document.querySelectorAll("[data-difficulty]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.difficulty === this.save.difficulty);
    });
    const value = Math.round(this.save.brushScale * 100);
    ELEMENTS.brushRange.value = String(value);
    ELEMENTS.brushValue.textContent = `${value}%`;
    const canCarve = this.selectedTool === this.save.currentStep &&
      this.save.currentStep > 0 &&
      !this.save.completed[this.save.currentStep] &&
      !this.failed;
    ELEMENTS.brushRange.disabled = !canCarve;
    ELEMENTS.brushMinus.disabled = !canCarve;
    ELEMENTS.brushPlus.disabled = !canCarve;
    if (this.selectedTool === null && this.save.currentStep > 0 && !this.failed) {
      ELEMENTS.selectedToolStatus.textContent = `请从工具台选择「${STEPS[this.save.currentStep].tool}」`;
      ELEMENTS.selectedToolStatus.style.color = "";
    }
    this.updateDamageUi();
  }

  renderProcessList() {
    ELEMENTS.processList.innerHTML = STEPS.map((step, index) => `
      <li class="process-item" data-process-step="${index}">
        <span class="process-state">${String(index + 1).padStart(2, "0")}</span>
        <span class="process-copy">
          <strong>${step.name}</strong>
          <small>${step.tool}</small>
        </span>
      </li>
    `).join("");
  }

  updateProcessUi() {
    ELEMENTS.processList.querySelectorAll("[data-process-step]").forEach((item) => {
      const index = Number(item.dataset.processStep);
      const complete = Boolean(this.save.completed[index]);
      const active = index === this.save.currentStep && !complete;
      item.classList.toggle("is-active", active);
      item.classList.toggle("is-done", complete);
      const state = item.querySelector(".process-state");
      if (state) {
        state.innerHTML = complete
          ? '<svg><use href="#i-check"></use></svg>'
          : String(index + 1).padStart(2, "0");
      }
    });
  }

  updateStageUi() {
    const stepIndex = this.save.currentStep;
    const step = STEPS[stepIndex];
    const threshold = this.getThreshold(stepIndex);
    const complete = Boolean(this.save.completed[stepIndex]);
    const progress = complete ? 1 : clamp(this.save.progress[stepIndex] || this.sculpt.progress || 0, 0, 1);
    const percent = Math.round(progress * 100);
    const overall = Math.round(this.getOverallProgress() * 100);

    ELEMENTS.overallValue.textContent = `${overall}%`;
    ELEMENTS.overallBar.style.width = `${overall}%`;
    ELEMENTS.stageCode.textContent = `${String(stepIndex + 1).padStart(2, "0")} · ${step.name}`;
    ELEMENTS.renderStatus.textContent = stepIndex === 0
      ? "青砖三维模型已就绪"
      : `实时浅浮雕 · ${percent}%`;
    ELEMENTS.stepIndex.textContent = step.numeral;
    ELEMENTS.stepName.textContent = step.name;
    ELEMENTS.stepTool.textContent = step.tool;
    ELEMENTS.instructionTitle.textContent = step.instructionTitle;
    const hasCorrectTool = this.selectedTool === stepIndex;
    ELEMENTS.instructionText.textContent = stepIndex > 0 && !complete && !hasCorrectTool
      ? `请先在左侧工具台拿起「${step.tool}」，错误工具会损伤砖坯。`
      : step.instructionText;
    ELEMENTS.stageProgressText.textContent = complete
      ? "工序完成"
      : stepIndex > 0 && !hasCorrectTool
        ? "待选工具"
        : `${percent}%`;
    ELEMENTS.targetText.textContent = stepIndex === 0 ? "进入下一序" : `目标 ${Math.round(threshold * 100)}%`;
    ELEMENTS.stagePercent.textContent = `${percent}%`;
    ELEMENTS.stageBar.style.width = `${percent}%`;
    ELEMENTS.targetMarker.style.left = `${stepIndex === 0 ? 100 : threshold * 100}%`;
    ELEMENTS.craftNoteIndex.textContent = String(stepIndex + 1).padStart(2, "0");
    ELEMENTS.craftNoteTitle.textContent = step.noteTitle;
    ELEMENTS.craftNoteText.textContent = step.note;
    ELEMENTS.undoButton.disabled = stepIndex === 0 || complete || !this.save.strokes[stepIndex]?.length;
    ELEMENTS.resetButton.disabled = stepIndex === 0 || complete || !this.save.strokes[stepIndex]?.length;
    ELEMENTS.demoButton.hidden = stepIndex === 0 || complete;
    ELEMENTS.demoButton.disabled = this.demoRunning || this.failed;
    ELEMENTS.nextButton.disabled = this.demoRunning || !(stepIndex === 0 || complete);
    ELEMENTS.nextButtonLabel.textContent = stepIndex === 0
      ? "进入打磨"
      : complete
        ? stepIndex === STEPS.length - 1
          ? "查看成品"
          : "进入下一序"
        : `进度 ${percent}%`;
    ELEMENTS.gameCanvasShell.classList.toggle("is-free-orbit", this.orbitMode);
    ELEMENTS.orbitButton.classList.toggle("is-active", this.orbitMode);
    ELEMENTS.orbitButton.textContent = "";
    ELEMENTS.orbitButton.insertAdjacentHTML(
      "beforeend",
      `<svg><use href="#i-rotate"></use></svg>${this.orbitMode ? "观察中" : "自由观察"}`
    );
    this.updateTimerUi();
  }

  setDifficulty(difficulty) {
    this.save.difficulty = difficulty === "easy" ? "easy" : "normal";
    this.sculpt.setDifficulty(this.save.difficulty);
    this.saveNow();
    this.updateToolUi();
    this.updateStageUi();
    this.checkCompletion();
    this.showToast(this.save.difficulty === "easy" ? "引导模式：笔刷更宽，完成阈值降低。" : "标准模式：按六道工序正常判定。");
  }

  setBrushScale(scale) {
    this.save.brushScale = clamp(scale, .55, 1.8);
    this.sculpt.setBrushScale(this.save.brushScale);
    this.saveNow();
    this.updateToolUi();
    this.updateCursorSize();
  }

  updateCursorSize() {
    const brush = this.sculpt.getBrush();
    const tool = TOOLS.find((item) => item.step === this.selectedTool);
    if (!brush || !tool || this.selectedTool !== this.save.currentStep) {
      ELEMENTS.carveCursor.style.width = "28px";
      ELEMENTS.carveCursor.style.height = "28px";
      return;
    }
    const scale = this.save.brushScale;
    const dimensions = {
      1: [clamp(52 * scale, 34, 130), clamp(38 * scale, 26, 95)],
      2: [clamp(84 * scale, 65, 135), 14],
      3: [clamp(86 * scale, 68, 145), 24],
      4: [clamp(76 * scale, 62, 125), 12],
      5: [clamp(40 * scale, 30, 68), clamp(29 * scale, 22, 52)]
    }[this.selectedTool] || [30, 30];
    ELEMENTS.carveCursor.style.width = `${dimensions[0]}px`;
    ELEMENTS.carveCursor.style.height = `${dimensions[1]}px`;
  }

  applyCursorToolStyle() {
    const tool = TOOLS.find((item) => item.step === this.selectedTool);
    const cursor = ELEMENTS.carveCursor;
    cursor.classList.remove(
      "cursor-sand",
      "cursor-pencil",
      "cursor-chisel",
      "cursor-knife",
      "cursor-stone",
      "cursor-wrong",
      "cursor-none"
    );
    cursor.classList.toggle("cursor-wrong", this.selectedTool !== null && this.selectedTool !== this.save.currentStep);
    cursor.classList.toggle("cursor-none", this.selectedTool === null);
    if (tool) {
      cursor.classList.add(tool.cursorClass);
    }
  }

  startNewGame() {
    clearTimeout(this.transitionTimer);
    this.selectedTool = null;
    this.wrongAttempts = 0;
    this.failed = false;
    ELEMENTS.failModal.hidden = true;
    this.save = {
      ...defaultSave(),
      difficulty: this.save.difficulty,
      brushScale: this.save.brushScale,
      muted: this.save.muted,
      runStartedAt: Date.now()
    };
    this.sculpt = new SculptSurface(this.content);
    this.sculpt.setDifficulty(this.save.difficulty);
    this.sculpt.setBrushScale(this.save.brushScale);
    this.gameScene.setSurface(this.sculpt.colorCanvas, this.sculpt.heightCanvas);
    this.saveNow();
    this.startGame();
  }

  openResult() {
    if (!this.save.finishedTimeMs) {
      this.save.finishedTimeMs = this.getElapsedMs();
      this.save.stars = this.getStarCount(this.save.finishedTimeMs);
    }
    if (!this.save.collected) {
      this.save.collected = true;
      persistSave(this.save);
    }
    const stars = Math.max(1, this.save.stars || this.getStarCount(this.save.finishedTimeMs));
    ELEMENTS.resultStars.textContent = `${"★ ".repeat(stars)}${"☆ ".repeat(3 - stars)}`.trim();
    ELEMENTS.resultStars.classList.toggle("is-one", stars === 1);
    ELEMENTS.resultStars.classList.toggle("is-two", stars === 2);
    ELEMENTS.resultTime.textContent = this.formatTime(this.save.finishedTimeMs);
    ELEMENTS.resultModal.hidden = false;
    this.updateGalleryUi();
    this.resultScene.autoRotate = true;
    window.setTimeout(() => this.resultScene.resize(), 80);
  }

  closeResult() {
    ELEMENTS.resultModal.hidden = true;
  }

  showToast(message, tone = "") {
    const toast = document.createElement("div");
    toast.className = `toast${tone ? ` is-${tone}` : ""}`;
    toast.textContent = message;
    ELEMENTS.toastRegion.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3400);
  }

  scheduleIdleHint() {
    clearTimeout(this.idleTimer);
    if (this.screen !== "game" || this.save.currentStep === 0 || this.save.completed[this.save.currentStep]) {
      return;
    }
    this.idleTimer = window.setTimeout(() => {
      if (this.screen === "game" && !this.activeStroke) {
        this.showToast(STEPS[this.save.currentStep].instructionText);
      }
    }, 8000);
  }

  applySoundState() {
    audio.setMuted(this.save.muted);
    ELEMENTS.soundButton.classList.toggle("is-muted", this.save.muted);
    ELEMENTS.soundButton.setAttribute("aria-label", this.save.muted ? "开启声音" : "关闭声音");
    const use = ELEMENTS.soundButton.querySelector("use");
    use.setAttribute("href", this.save.muted ? "#i-mute" : "#i-sound");
  }

  toggleSound() {
    this.save.muted = !this.save.muted;
    this.applySoundState();
    persistSave(this.save);
  }

  syncSculptSurface() {
    if (this.sculpt.dirty) {
      this.sculpt.composite();
      this.gameScene.markSurfaceDirty();
    }
  }

  animate(time) {
    const delta = Math.min(.04, this._lastTime ? (time - this._lastTime) / 1000 : .016);
    this._lastTime = time;

    this.syncSculptSurface();
    this.homeScene.update(delta);
    this.gameScene.update(delta);
    this.resultScene.update(delta);

    if (this.screen === "home") {
      this.homeScene.render();
    } else if (this.screen === "game") {
      this.gameScene.render();
    }
    if (!ELEMENTS.resultModal.hidden) {
      this.resultScene.render();
    }

    if (this.screen === "game" && this.save.currentStep > 0 && !this.save.completed[this.save.currentStep]) {
      const progress = this.sculpt.progress || 0;
      if (Math.abs(progress - (this.save.progress[this.save.currentStep] || 0)) > .002) {
        this.save.progress[this.save.currentStep] = progress;
        this.updateStageUi();
      }
    }

    window.requestAnimationFrame((nextTime) => this.animate(nextTime));
  }

  bindEvents() {
    document.querySelector("#brandHomeButton").addEventListener("click", () => {
      clearTimeout(this.transitionTimer);
      this.saveNow();
      this.setScreen("home");
    });
    document.querySelectorAll("[data-home]").forEach((button) => {
      button.addEventListener("click", () => this.setScreen("home"));
    });

    ELEMENTS.continueButton.addEventListener("click", () => {
      audio.ensure();
      audio.startAmbient();
      if (this.isAllComplete() && this.save.collected) {
        this.openResult();
      } else {
        this.startGame();
      }
    });
    document.querySelector("#levelsButton").addEventListener("click", () => this.setScreen("levels"));
    document.querySelector("#galleryButton").addEventListener("click", () => this.setScreen("gallery"));
    ELEMENTS.mainLevelCard.addEventListener("click", () => this.startGame());
    document.querySelector("#gameBackButton").addEventListener("click", () => {
      clearTimeout(this.transitionTimer);
      this.saveNow();
      this.setScreen("levels");
    });
    ELEMENTS.headerBackButton.addEventListener("click", () => {
      if (this.screen === "game") {
        this.saveNow();
        this.setScreen("levels");
      } else {
        this.setScreen("home");
      }
    });

    ELEMENTS.soundButton.addEventListener("click", () => {
      audio.ensure();
      audio.startAmbient();
      this.toggleSound();
    });

    document.querySelectorAll("[data-difficulty]").forEach((button) => {
      button.addEventListener("click", () => this.setDifficulty(button.dataset.difficulty));
    });

    ELEMENTS.brushRange.addEventListener("input", (event) => {
      this.setBrushScale(Number(event.target.value) / 100);
    });
    ELEMENTS.brushMinus.addEventListener("click", () => {
      this.setBrushScale(this.save.brushScale - .1);
    });
    ELEMENTS.brushPlus.addEventListener("click", () => {
      this.setBrushScale(this.save.brushScale + .1);
    });

    ELEMENTS.undoButton.addEventListener("click", () => {
      if (!this.sculpt.undo()) {
        return;
      }
      this.save.strokes[this.save.currentStep] = this.sculpt.serializeStrokes();
      this.save.progress[this.save.currentStep] = this.sculpt.progress;
      this.gameScene.markSurfaceDirty();
      this.saveNow();
      this.updateAllUi();
      this.showToast("已撤销当前工序最近一笔。");
    });

    ELEMENTS.resetButton.addEventListener("click", () => {
      if (!this.sculpt.reset()) {
        return;
      }
      this.save.strokes[this.save.currentStep] = [];
      this.save.progress[this.save.currentStep] = 0;
      this.gameScene.markSurfaceDirty();
      this.saveNow();
      this.updateAllUi();
      this.showToast("已重置当前工序，前序工序不受影响。");
    });

    ELEMENTS.hintButton.addEventListener("click", () => {
      this.showToast(STEPS[this.save.currentStep].instructionText);
    });

    ELEMENTS.demoButton.addEventListener("click", () => {
      this.runAutoDemo();
    });

    ELEMENTS.nextButton.addEventListener("click", () => this.nextStep());

    ELEMENTS.compareButton.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) {
        return;
      }
      this.previewing = true;
      this.sculpt.setPreview(true);
      this.gameScene.markSurfaceDirty();
      ELEMENTS.compareButton.classList.add("is-active");
      ELEMENTS.gameCanvas.setPointerCapture?.(event.pointerId);
    });
    const stopPreview = () => {
      if (!this.previewing) {
        return;
      }
      this.previewing = false;
      this.sculpt.setPreview(false);
      this.gameScene.markSurfaceDirty();
      ELEMENTS.compareButton.classList.remove("is-active");
    };
    ELEMENTS.compareButton.addEventListener("pointerup", stopPreview);
    ELEMENTS.compareButton.addEventListener("pointercancel", stopPreview);
    ELEMENTS.compareButton.addEventListener("pointerleave", (event) => {
      if (event.buttons === 0) {
        stopPreview();
      }
    });
    window.addEventListener("pointerup", stopPreview);
    window.addEventListener("blur", stopPreview);

    ELEMENTS.orbitButton.addEventListener("click", () => {
      this.orbitMode = !this.orbitMode;
      this.resetPointerState();
      this.updateStageUi();
      ELEMENTS.orientationHint.innerHTML = this.orbitMode
        ? '<svg><use href="#i-rotate"></use></svg>观察模式 · 拖动旋转'
        : '<svg><use href="#i-rotate"></use></svg>右键拖动观察';
      this.showToast(this.orbitMode ? "已切换为观察模式，拖动砖雕查看三维层次。" : "已返回雕刻模式，左键或单指拖动即可落刀。");
    });

    ELEMENTS.closeResultButton.addEventListener("click", () => this.closeResult());
    ELEMENTS.replayButton.addEventListener("click", () => {
      this.closeResult();
      this.startNewGame();
    });
    ELEMENTS.galleryResultButton.addEventListener("click", () => {
      this.closeResult();
      this.updateGalleryUi();
      this.setScreen("gallery");
    });
    ELEMENTS.resultModal.addEventListener("click", (event) => {
      if (event.target === ELEMENTS.resultModal) {
        this.closeResult();
      }
    });
    ELEMENTS.failRestartButton.addEventListener("click", () => {
      ELEMENTS.failModal.hidden = true;
      this.startNewGame();
    });
    ELEMENTS.failLevelsButton.addEventListener("click", () => {
      ELEMENTS.failModal.hidden = true;
      this.setScreen("levels");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        this.closeResult();
        if (!ELEMENTS.failModal.hidden) {
          ELEMENTS.failModal.hidden = true;
          this.setScreen("levels");
          return;
        }
        if (this.screen !== "home") {
          this.setScreen(this.screen === "game" ? "levels" : "home");
        }
      }
      if (event.key.toLowerCase() === "c" && !event.repeat && this.screen === "game") {
        this.previewing = true;
        this.sculpt.setPreview(true);
        this.gameScene.markSurfaceDirty();
        ELEMENTS.compareButton.classList.add("is-active");
      }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") {
        event.preventDefault();
        ELEMENTS.undoButton.click();
      }
    });
    document.addEventListener("keyup", (event) => {
      if (event.key.toLowerCase() === "c") {
        stopPreview();
      }
    });

    window.addEventListener("resize", () => this.updateCursorSize());
    document.addEventListener("pointerdown", () => {
      audio.ensure();
      audio.startAmbient();
    }, { once: true });
  }

  bindExhibitOrbit(canvas, scene) {
    const pointers = new Map();
    let lastCenter = null;
    let lastDistance = 0;

    const reset = () => {
      lastCenter = null;
      lastDistance = 0;
    };

    canvas.addEventListener("pointerdown", (event) => {
      audio.ensure();
      audio.startAmbient();
      canvas.setPointerCapture?.(event.pointerId);
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      reset();
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!pointers.has(event.pointerId)) {
        return;
      }
      event.preventDefault();
      pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
      const values = [...pointers.values()];
      if (values.length === 1) {
        if (lastCenter) {
          scene.orbitBy(event.clientX - lastCenter.x, event.clientY - lastCenter.y);
        }
        lastCenter = { x: event.clientX, y: event.clientY };
        return;
      }
      if (values.length >= 2) {
        const center = {
          x: (values[0].x + values[1].x) / 2,
          y: (values[0].y + values[1].y) / 2
        };
        const distance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
        if (lastCenter) {
          scene.orbitBy(center.x - lastCenter.x, center.y - lastCenter.y);
          scene.zoomBy((lastDistance - distance) * .008);
        }
        lastCenter = center;
        lastDistance = distance;
      }
    });

    const end = (event) => {
      pointers.delete(event.pointerId);
      reset();
    };
    canvas.addEventListener("pointerup", end);
    canvas.addEventListener("pointercancel", end);
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      scene.zoomBy(Math.sign(event.deltaY) * .18);
    }, { passive: false });
    canvas.addEventListener("contextmenu", (event) => event.preventDefault());
  }

  bindGamePointer() {
    const canvas = ELEMENTS.gameCanvas;

    canvas.addEventListener("pointerdown", (event) => {
      event.preventDefault();
      if (this.demoRunning || this.failed) {
        return;
      }
      audio.ensure();
      audio.startAmbient();
      canvas.setPointerCapture?.(event.pointerId);
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (this.pointers.size >= 2) {
        this.finishActiveStroke(true);
        this.startGameGesture();
        return;
      }

      const freeOrbit = event.button === 2 || this.orbitMode ||
        this.save.currentStep === 0 || this.save.completed[this.save.currentStep];
      if (freeOrbit) {
        this.gesture = {
          type: "mouse",
          pointerId: event.pointerId,
          x: event.clientX,
          y: event.clientY
        };
        return;
      }

      if (event.button !== 0 || this.save.completed[this.save.currentStep]) {
        return;
      }
      const hit = this.gameScene.getPointerUV(event);
      if (!hit) {
        return;
      }
      if (this.selectedTool === null) {
        this.showToast(`请先在工具台拿起「${STEPS[this.save.currentStep].tool}」。`);
        return;
      }
      if (this.selectedTool !== this.save.currentStep) {
        this.handleWrongTool(hit.point);
        return;
      }
      const tool = this.sculpt.getTool();
      if (!tool) {
        return;
      }
      this.activePointerId = event.pointerId;
      this.activeStroke = {
        pointerId: event.pointerId,
        points: [{ x: hit.u, y: hit.v }],
        lastPoint: { x: hit.u, y: hit.v }
      };
      this.sculpt.stampSegment({ x: hit.u, y: hit.v }, { x: hit.u, y: hit.v }, false);
      this.gameScene.spawnChips(hit.point, tool.kind);
      audio.tool(tool.kind);
      this.scheduleIdleHint();
      this.updateCarveCursor(event, true);
    });

    canvas.addEventListener("pointermove", (event) => {
      this.updateCarveCursor(event, this.pointers.has(event.pointerId));
      if (!this.pointers.has(event.pointerId)) {
        return;
      }
      this.pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

      if (this.pointers.size >= 2) {
        this.updateGameGesture();
        return;
      }

      if (this.gesture && this.gesture.pointerId === event.pointerId) {
        const deltaX = event.clientX - this.gesture.x;
        const deltaY = event.clientY - this.gesture.y;
        this.gameScene.orbitBy(deltaX, deltaY);
        this.gesture.x = event.clientX;
        this.gesture.y = event.clientY;
        return;
      }

      if (!this.activeStroke || this.activePointerId !== event.pointerId) {
        return;
      }
      const hit = this.gameScene.getPointerUV(event);
      if (!hit) {
        return;
      }
      const current = { x: hit.u, y: hit.v };
      const last = this.activeStroke.lastPoint;
      if (Math.hypot(current.x - last.x, current.y - last.y) < .0012) {
        return;
      }
      const tool = this.sculpt.getTool();
      this.sculpt.stampSegment(last, current, false);
      this.activeStroke.points.push(current);
      this.activeStroke.lastPoint = current;
      if (tool) {
        audio.tool(tool.kind);
        this.gameScene.spawnChips(hit.point, tool.kind);
      }
      const now = performance.now();
      if (now - this.lastUiAt > 55) {
        this.lastUiAt = now;
        this.save.progress[this.save.currentStep] = this.sculpt.refreshProgress(true);
        this.updateStageUi();
      }
    });

    canvas.addEventListener("pointerup", (event) => {
      if (this.activePointerId === event.pointerId) {
        this.finishActiveStroke(true);
      }
      this.pointers.delete(event.pointerId);
      if (this.pointers.size < 2) {
        this.gesture = null;
      }
    });

    canvas.addEventListener("pointercancel", (event) => {
      this.finishActiveStroke(true);
      this.pointers.delete(event.pointerId);
      this.gesture = null;
    });
    canvas.addEventListener("pointerleave", () => {
      if (!this.activeStroke) {
        ELEMENTS.carveCursor.classList.remove("is-visible");
      }
    });
    canvas.addEventListener("contextmenu", (event) => event.preventDefault());
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      this.gameScene.zoomBy(Math.sign(event.deltaY) * .18);
    }, { passive: false });
  }

  handleWrongTool(point) {
    audio.tool("chisel");
    this.gameScene.spawnChips(point, "chisel");
    this.gameCanvasShellImpact();
    if (this.save.difficulty === "easy") {
      this.showToast(`工具不匹配。引导模式不会破坏砖坯，请选择「${STEPS[this.save.currentStep].tool}」。`, "error");
      return;
    }

    this.save.damage = clamp(this.save.damage + 1, 0, 3);
    this.wrongAttempts += 1;
    this.saveNow();
    this.updateDamageUi();
    ELEMENTS.selectedToolStatus.textContent = "错误工具撞击砖坯，砖面出现裂纹";
    ELEMENTS.selectedToolStatus.style.color = "var(--danger)";
    if (this.save.damage >= 3) {
      this.failGame();
    } else {
      this.showToast(`错误工具损伤砖坯（${this.save.damage}/3），请选择「${STEPS[this.save.currentStep].tool}」。`, "error");
    }
  }

  gameCanvasShellImpact() {
    ELEMENTS.toolPanel.classList.remove("is-damaged");
    ELEMENTS.gameCanvasShell.classList.remove("is-damaged");
    void ELEMENTS.gameCanvasShell.offsetWidth;
    ELEMENTS.toolPanel.classList.add("is-damaged");
    ELEMENTS.gameCanvasShell.classList.add("is-damaged");
    window.setTimeout(() => {
      ELEMENTS.toolPanel.classList.remove("is-damaged");
      ELEMENTS.gameCanvasShell.classList.remove("is-damaged");
    }, 360);
  }

  failGame() {
    if (this.failed) {
      return;
    }
    this.failed = true;
    this.demoToken += 1;
    this.demoRunning = false;
    this.save.crashed = true;
    clearTimeout(this.transitionTimer);
    this.resetPointerState();
    this.save.damage = 3;
    this.saveNow();
    this.updateAllUi();
    ELEMENTS.failModal.hidden = false;
  }

  updateCarveCursor(event, visible) {
    const rect = ELEMENTS.gameCanvas.getBoundingClientRect();
    ELEMENTS.carveCursor.style.left = `${event.clientX - rect.left}px`;
    ELEMENTS.carveCursor.style.top = `${event.clientY - rect.top}px`;
    ELEMENTS.carveCursor.classList.toggle("is-visible", visible);
    ELEMENTS.carveCursor.classList.toggle("is-chisel", this.save.currentStep === 3);
    this.applyCursorToolStyle();
    this.updateCursorSize();
  }

  startGameGesture() {
    const values = [...this.pointers.values()];
    if (values.length < 2) {
      return;
    }
    this.gesture = {
      type: "touch",
      centerX: (values[0].x + values[1].x) / 2,
      centerY: (values[0].y + values[1].y) / 2,
      distance: Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y)
    };
  }

  updateGameGesture() {
    const values = [...this.pointers.values()];
    if (values.length < 2) {
      return;
    }
    if (!this.gesture || this.gesture.type !== "touch") {
      this.startGameGesture();
      return;
    }
    const centerX = (values[0].x + values[1].x) / 2;
    const centerY = (values[0].y + values[1].y) / 2;
    const distance = Math.hypot(values[0].x - values[1].x, values[0].y - values[1].y);
    this.gameScene.orbitBy(centerX - this.gesture.centerX, centerY - this.gesture.centerY);
    this.gameScene.zoomBy((this.gesture.distance - distance) * .008);
    this.gesture.centerX = centerX;
    this.gesture.centerY = centerY;
    this.gesture.distance = distance;
  }

  finishActiveStroke(commit) {
    if (!this.activeStroke) {
      return;
    }
    if (commit && this.activeStroke.points.length) {
      this.sculpt.commitStroke(this.activeStroke.points);
      this.save.strokes[this.save.currentStep] = this.sculpt.serializeStrokes();
      this.save.progress[this.save.currentStep] = this.sculpt.refreshProgress(true);
      this.saveNow();
      this.checkCompletion();
      this.updateAllUi();
    }
    this.activeStroke = null;
    this.activePointerId = null;
    ELEMENTS.carveCursor.classList.remove("is-visible");
    this.scheduleIdleHint();
  }

  resetPointerState() {
    this.pointers.clear();
    this.gesture = null;
    this.activeStroke = null;
    this.activePointerId = null;
    ELEMENTS.carveCursor.classList.remove("is-visible");
  }
}

async function boot() {
  try {
    if (window.location.hostname.endsWith("github.io")) {
      const primary = document.querySelector("#legacyCompareLink");
      const secondary = document.querySelector("#legacySecondaryLink");
      if (primary) {
        primary.href = primary.dataset.publicHref;
        primary.textContent = "旧版对比";
      }
      if (secondary) {
        secondary.hidden = true;
      }
    }
    const [content, brickModel] = await Promise.all([
      loadContent(),
      loadBrickModel()
    ]);
    ELEMENTS.loadingBar.style.width = "92%";
    const app = new CarvingApp(content, brickModel);
    window.BrickCarving3D = app;
  } catch (error) {
    console.error(error);
    clearTimeout(window.__v4LoadingWatchdog);
    ELEMENTS.loadingScreen.querySelector("p").textContent =
      window.location.hostname.endsWith("github.io")
        ? "资源加载失败，请刷新页面重试"
        : "三维工坊载入失败：请双击项目根目录的 start-v4-3d.bat";
    ELEMENTS.loadingBar.style.width = "100%";
  }
}

boot();
