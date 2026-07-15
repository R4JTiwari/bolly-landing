/* ================================================
   BOLLY – main.js  (v3 – Premium Redesign)
   Three.js r128
   ================================================ */

(function () {
  'use strict';

  /* ── Navbar ─────────────────────────────────── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── Mobile menu ────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  });

  /* ── Drag hint ──────────────────────────────── */
  const dragHint = document.getElementById('drag-hint');
  let hintHidden = false;
  const hideHint = () => {
    if (!hintHidden) { hintHidden = true; dragHint.classList.add('hidden'); }
  };

  /* ================================================
     RENDERER
     ================================================ */
  const canvas  = document.getElementById('bottle-canvas');
  const wrapper = document.getElementById('bottle-wrapper');

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled    = true;
  renderer.shadowMap.type       = THREE.PCFSoftShadowMap;
  renderer.outputEncoding       = THREE.sRGBEncoding;
  renderer.toneMapping          = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure  = 1.05;

  /* ── Scene & Camera ──────────────────────────── */
  const scene  = new THREE.Scene();
  scene.background = null;

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.45, 8.8);

  const resize = () => {
    const w = wrapper.clientWidth, h = wrapper.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  /* ================================================
     STUDIO LIGHTING
     ================================================ */
  // Low ambient – just enough to lift shadows without washing out the purple
  scene.add(new THREE.AmbientLight(0xd8b4fe, 0.15));

  // Key light – top-left, slightly warm
  const keyLight = new THREE.DirectionalLight(0xfff8f0, 2.6);
  keyLight.position.set(-3.5, 6, 5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  scene.add(keyLight);

  // Fill – right side, purple tint
  const fillLight = new THREE.DirectionalLight(0xd8b4fe, 1.4);
  fillLight.position.set(5, 1.5, 3);
  scene.add(fillLight);

  // Rim – back-top creates the glowing edge highlight
  const rimLight = new THREE.DirectionalLight(0xffffff, 2.0);
  rimLight.position.set(-0.5, 5, -6);
  scene.add(rimLight);

  // Bounce – warm ground reflection
  const bounceLight = new THREE.DirectionalLight(0xc4b5fd, 0.7);
  bounceLight.position.set(0, -6, 2);
  scene.add(bounceLight);

  // Animated accent point – subtle shimmer
  const accentPt = new THREE.PointLight(0x9f7aea, 2.2, 8);
  accentPt.position.set(1.5, 1.5, 2.5);
  scene.add(accentPt);

  /* ================================================
     CANVAS LABEL TEXTURE  (wraps around body)
     ================================================ */
  function buildLabelTexture() {
    const W = 2048, H = 1024;
    const cvs = document.createElement('canvas');
    cvs.width = W; cvs.height = H;
    const ctx = cvs.getContext('2d');

    // ── Background gradient matching bottle body ──
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0.0,  '#7e3ff2');
    bg.addColorStop(0.45, '#6d28d9');
    bg.addColorStop(1.0,  '#5b21d4');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // ── Left-edge specular catch ──
    const leftShine = ctx.createLinearGradient(0, 0, W * 0.14, 0);
    leftShine.addColorStop(0, 'rgba(255,255,255,0.18)');
    leftShine.addColorStop(1, 'rgba(255,255,255,0.00)');
    ctx.fillStyle = leftShine;
    ctx.fillRect(0, 0, W * 0.14, H);

    // ── Right-edge shadow ──
    const rightShadow = ctx.createLinearGradient(W * 0.82, 0, W, 0);
    rightShadow.addColorStop(0, 'rgba(0,0,0,0.00)');
    rightShadow.addColorStop(1, 'rgba(0,0,0,0.20)');
    ctx.fillStyle = rightShadow;
    ctx.fillRect(W * 0.82, 0, W * 0.18, H);

    // ── Centre everything ──
    const cx = W / 2;
    ctx.textAlign = 'center';

    // "HAIRCARE" tiny header
    ctx.font = '600 48px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.42)';
    ctx.fillText('HAIRCARE', cx, 94);

    // Thin rule below
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(cx - 180, 120); ctx.lineTo(cx + 180, 120); ctx.stroke();

    // "bolly" – giant brand name
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur  = 28;
    ctx.font = 'bold 340px Arial Black, Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.97)';
    ctx.fillText('bolly', cx, 490);
    ctx.shadowBlur = 0;

    // Rule below brand
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(cx - 280, 545); ctx.lineTo(cx + 280, 545); ctx.stroke();

    // "Clarify" italic
    ctx.font = 'italic bold 148px Georgia, serif';
    ctx.fillStyle = 'rgba(255,255,255,0.93)';
    ctx.fillText('Clarify', cx, 700);

    // "Shampoo"
    ctx.font = '400 82px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.58)';
    ctx.fillText('Shampoo', cx, 820);

    // "300 ml"
    ctx.font = '300 46px Arial, sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fillText('300 ml / 10 fl.oz', cx, 960);

    return new THREE.CanvasTexture(cvs);
  }

  /* ================================================
     BOTTLE GROUPS
     Two-group system:
       outerGroup  →  persistent tilt (never changes)
       bottleGroup →  user rotation (interaction)
     ================================================ */
  const outerGroup  = new THREE.Group();
  const bottleGroup = new THREE.Group();
  outerGroup.add(bottleGroup);
  scene.add(outerGroup);

  // Persistent lean – matches reference design
  const TILT_Z = 0.18;          // ~10° lean to the right
  outerGroup.rotation.z = TILT_Z;
  outerGroup.rotation.x = -0.06;
  outerGroup.position.y = -0.60;

  const SEG = 96;   // lathe / cylinder segments

  /* ── Shared materials ───────────────────────── */
  // Bottle body – deep purple, clearcoat gives plastic gloss
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color:               0x5c21d9,
    roughness:           0.20,
    metalness:           0.00,
    clearcoat:           0.90,
    clearcoatRoughness:  0.10,
    reflectivity:        0.55,
  });

  // Pump – bright white gloss
  const pumpMat = new THREE.MeshPhysicalMaterial({
    color:               0xfcfcfc,
    roughness:           0.07,
    metalness:           0.04,
    clearcoat:           0.95,
    clearcoatRoughness:  0.06,
    reflectivity:        0.80,
  });

  /* ── Body LatheGeometry ─────────────────────── */
  // Profile: [radius, y-height] from bottom cap to neck collar
  const profile = [
    [0.00, -2.00], [0.70, -2.00],   // bottom rim
    [0.88, -1.82], [0.98, -1.58],
    [1.03, -1.25], [1.06, -0.78],
    [1.06,  0.00], [1.05,  0.38],
    [1.02,  0.72], [0.97,  0.98],
    [0.88,  1.16], [0.75,  1.30],
    [0.61,  1.41], [0.49,  1.49],
    [0.42,  1.56], [0.37,  1.65],
    [0.33,  1.76], [0.29,  1.90],
    [0.27,  2.05], [0.34,  2.11],
    [0.37,  2.19], [0.35,  2.27],
    [0.31,  2.33], [0.27,  2.37],
  ];
  const bodyPoints = profile.map(([x, y]) => new THREE.Vector2(x, y));

  const bodyMesh = new THREE.Mesh(new THREE.LatheGeometry(bodyPoints, SEG), bodyMat);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;
  bottleGroup.add(bodyMesh);

  /* ── Cylindrical label (wraps the texture around body) ─ */
  const labelTex = buildLabelTexture();
  labelTex.wrapS = THREE.RepeatWrapping;

  const labelMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(1.075, 1.075, 2.18, SEG, 1, true),
    new THREE.MeshPhysicalMaterial({
      map:                 labelTex,
      roughness:           0.28,
      metalness:           0.00,
      clearcoat:           0.40,
      clearcoatRoughness:  0.25,
      side:                THREE.FrontSide,
    })
  );
  labelMesh.position.y = -0.52;
  bottleGroup.add(labelMesh);

  /* ── Bottom cap ─────────────────────────────── */
  const capMesh = new THREE.Mesh(
    new THREE.CircleGeometry(0.70, SEG),
    new THREE.MeshPhysicalMaterial({ color: 0x4a1db5, roughness: 0.35, clearcoat: 0.3 })
  );
  capMesh.rotation.x = -Math.PI / 2;
  capMesh.position.y = -2.00;
  bottleGroup.add(capMesh);

  /* ── Collar ring (dark accent at neck) ─────── */
  const collarRing = new THREE.Mesh(
    new THREE.CylinderGeometry(0.43, 0.43, 0.065, SEG),
    new THREE.MeshPhysicalMaterial({ color: 0x3b0764, roughness: 0.35, clearcoat: 0.5 })
  );
  collarRing.position.y = 2.13;
  bottleGroup.add(collarRing);

  /* ── Pump collar ────────────────────────────── */
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.39, 0.24, SEG),
    pumpMat
  );
  collar.position.y = 2.25;
  bottleGroup.add(collar);

  /* ── Pump tube ──────────────────────────────── */
  const tube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.095, 0.095, 0.90, 32),
    pumpMat
  );
  tube.position.y = 2.72;
  bottleGroup.add(tube);

  /* ── Pump head (flared base + dome) ─────────── */
  const pumpBase = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.13, 0.30, 32),
    pumpMat
  );
  pumpBase.position.y = 3.22;
  bottleGroup.add(pumpBase);

  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2),
    pumpMat
  );
  dome.position.y = 3.37;
  bottleGroup.add(dome);

  /* ── Nozzle arm ─────────────────────────────── */
  const nozzleArm = new THREE.Mesh(
    new THREE.CylinderGeometry(0.080, 0.080, 0.62, 24),
    pumpMat
  );
  nozzleArm.rotation.z = Math.PI / 2;
  nozzleArm.position.set(0.31, 3.28, 0);
  bottleGroup.add(nozzleArm);

  /* ── Nozzle tip ─────────────────────────────── */
  const nozzleTip = new THREE.Mesh(
    new THREE.CylinderGeometry(0.055, 0.080, 0.14, 20),
    pumpMat
  );
  nozzleTip.rotation.z = Math.PI / 2;
  nozzleTip.position.set(0.67, 3.28, 0);
  bottleGroup.add(nozzleTip);

  /* hlStrip and glowDisc removed – they caused visible white lines */

  /* ================================================
     SPRING PHYSICS
     ================================================ */
  let rotY = 0.20,  rotX = 0.0;
  let sVelY = 0,    sVelX = 0;
  const K = 0.12,   D = 0.68;

  let isDragging = false, hasInteracted = false;
  let prevX = 0, prevY = 0, velX = 0, velY = 0;
  let scaleTarget = 1.0, scaleVel = 0;
  let idleTimer = null;

  function resetIdle() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { hasInteracted = false; }, 3500);
  }

  /* ── Mouse ─────────────────────────────────── */
  canvas.addEventListener('mousedown', (e) => {
    isDragging = hasInteracted = true;
    prevX = e.clientX; prevY = e.clientY;
    velX = velY = sVelY = sVelX = 0;
    scaleTarget = 0.97;
    hideHint(); clearTimeout(idleTimer);
  });

  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dx = e.clientX - prevX, dy = e.clientY - prevY;
    rotY += dx * 0.013;
    rotX  = Math.max(-0.50, Math.min(0.50, rotX + dy * 0.009));
    velX  = dx; velY = dy;
    prevX = e.clientX; prevY = e.clientY;
  });

  window.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false; scaleTarget = 1.0; resetIdle();
  });

  /* ── Hover parallax ─────────────────────────── */
  canvas.addEventListener('mousemove', (e) => {
    if (isDragging) return;
    const r  = canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left - r.width  * 0.5) / (r.width  * 0.5);
    const ny = (e.clientY - r.top  - r.height * 0.5) / (r.height * 0.5);
    rotY = 0.20 + nx * 0.48;
    rotX = Math.max(-0.28, Math.min(0.28, -ny * 0.18));
  });

  canvas.addEventListener('mouseleave', () => {
    if (isDragging) return;
    rotY = 0.20; rotX = 0.0;
  });

  /* ── Touch ─────────────────────────────────── */
  canvas.addEventListener('touchstart', (e) => {
    isDragging = hasInteracted = true;
    prevX = e.touches[0].clientX; prevY = e.touches[0].clientY;
    velX = velY = sVelY = sVelX = 0;
    scaleTarget = 0.97;
    hideHint(); clearTimeout(idleTimer);
  }, { passive: true });

  canvas.addEventListener('touchmove', (e) => {
    if (!isDragging) return;
    const dx = e.touches[0].clientX - prevX, dy = e.touches[0].clientY - prevY;
    rotY += dx * 0.013;
    rotX  = Math.max(-0.50, Math.min(0.50, rotX + dy * 0.009));
    velX  = dx; velY = dy;
    prevX = e.touches[0].clientX; prevY = e.touches[0].clientY;
  }, { passive: true });

  canvas.addEventListener('touchend', () => {
    isDragging = false; scaleTarget = 1.0; resetIdle();
  }, { passive: true });

  /* ================================================
     ANIMATION LOOP
     ================================================ */
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    /* Auto-rotate when idle */
    if (!isDragging && !hasInteracted) rotY += 0.0045;

    /* Inertia after release */
    if (!isDragging && (Math.abs(velX) > 0.3 || Math.abs(velY) > 0.3)) {
      rotY += velX * 0.006;
      rotX  = Math.max(-0.50, Math.min(0.50, rotX + velY * 0.004));
      velX *= 0.88; velY *= 0.88;
    }

    /* Spring toward target rotation */
    sVelY = (sVelY + (rotY - bottleGroup.rotation.y) * K) * D;
    sVelX = (sVelX + (rotX - bottleGroup.rotation.x) * K) * D;
    bottleGroup.rotation.y += sVelY;
    bottleGroup.rotation.x += sVelX;

    /* Gentle idle float */
    outerGroup.position.y = -0.60 + Math.sin(t * 0.88) * 0.07;

    /* Subtle tilt sway */
    outerGroup.rotation.z = TILT_Z + Math.sin(t * 0.38) * 0.010;

    /* Scale bounce on click/touch */
    scaleVel = (scaleVel + (scaleTarget - bottleGroup.scale.x) * 0.28) * 0.65;
    bottleGroup.scale.setScalar(bottleGroup.scale.x + scaleVel);

    /* Animate lights */
    accentPt.intensity   = 3.2 + Math.sin(t * 1.9) * 0.7;
    accentPt.position.set(
      1.5 + Math.sin(t * 0.55) * 0.8,
      1.5 + Math.cos(t * 0.70) * 0.4,
      2.5
    );

    /* (ground disc removed) */

    renderer.render(scene, camera);
  }

  animate();

  /* ================================================
     FEATURE CARD SCROLL ANIMATION
     ================================================ */
  const cards    = document.querySelectorAll('.feature-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 90}ms`;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach((c) => {
    c.style.opacity   = '0';
    c.style.transform = 'translateY(30px)';
    c.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(c);
  });

  const injectStyle = document.createElement('style');
  injectStyle.textContent = '.feature-card.visible{opacity:1!important;transform:translateY(0)!important}';
  document.head.appendChild(injectStyle);

})();
