import React, { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../../data/portfolioData';
import { SparkIcon } from '../icons/Icons';

const SCENE_MODES = [
  {
    id: 'fullstack',
    label: 'Full Stack',
    accent: '#8b5cf6',
    secondary: '#3b82f6',
    screenTitle: 'laravel-vue-enterprise.php',
  },
  {
    id: 'ai',
    label: 'Python & AI',
    accent: '#22d3ee',
    secondary: '#8b5cf6',
    screenTitle: 'rag_llm_pipeline.py',
  },
  {
    id: 'analytics',
    label: 'Data Analytics',
    accent: '#3b82f6',
    secondary: '#22d3ee',
    screenTitle: 'stock_forecast_telemetry',
  },
];

function createParticleTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.35, 'rgba(167, 139, 250, 0.65)');
  gradient.addColorStop(1, 'rgba(34, 211, 238, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createChestEmblemTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 256, 128);

  ctx.fillStyle = 'rgba(139, 92, 246, 0.18)';
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.7)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(16, 20, 224, 88, 22);
  ctx.fill();
  ctx.stroke();

  ctx.font = '700 44px "JetBrains Mono", monospace';
  ctx.fillStyle = '#e0e7ff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('<SK/>', 128, 66);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createKeyboardTexture(THREE) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#0d0f18';
  ctx.fillRect(0, 0, 512, 192);

  const rows = 4;
  const cols = 14;
  const padX = 18;
  const padY = 18;
  const keyW = (512 - padX * 2 - (cols - 1) * 6) / cols;
  const keyH = (192 - padY * 2 - (rows - 1) * 8) / rows;

  for (let r = 0; r < rows; r += 1) {
    for (let c = 0; c < cols; c += 1) {
      const x = padX + c * (keyW + 6);
      const y = padY + r * (keyH + 8);
      const isAccent = (r === 0 && c === 0) || (r === 3 && c >= 4 && c <= 9);
      ctx.fillStyle = isAccent ? '#312e81' : '#181b2a';
      ctx.strokeStyle = isAccent ? '#22d3ee' : 'rgba(167, 139, 250, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x, y, keyW, keyH, 4);
      ctx.fill();
      ctx.stroke();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawMainScreenCanvas(canvas, modeId) {
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  ctx.fillStyle = '#090b14';
  ctx.fillRect(0, 0, w, h);

  const glow = ctx.createLinearGradient(0, 0, w, h);
  glow.addColorStop(0, modeId === 'ai' ? 'rgba(34,211,238,0.16)' : 'rgba(139,92,246,0.18)');
  glow.addColorStop(1, 'rgba(59,130,246,0.08)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#111424';
  ctx.fillRect(0, 0, w, 46);
  ['#f43f5e', '#f59e0b', '#10b981'].forEach((dotColor, idx) => {
    ctx.fillStyle = dotColor;
    ctx.beginPath();
    ctx.arc(24 + idx * 18, 23, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  const activeMode = SCENE_MODES.find((m) => m.id === modeId) || SCENE_MODES[0];
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText(activeMode.screenTitle, 92, 28);

  if (modeId === 'fullstack') {
    const lines = [
      ['#a78bfa', '<?php // Production e-Governance API'],
      ['#38bdf8', 'Route::middleware(["auth:sanctum"])'],
      ['#e2e8f0', '  ->group(function () {'],
      ['#22d3ee', '    Route::post("/digilocker/sync",'],
      ['#a5f3fc', '      [ExchangeController::class, "sync"]);'],
      ['#e2e8f0', '});'],
      ['#64748b', '// Vue 3 + Inertia.js Bridge'],
      ['#34d399', '<PortalShell :metrics="ncsStats" />'],
    ];
    ctx.font = '500 17px "JetBrains Mono", monospace';
    lines.forEach(([color, text], idx) => {
      ctx.fillStyle = color;
      ctx.fillText(text, 28, 86 + idx * 31);
    });
  } else if (modeId === 'ai') {
    const lines = [
      ['#22d3ee', '# Python + RAG & LLM Exploration'],
      ['#a78bfa', 'from langchain import VectorRetriever'],
      ['#e2e8f0', 'retriever = VectorRetriever(k=4)'],
      ['#38bdf8', 'def answer_query(prompt: str):'],
      ['#a5f3fc', '  context = retriever.search(prompt)'],
      ['#34d399', '  return llm.generate(context, prompt)'],
      ['#64748b', '# Grounded semantic retrieval'],
      ['#f59e0b', 'status = "Learning & Experimenting"'],
    ];
    ctx.font = '500 17px "JetBrains Mono", monospace';
    lines.forEach(([color, text], idx) => {
      ctx.fillStyle = color;
      ctx.fillText(text, 28, 86 + idx * 31);
    });
  } else {
    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('ML Price Forecast & Portal Analytics', 28, 82);

    const bars = [48, 72, 60, 96, 84, 120, 108, 146, 134, 162];
    bars.forEach((val, idx) => {
      const bx = 34 + idx * 44;
      const by = 290 - val;
      const barGrad = ctx.createLinearGradient(0, by, 0, 290);
      barGrad.addColorStop(0, '#22d3ee');
      barGrad.addColorStop(1, 'rgba(59,130,246,0.22)');
      ctx.fillStyle = barGrad;
      ctx.beginPath();
      ctx.roundRect(bx, by, 24, val, 6);
      ctx.fill();
    });

    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(46, 232);
    ctx.lineTo(134, 200);
    ctx.lineTo(222, 184);
    ctx.lineTo(310, 148);
    ctx.lineTo(442, 118);
    ctx.stroke();
  }
}

function createHoloPanelTexture(THREE, title, badge, lines, accentColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(12, 14, 24, 0.92)';
  ctx.fillRect(0, 0, 384, 256);

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 376, 248);

  ctx.fillStyle = accentColor;
  ctx.font = '600 16px "JetBrains Mono", monospace';
  ctx.fillText(badge, 24, 38);

  ctx.fillStyle = '#f8fafc';
  ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(title, 24, 72);

  ctx.font = '500 16px "JetBrains Mono", monospace';
  lines.forEach((line, idx) => {
    ctx.fillStyle = idx === 0 ? '#a5f3fc' : '#cbd5e1';
    ctx.fillText(`• ${line}`, 24, 118 + idx * 32);
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildStylizedDeveloperScene(THREE, RoundedBoxGeometry, initialMode) {
  const root = new THREE.Group();
  root.name = 'developerSceneRoot';

  const skinMat = new THREE.MeshPhysicalMaterial({
    color: '#d49670',
    roughness: 0.52,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.65,
  });

  const hairMat = new THREE.MeshStandardMaterial({
    color: '#171721',
    roughness: 0.66,
    metalness: 0.08,
  });

  const hoodieMat = new THREE.MeshStandardMaterial({
    color: '#1e2136',
    roughness: 0.86,
    metalness: 0.06,
  });

  const hoodieAccentMat = new THREE.MeshStandardMaterial({
    color: '#2a2e4a',
    roughness: 0.78,
    metalness: 0.1,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: '#10121b',
    roughness: 0.45,
    metalness: 0.55,
  });

  const headphoneBandMat = new THREE.MeshStandardMaterial({
    color: '#222638',
    roughness: 0.32,
    metalness: 0.72,
  });

  const violetGlowMat = new THREE.MeshStandardMaterial({
    color: '#8b5cf6',
    emissive: '#8b5cf6',
    emissiveIntensity: 1.5,
    roughness: 0.2,
  });

  const cyanGlowMat = new THREE.MeshStandardMaterial({
    color: '#22d3ee',
    emissive: '#22d3ee',
    emissiveIntensity: 1.35,
    roughness: 0.2,
  });

  // Ergonomic Developer Chair
  const chairGroup = new THREE.Group();
  chairGroup.position.set(0, 0.34, -0.34);

  const seatMesh = new THREE.Mesh(new RoundedBoxGeometry(0.68, 0.1, 0.6, 4, 0.04), darkTrimMat);
  seatMesh.position.set(0, 0, 0.08);
  seatMesh.castShadow = true;
  chairGroup.add(seatMesh);

  const backrestMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.6, 0.86, 0.1, 4, 0.045),
    darkTrimMat
  );
  backrestMesh.position.set(0, 0.46, -0.2);
  backrestMesh.rotation.x = -0.1;
  backrestMesh.castShadow = true;
  chairGroup.add(backrestMesh);

  const headrestMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.34, 0.18, 0.09, 4, 0.04),
    hoodieAccentMat
  );
  headrestMesh.position.set(0, 0.98, -0.25);
  headrestMesh.rotation.x = -0.08;
  chairGroup.add(headrestMesh);

  const spineAccent = new THREE.Mesh(
    new RoundedBoxGeometry(0.05, 0.56, 0.03, 2, 0.01),
    violetGlowMat
  );
  spineAccent.position.set(0, 0.48, -0.255);
  spineAccent.rotation.x = -0.1;
  chairGroup.add(spineAccent);

  root.add(chairGroup);

  // Character Root & Torso
  const characterRoot = new THREE.Group();
  characterRoot.name = 'characterRoot';
  characterRoot.position.set(0, 0.38, -0.12);
  root.add(characterRoot);

  const legMat = new THREE.MeshStandardMaterial({
    color: '#131520',
    roughness: 0.82,
    metalness: 0.05,
  });
  [-0.14, 0.14].forEach((xPos) => {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.32, 8, 16), legMat);
    thigh.position.set(xPos, 0.05, 0.22);
    thigh.rotation.x = Math.PI / 2 - 0.12;
    characterRoot.add(thigh);
  });

  const torsoGroup = new THREE.Group();
  torsoGroup.name = 'torsoGroup';
  torsoGroup.position.set(0, 0.1, 0);
  characterRoot.add(torsoGroup);

  const torsoPoints = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.24, 0.02),
    new THREE.Vector2(0.27, 0.18),
    new THREE.Vector2(0.29, 0.42),
    new THREE.Vector2(0.25, 0.56),
    new THREE.Vector2(0.13, 0.62),
    new THREE.Vector2(0.0, 0.63),
  ];
  const torsoGeo = new THREE.LatheGeometry(torsoPoints, 28);
  const torsoMesh = new THREE.Mesh(torsoGeo, hoodieMat);
  torsoMesh.scale.set(1.06, 1, 0.78);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  torsoGroup.add(torsoMesh);

  const pocket = new THREE.Mesh(
    new RoundedBoxGeometry(0.32, 0.16, 0.06, 3, 0.025),
    hoodieAccentMat
  );
  pocket.position.set(0, 0.16, 0.2);
  torsoGroup.add(pocket);

  const emblemTex = createChestEmblemTexture(THREE);
  const emblem = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.07),
    new THREE.MeshBasicMaterial({ map: emblemTex, transparent: true })
  );
  emblem.position.set(0.11, 0.43, 0.22);
  emblem.rotation.y = 0.18;
  torsoGroup.add(emblem);

  const hoodCollar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.055, 16, 32), hoodieAccentMat);
  hoodCollar.position.set(0, 0.59, -0.02);
  hoodCollar.rotation.x = Math.PI / 2 + 0.24;
  torsoGroup.add(hoodCollar);

  [-0.055, 0.055].forEach((xOffset) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(xOffset, 0.57, 0.14),
      new THREE.Vector3(xOffset * 1.15, 0.46, 0.23),
      new THREE.Vector3(xOffset * 1.1, 0.34, 0.235),
    ]);
    const stringMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 14, 0.008, 8, false),
      new THREE.MeshStandardMaterial({ color: '#cbd5e1', roughness: 0.5 })
    );
    torsoGroup.add(stringMesh);

    const aglet = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 0.028, 10),
      headphoneBandMat
    );
    aglet.position.set(xOffset * 1.1, 0.325, 0.235);
    torsoGroup.add(aglet);
  });

  // Neck & Sculpted Head
  const headGroup = new THREE.Group();
  headGroup.name = 'headGroup';
  headGroup.position.set(0, 0.72, 0.02);
  torsoGroup.add(headGroup);

  const neckMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.095, 0.14, 20), skinMat);
  neckMesh.position.set(0, -0.04, 0);
  headGroup.add(neckMesh);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.245, 32, 32), skinMat);
  cranium.scale.set(0.96, 1.06, 0.98);
  cranium.position.set(0, 0.18, 0);
  cranium.castShadow = true;
  headGroup.add(cranium);

  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.185, 24, 24), skinMat);
  jaw.scale.set(0.92, 0.95, 0.88);
  jaw.position.set(0, 0.075, 0.032);
  headGroup.add(jaw);

  [-0.225, 0.225].forEach((xEar) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), skinMat);
    ear.scale.set(0.55, 0.95, 0.75);
    ear.position.set(xEar, 0.16, -0.01);
    headGroup.add(ear);
  });

  const noseBridge = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.055, 8, 12), skinMat);
  noseBridge.position.set(0, 0.145, 0.235);
  noseBridge.rotation.x = -0.22;
  headGroup.add(noseBridge);

  const scleraMat = new THREE.MeshStandardMaterial({ color: '#f8fafc', roughness: 0.18 });
  const irisMat = new THREE.MeshStandardMaterial({ color: '#1c1311', roughness: 0.08 });
  const catchlightMat = new THREE.MeshBasicMaterial({ color: '#ffffff' });

  [-0.082, 0.082].forEach((eyeX, idx) => {
    const eyeSocket = new THREE.Group();
    eyeSocket.position.set(eyeX, 0.195, 0.205);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 18), scleraMat);
    sclera.scale.set(1, 1.05, 0.72);
    eyeSocket.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.023, 16, 16), irisMat);
    iris.position.set(0, 0, 0.018);
    iris.scale.set(1, 1, 0.55);
    eyeSocket.add(iris);

    const catchlight = new THREE.Mesh(new THREE.SphereGeometry(0.007, 10, 10), catchlightMat);
    catchlight.position.set(0.008, 0.009, 0.03);
    eyeSocket.add(catchlight);

    const eyelid = new THREE.Mesh(
      new THREE.SphereGeometry(0.04, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
      skinMat
    );
    eyelid.name = idx === 0 ? 'leftEyelid' : 'rightEyelid';
    eyelid.position.set(0, 0.004, 0.003);
    eyelid.scale.set(1.06, 0.1, 0.85);
    eyeSocket.add(eyelid);

    headGroup.add(eyeSocket);

    const browCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(eyeX - 0.038, 0.255, 0.215),
      new THREE.Vector3(eyeX, 0.268, 0.228),
      new THREE.Vector3(eyeX + 0.038, 0.256, 0.216),
    ]);
    const brow = new THREE.Mesh(new THREE.TubeGeometry(browCurve, 12, 0.011, 8, false), hairMat);
    headGroup.add(brow);
  });

  const smileCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.052, 0.072, 0.215),
    new THREE.Vector3(0, 0.056, 0.232),
    new THREE.Vector3(0.052, 0.072, 0.215),
  ]);
  const smileMesh = new THREE.Mesh(
    new THREE.TubeGeometry(smileCurve, 16, 0.0085, 8, false),
    new THREE.MeshStandardMaterial({ color: '#9c5d49', roughness: 0.45 })
  );
  headGroup.add(smileMesh);

  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.258, 28, 24, 0, Math.PI * 2, 0, Math.PI * 0.58),
    hairMat
  );
  hairCrown.position.set(0, 0.205, -0.015);
  hairCrown.rotation.x = -0.22;
  hairCrown.scale.set(0.99, 1.05, 1.04);
  headGroup.add(hairCrown);

  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.23, 20, 20), hairMat);
  hairBack.position.set(0, 0.16, -0.07);
  hairBack.scale.set(0.95, 1.02, 0.88);
  headGroup.add(hairBack);

  const bangSpecs = [
    [-0.12, 0.34, 0.17, -0.15, 0.29, 0.22],
    [-0.05, 0.36, 0.18, -0.07, 0.28, 0.245],
    [0.03, 0.365, 0.185, 0.01, 0.285, 0.245],
    [0.1, 0.35, 0.175, 0.09, 0.29, 0.225],
    [0.16, 0.31, 0.14, 0.18, 0.24, 0.17],
  ];
  bangSpecs.forEach(([x1, y1, z1, x2, y2, z2]) => {
    const bangCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x1 * 0.7, y1 + 0.05, z1 - 0.08),
      new THREE.Vector3(x1, y1, z1),
      new THREE.Vector3(x2, y2, z2),
    ]);
    const lock = new THREE.Mesh(new THREE.TubeGeometry(bangCurve, 12, 0.036, 10, false), hairMat);
    headGroup.add(lock);
  });

  // Studio Headphones
  const headbandCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.245, 0.18, -0.01),
    new THREE.Vector3(-0.23, 0.38, -0.01),
    new THREE.Vector3(0, 0.48, -0.01),
    new THREE.Vector3(0.23, 0.38, -0.01),
    new THREE.Vector3(0.245, 0.18, -0.01),
  ]);
  const headband = new THREE.Mesh(
    new THREE.TubeGeometry(headbandCurve, 28, 0.024, 12, false),
    headphoneBandMat
  );
  headGroup.add(headband);

  [-0.25, 0.25].forEach((xCup, idx) => {
    const earcupGroup = new THREE.Group();
    earcupGroup.position.set(xCup, 0.165, -0.01);

    const shell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.076, 0.055, 24),
      headphoneBandMat
    );
    shell.rotation.z = Math.PI / 2;
    earcupGroup.add(shell);

    const cushion = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.024, 14, 24), darkTrimMat);
    cushion.rotation.y = Math.PI / 2;
    cushion.position.x = idx === 0 ? 0.02 : -0.02;
    earcupGroup.add(cushion);

    const ledRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.054, 0.006, 10, 24),
      idx === 0 ? violetGlowMat : cyanGlowMat
    );
    ledRing.rotation.y = Math.PI / 2;
    ledRing.position.x = idx === 0 ? -0.029 : 0.029;
    earcupGroup.add(ledRing);

    headGroup.add(earcupGroup);
  });

  // Articulated Arms & Typing Hands
  const createArm = (side) => {
    const sign = side === 'left' ? -1 : 1;
    const armGroup = new THREE.Group();
    armGroup.name = `${side}ArmGroup`;
    armGroup.position.set(sign * 0.31, 0.51, 0.01);

    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.088, 16, 16), hoodieMat);
    armGroup.add(shoulder);

    const upperArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.24, 8, 16), hoodieMat);
    upperArm.position.set(sign * 0.04, -0.15, 0.06);
    upperArm.rotation.z = sign * 0.22;
    upperArm.rotation.x = -0.35;
    upperArm.castShadow = true;
    armGroup.add(upperArm);

    const forearmGroup = new THREE.Group();
    forearmGroup.name = `${side}ForearmGroup`;
    forearmGroup.position.set(sign * 0.08, -0.29, 0.14);
    armGroup.add(forearmGroup);

    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.22, 8, 16), hoodieAccentMat);
    forearm.position.set(-sign * 0.04, -0.03, 0.14);
    forearm.rotation.x = Math.PI / 2 - 0.18;
    forearm.rotation.z = -sign * 0.15;
    forearm.castShadow = true;
    forearmGroup.add(forearm);

    const handGroup = new THREE.Group();
    handGroup.name = `${side}HandGroup`;
    handGroup.position.set(-sign * 0.06, -0.06, 0.3);
    forearmGroup.add(handGroup);

    const palm = new THREE.Mesh(new RoundedBoxGeometry(0.085, 0.042, 0.095, 3, 0.018), skinMat);
    handGroup.add(palm);

    [-0.025, 0, 0.025].forEach((fx) => {
      const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.035, 6, 8), skinMat);
      finger.position.set(fx, -0.008, 0.055);
      finger.rotation.x = Math.PI / 2 + 0.25;
      handGroup.add(finger);
    });

    torsoGroup.add(armGroup);
  };

  createArm('left');
  createArm('right');

  // Desk & Hardware
  const deskGroup = new THREE.Group();
  deskGroup.position.set(0, 0.56, 0.42);
  root.add(deskGroup);

  const deskMat = new THREE.MeshStandardMaterial({
    color: '#0e101a',
    roughness: 0.35,
    metalness: 0.45,
  });
  const deskTop = new THREE.Mesh(new RoundedBoxGeometry(2.45, 0.065, 1.05, 4, 0.028), deskMat);
  deskTop.receiveShadow = true;
  deskTop.castShadow = true;
  deskGroup.add(deskTop);

  const deskStrip = new THREE.Mesh(
    new RoundedBoxGeometry(2.38, 0.014, 0.018, 2, 0.005),
    cyanGlowMat
  );
  deskStrip.position.set(0, 0, 0.528);
  deskGroup.add(deskStrip);

  const deskPad = new THREE.Mesh(
    new RoundedBoxGeometry(1.12, 0.01, 0.56, 2, 0.004),
    new THREE.MeshStandardMaterial({ color: '#141726', roughness: 0.9 })
  );
  deskPad.position.set(0, 0.036, 0.04);
  deskGroup.add(deskPad);

  const kbChassis = new THREE.Mesh(
    new RoundedBoxGeometry(0.58, 0.026, 0.22, 3, 0.008),
    darkTrimMat
  );
  kbChassis.position.set(0, 0.05, 0.06);
  kbChassis.rotation.x = 0.08;
  deskGroup.add(kbChassis);

  const kbKeys = new THREE.Mesh(
    new THREE.PlaneGeometry(0.54, 0.19),
    new THREE.MeshBasicMaterial({ map: createKeyboardTexture(THREE) })
  );
  kbKeys.position.set(0, 0.065, 0.06);
  kbKeys.rotation.x = -Math.PI / 2 + 0.08;
  deskGroup.add(kbKeys);

  const mugGroup = new THREE.Group();
  mugGroup.position.set(0.76, 0.08, 0.14);
  const mugBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.05, 0.11, 20),
    headphoneBandMat
  );
  mugGroup.add(mugBody);
  const mugHandle = new THREE.Mesh(
    new THREE.TorusGeometry(0.032, 0.009, 10, 18, Math.PI),
    headphoneBandMat
  );
  mugHandle.position.set(0.055, 0, 0);
  mugHandle.rotation.z = -Math.PI / 2;
  mugGroup.add(mugHandle);
  const coffeeSurface = new THREE.Mesh(
    new THREE.CircleGeometry(0.047, 18),
    new THREE.MeshStandardMaterial({ color: '#3b1d0f', roughness: 0.15 })
  );
  coffeeSurface.rotation.x = -Math.PI / 2;
  coffeeSurface.position.y = 0.048;
  mugGroup.add(coffeeSurface);
  deskGroup.add(mugGroup);

  // Main Screen & Floating Holographic Glass Code Windows
  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 640;
  screenCanvas.height = 380;
  drawMainScreenCanvas(screenCanvas, initialMode);
  const mainScreenTexture = new THREE.CanvasTexture(screenCanvas);
  mainScreenTexture.colorSpace = THREE.SRGBColorSpace;

  const mainDisplayGroup = new THREE.Group();
  mainDisplayGroup.name = 'mainDisplayGroup';
  mainDisplayGroup.position.set(0, 0.44, -0.26);
  deskGroup.add(mainDisplayGroup);

  const monitorGlass = new THREE.Mesh(
    new RoundedBoxGeometry(1.18, 0.72, 0.035, 4, 0.015),
    new THREE.MeshPhysicalMaterial({
      color: '#0d101c',
      roughness: 0.12,
      metalness: 0.25,
      transmission: 0.25,
      transparent: true,
      opacity: 0.94,
    })
  );
  mainDisplayGroup.add(monitorGlass);

  const monitorContent = new THREE.Mesh(
    new THREE.PlaneGeometry(1.1, 0.64),
    new THREE.MeshBasicMaterial({ map: mainScreenTexture })
  );
  monitorContent.position.z = 0.02;
  mainDisplayGroup.add(monitorContent);

  const leftHoloGroup = new THREE.Group();
  leftHoloGroup.name = 'leftHoloGroup';
  leftHoloGroup.position.set(-1.12, 1.34, 0.26);
  leftHoloGroup.rotation.y = 0.34;
  root.add(leftHoloGroup);

  const leftHoloTex = createHoloPanelTexture(
    THREE,
    'Backend & APIs',
    'PRODUCTION STACK',
    ['Laravel · Livewire · OAuth2', 'Vue.js · Tailwind · Maps API', '23,388 Users · REST · MySQL'],
    'rgba(139, 92, 246, 0.75)'
  );
  const leftHoloMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.86, 0.56, 0.02, 3, 0.012),
    new THREE.MeshBasicMaterial({ map: leftHoloTex, transparent: true, opacity: 0.92 })
  );
  leftHoloGroup.add(leftHoloMesh);

  const rightHoloGroup = new THREE.Group();
  rightHoloGroup.name = 'rightHoloGroup';
  rightHoloGroup.position.set(1.12, 1.38, 0.24);
  rightHoloGroup.rotation.y = -0.34;
  root.add(rightHoloGroup);

  const rightHoloTex = createHoloPanelTexture(
    THREE,
    'Python, ML & AI',
    'DATA & EXPLORATION',
    ['Streamlit Stock ML App', 'Data Analytics & Exports', 'Exploring LLMs · RAG · Agents'],
    'rgba(34, 211, 238, 0.75)'
  );
  const rightHoloMesh = new THREE.Mesh(
    new RoundedBoxGeometry(0.86, 0.56, 0.02, 3, 0.012),
    new THREE.MeshBasicMaterial({ map: rightHoloTex, transparent: true, opacity: 0.92 })
  );
  rightHoloGroup.add(rightHoloMesh);

  // Ambient Bokeh Particles
  const particleCount = 120;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 5.2;
    positions[i * 3 + 1] = Math.random() * 2.8 + 0.1;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 3.4 - 0.3;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    size: 0.065,
    map: createParticleTexture(THREE),
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  root.add(particles);

  // Keyframe AnimationMixer
  const mixer = new THREE.AnimationMixer(root);

  const breathClip = new THREE.AnimationClip('IdleBreathing', 3.8, [
    new THREE.VectorKeyframeTrack(
      'torsoGroup.position',
      [0, 1.9, 3.8],
      [0, 0.1, 0, 0, 0.116, 0, 0, 0.1, 0]
    ),
    new THREE.VectorKeyframeTrack(
      'torsoGroup.scale',
      [0, 1.9, 3.8],
      [1, 1, 1, 1.014, 1.012, 1.016, 1, 1, 1]
    ),
  ]);

  const handsClip = new THREE.AnimationClip('TypingHands', 2.4, [
    new THREE.VectorKeyframeTrack(
      'leftForearmGroup.position',
      [0, 0.6, 1.2, 1.8, 2.4],
      [-0.08, -0.29, 0.14, -0.08, -0.275, 0.15, -0.08, -0.295, 0.14, -0.08, -0.278, 0.145, -0.08, -0.29, 0.14]
    ),
    new THREE.VectorKeyframeTrack(
      'rightForearmGroup.position',
      [0, 0.6, 1.2, 1.8, 2.4],
      [0.08, -0.29, 0.14, 0.08, -0.295, 0.14, 0.08, -0.272, 0.155, 0.08, -0.285, 0.145, 0.08, -0.29, 0.14]
    ),
  ]);

  const blinkTimes = [0, 1.4, 1.47, 1.56, 3.9, 3.96, 4.04, 4.18, 4.24, 4.32, 5.5];
  const blinkScales = [
    1.06, 0.08, 0.85,
    1.06, 0.08, 0.85,
    1.06, 1.05, 0.85,
    1.06, 0.08, 0.85,
    1.06, 0.08, 0.85,
    1.06, 1.05, 0.85,
    1.06, 0.08, 0.85,
    1.06, 0.08, 0.85,
    1.06, 1.05, 0.85,
    1.06, 0.08, 0.85,
    1.06, 0.08, 0.85,
  ];
  const blinkClip = new THREE.AnimationClip('NaturalBlink', 5.5, [
    new THREE.VectorKeyframeTrack('leftEyelid.scale', blinkTimes, blinkScales),
    new THREE.VectorKeyframeTrack('rightEyelid.scale', blinkTimes, blinkScales),
  ]);

  mixer.clipAction(breathClip).play();
  mixer.clipAction(handsClip).play();
  mixer.clipAction(blinkClip).play();

  return {
    root,
    mixer,
    headGroup,
    leftHoloGroup,
    rightHoloGroup,
    particles,
    screenCanvas,
    mainScreenTexture,
  };
}

export default function DeveloperScene3D() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneControllerRef = useRef(null);

  const [mode, setMode] = useState('fullstack');
  const [webglReady, setWebglReady] = useState(true);
  const [pulseCount, setPulseCount] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return undefined;

    let context = null;
    try {
      context = canvas.getContext('webgl2') || canvas.getContext('webgl');
    } catch {
      context = null;
    }

    if (!context) {
      setWebglReady(false);
      return undefined;
    }

    let cancelled = false;
    let cleanup = () => {};

    async function initThree() {
      try {
        const [THREE, { RoomEnvironment }, { RoundedBoxGeometry }] = await Promise.all([
          import('three'),
          import('three/examples/jsm/environments/RoomEnvironment.js'),
          import('three/examples/jsm/geometries/RoundedBoxGeometry.js'),
        ]);

        if (cancelled) return;

        let renderer;
        let frameId = 0;

        try {
          renderer = new THREE.WebGLRenderer({
            canvas,
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          });
        } catch {
          setWebglReady(false);
          return;
        }

        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.15;
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        const scene = new THREE.Scene();

        const pmremGenerator = new THREE.PMREMGenerator(renderer);
        const roomEnv = new RoomEnvironment();
        const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.52;
        roomEnv.dispose();

        const width = container.clientWidth || 520;
        const height = container.clientHeight || 460;
        renderer.setSize(width, height, false);

        const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 40);
        camera.position.set(0.65, 1.92, 5.1);

        const hemiLight = new THREE.HemisphereLight('#c4b5fd', '#080a14', 0.68);
        scene.add(hemiLight);

        const keyLight = new THREE.DirectionalLight('#f8fafc', 2.05);
        keyLight.position.set(2.4, 3.8, 3.2);
        keyLight.castShadow = true;
        keyLight.shadow.mapSize.set(1024, 1024);
        keyLight.shadow.bias = -0.0005;
        scene.add(keyLight);

        const rimLight = new THREE.PointLight('#8b5cf6', 7.2, 10);
        rimLight.position.set(-1.9, 2.05, -1.55);
        scene.add(rimLight);

        const cyanFill = new THREE.PointLight('#22d3ee', 4.4, 7);
        cyanFill.position.set(0.45, 1.32, 1.45);
        scene.add(cyanFill);

        const blueUnder = new THREE.PointLight('#3b82f6', 3.4, 6);
        blueUnder.position.set(0, 0.45, 1.2);
        scene.add(blueUnder);

        const built = buildStylizedDeveloperScene(THREE, RoundedBoxGeometry, 'fullstack');
        scene.add(built.root);

        const pointer = { x: 0, y: 0 };
        const smoothedPointer = { x: 0, y: 0 };
        let entrance = 0;
        let nodImpulse = 0;

        sceneControllerRef.current = {
          setVisualMode(nextModeId) {
            const modeMeta = SCENE_MODES.find((m) => m.id === nextModeId) || SCENE_MODES[0];
            drawMainScreenCanvas(built.screenCanvas, nextModeId);
            built.mainScreenTexture.needsUpdate = true;
            rimLight.color.set(modeMeta.accent);
            cyanFill.color.set(modeMeta.secondary);
            nodImpulse = 1;
          },
          triggerPulse() {
            nodImpulse = 1;
          },
        };

        const onPointerMove = (event) => {
          const rect = container.getBoundingClientRect();
          const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
          const ny = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
          pointer.x = THREE.MathUtils.clamp(nx, -1, 1);
          pointer.y = THREE.MathUtils.clamp(ny, -1, 1);
        };

        const onPointerLeave = () => {
          pointer.x = 0;
          pointer.y = 0;
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        container.addEventListener('pointerleave', onPointerLeave);

        const resizeObserver =
          typeof ResizeObserver !== 'undefined'
            ? new ResizeObserver((entries) => {
                const entry = entries[0];
                if (!entry) return;
                const w = entry.contentRect.width;
                const h = entry.contentRect.height;
                if (w > 0 && h > 0) {
                  camera.aspect = w / h;
                  camera.updateProjectionMatrix();
                  renderer.setSize(w, h, false);
                }
              })
            : null;

        if (resizeObserver) {
          resizeObserver.observe(container);
        }

        const reducedMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const clock = new THREE.Clock();

        const animate = () => {
          frameId = window.requestAnimationFrame(animate);
          const dt = Math.min(clock.getDelta(), 0.05);
          const elapsed = clock.elapsedTime;

          if (!reducedMotion) {
            built.mixer.update(dt);
          }

          entrance = Math.min(1, entrance + dt * 0.95);
          const ease = 1 - Math.pow(1 - entrance, 3);

          smoothedPointer.x = THREE.MathUtils.lerp(smoothedPointer.x, pointer.x, 0.06);
          smoothedPointer.y = THREE.MathUtils.lerp(smoothedPointer.y, pointer.y, 0.06);

          if (nodImpulse > 0) {
            nodImpulse = Math.max(0, nodImpulse - dt * 2.2);
          }
          const nodAngle = Math.sin(nodImpulse * Math.PI * 2) * 0.1 * nodImpulse;

          built.headGroup.rotation.y =
            smoothedPointer.x * 0.24 + (reducedMotion ? 0 : Math.sin(elapsed * 0.65) * 0.045);
          built.headGroup.rotation.x =
            -smoothedPointer.y * 0.12 +
            nodAngle +
            (reducedMotion ? 0 : Math.cos(elapsed * 0.8) * 0.025);

          built.root.position.y = (1 - ease) * -0.25;
          built.leftHoloGroup.position.y =
            1.34 +
            (reducedMotion ? 0 : Math.sin(elapsed * 1.15) * 0.04) +
            smoothedPointer.y * 0.04;
          built.leftHoloGroup.rotation.y = 0.34 + smoothedPointer.x * 0.08;
          built.rightHoloGroup.position.y =
            1.38 +
            (reducedMotion ? 0 : Math.cos(elapsed * 1.05) * 0.04) -
            smoothedPointer.y * 0.03;
          built.rightHoloGroup.rotation.y = -0.34 + smoothedPointer.x * 0.08;

          built.particles.rotation.y = reducedMotion ? 0 : elapsed * 0.035;

          const targetCamX = THREE.MathUtils.lerp(0.65, 0.28, ease) + smoothedPointer.x * 0.24;
          const targetCamY = THREE.MathUtils.lerp(1.92, 1.48, ease) + smoothedPointer.y * 0.12;
          const targetCamZ = THREE.MathUtils.lerp(5.1, 4.35, ease);

          camera.position.set(targetCamX, targetCamY, targetCamZ);
          camera.lookAt(0, 1.08, 0.04);

          renderer.render(scene, camera);
        };

        animate();

        cleanup = () => {
          window.cancelAnimationFrame(frameId);
          window.removeEventListener('pointermove', onPointerMove);
          container.removeEventListener('pointerleave', onPointerLeave);
          if (resizeObserver) {
            resizeObserver.disconnect();
          }
          built.mixer.stopAllAction();
          scene.traverse((obj) => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach((m) => {
                if (m.map) m.map.dispose();
                m.dispose();
              });
            }
          });
          envRT?.dispose();
          pmremGenerator?.dispose();
          renderer.dispose();
          sceneControllerRef.current = null;
        };
      } catch {
        if (!cancelled) {
          setWebglReady(false);
        }
      }
    }

    initThree();

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const handleModeChange = (nextMode) => {
    setMode(nextMode);
    sceneControllerRef.current?.setVisualMode(nextMode);
  };

  const handleCanvasInteract = () => {
    setPulseCount((c) => c + 1);
    sceneControllerRef.current?.triggerPulse();
  };

  return (
    <div ref={containerRef} className="hero-stage-3d surface-card">
      <div className="stage-topbar">
        <div className="stage-badge">
          <SparkIcon size={13} />
          <span>Interactive 3D Digital Engineer</span>
        </div>

        <div className="stage-mode-pills" role="tablist" aria-label="3D workstation mode">
          {SCENE_MODES.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={mode === item.id}
              className={`stage-mode-pill ${mode === item.id ? 'is-active' : ''}`}
              onClick={() => handleModeChange(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {webglReady ? (
        <div className="stage-canvas-wrap" onClick={handleCanvasInteract}>
          <canvas
            ref={canvasRef}
            className="stage-canvas"
            aria-label="Interactive 3D developer avatar representing Sunny Kumar working at a futuristic workstation"
          />
          <div className="stage-hint">
            <span>Move cursor to interact · Click avatar to wave/nod</span>
            {pulseCount > 0 && <span className="hint-pulse">Active</span>}
          </div>
        </div>
      ) : (
        <div className="stage-fallback" aria-label="Sunny Kumar developer avatar preview">
          <div className="fallback-orbit">
            <img
              src={PROFILE.portrait}
              alt="Portrait of Sunny Kumar"
              className="fallback-portrait"
              width="112"
              height="112"
            />
          </div>
          <p className="fallback-title">Sunny Kumar · The Digital Engineer</p>
          <p className="fallback-sub">
            Full Stack Engineering · Backend Systems · Python &amp; AI Exploration
          </p>
        </div>
      )}

      <div className="stage-footer">
        <div className="stage-metric">
          <span className="metric-value">June 2022 – Present</span>
          <span className="metric-label">MSeGS Software Engineer</span>
        </div>
        <div className="stage-metric">
          <span className="metric-value">Laravel · Vue · Python</span>
          <span className="metric-label">Full Stack &amp; ML</span>
        </div>
      </div>
    </div>
  );
}
