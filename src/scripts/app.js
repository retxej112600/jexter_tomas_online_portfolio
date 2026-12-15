(function () {
  'use strict';

  const EMAIL_ADDRESS = 'jextertomas@gmail.com';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktopPointer = window.matchMedia('(pointer: fine)').matches && window.innerWidth >= 720;

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 1. Lucide Icons
  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // 2. Toast Notifications (Sonner-style)
  const toastStack = document.getElementById('toast-stack');
  function showToast(message) {
    if (!toastStack) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastStack.appendChild(toast);
    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo(toast, { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.22 });
      setTimeout(function () {
        window.gsap.to(toast, {
          y: 8,
          opacity: 0,
          duration: 0.2,
          onComplete: function () { toast.remove(); }
        });
      }, 2400);
    } else {
      setTimeout(function () { toast.remove(); }, 2400);
    }
  }

  // 3. Interactive tsParticles in Hero
  async function initParticles() {
    const container = document.getElementById('tsparticles-hero');
    if (!container || prefersReducedMotion || window.innerWidth < 720 || !window.tsParticles) {
      return;
    }

    const particleColor = '#3b82f6';
    const linkColor = '#38bdf8';

    try {
      await window.tsParticles.load({
        id: 'tsparticles-hero',
        options: {
          fullScreen: { enable: false },
          fpsLimit: 60,
          detectRetina: true,
          particles: {
            number: { value: 48, density: { enable: true } },
            color: { value: particleColor },
            opacity: { value: { min: 0.25, max: 0.6 } },
            size: { value: { min: 1.5, max: 3.5 } },
            links: {
              enable: true,
              distance: 140,
              color: linkColor,
              opacity: 0.35,
              width: 1
            },
            move: {
              enable: true,
              speed: 0.9,
              outModes: { default: 'bounce' }
            }
          },
          interactivity: {
            events: {
              onHover: { enable: true, mode: 'grab' },
              onClick: { enable: true, mode: 'push' }
            },
            modes: {
              grab: { distance: 165, links: { opacity: 0.7 } },
              push: { quantity: 3 }
            }
          }
        }
      });
    } catch (_) {
      // Non-critical visual enhancement
    }
  }

  // 4b. Continuous 3D Space Stage + Scroll-Solving Rubik's Cube + Vine-Clinging Monkey (Three.js)
  let threeState = null;

  function updateThreeTheme(theme) {
    if (!threeState) return;
    const isLight = theme === 'light';
    threeState.cubeBodyMat.color.setHex(0x0f172a);
    threeState.cubeGroup.traverse(function (obj) {
      if (obj.isMesh && Array.isArray(obj.material)) {
        obj.material.forEach(function (m) {
          m.opacity = isLight ? 0.88 : 0.78;
        });
      }
    });
    threeState.vineMat.color.setHex(0x22c55e);
    threeState.leafMat.color.setHex(0x4ade80);
    threeState.starMatFar.color.setHex(0xe2e8f0);
    threeState.starMatFar.opacity = 0.85;
    threeState.starMatNear.color.setHex(0x7dd3fc);
    threeState.starMatNear.opacity = 0.92;
    threeState.moonMat.opacity = 0.96;
    threeState.marsMat.opacity = 0.95;
    threeState.exoMat.opacity = 0.94;
    threeState.shipBodyMat.color.setHex(0xe2e8f0);
    threeState.suitMat.color.setHex(0xf8fafc);
  }

  function initThreeScrollBg(theme) {
    const canvas = document.getElementById('three-scroll-canvas');
    if (!canvas || prefersReducedMotion || !window.THREE) return;

    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 140);
    camera.position.set(0, 0, 14);

    // Space + Foreground Lighting
    scene.add(new THREE.AmbientLight(0xdbeafe, 0.72));
    const sunLight = new THREE.DirectionalLight(0xffffff, 1.15);
    sunLight.position.set(8, 10, 11);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
    rimLight.position.set(-9, -4, 6);
    scene.add(rimLight);

    // Procedural Texture Helpers for Realistic 3D Planets, Moons & Soft Stars
    function createStarSprite() {
      const c = document.createElement('canvas');
      c.width = 64;
      c.height = 64;
      const ctx = c.getContext('2d');
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.25, 'rgba(255,255,255,0.85)');
      g.addColorStop(0.55, 'rgba(186,230,253,0.28)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      return new THREE.CanvasTexture(c);
    }

    function createPlanetTexture(mode) {
      const c = document.createElement('canvas');
      c.width = 512;
      c.height = 256;
      const ctx = c.getContext('2d');

      if (mode === 'moon') {
        ctx.fillStyle = '#aeb8c4';
        ctx.fillRect(0, 0, 512, 256);
        for (let i = 0; i < 40; i++) {
          ctx.fillStyle = i % 2 === 0 ? 'rgba(71,85,105,0.24)' : 'rgba(226,232,240,0.18)';
          ctx.beginPath();
          ctx.ellipse(Math.random() * 512, Math.random() * 256, 18 + Math.random() * 48, 12 + Math.random() * 28, Math.random() * Math.PI, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = 0; i < 55; i++) {
          const x = Math.random() * 512;
          const y = Math.random() * 256;
          const r = 4 + Math.random() * 18;
          ctx.fillStyle = 'rgba(51,65,85,0.42)';
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(241,245,249,0.45)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x - 1, y - 1, r, 0.2, Math.PI * 1.2);
          ctx.stroke();
        }
      } else if (mode === 'gas') {
        const bands = ['#1e3a5f', '#2c5282', '#3b82f6', '#60a5fa', '#1e40af', '#0284c7', '#1d4ed8'];
        for (let y = 0; y < 256; y += 8) {
          ctx.fillStyle = bands[(y / 8) % bands.length];
          ctx.fillRect(0, y, 512, 10);
        }
        for (let i = 0; i < 28; i++) {
          ctx.fillStyle = 'rgba(186,230,253,0.16)';
          ctx.fillRect(Math.random() * 420, Math.random() * 256, 40 + Math.random() * 140, 3 + Math.random() * 6);
        }
        ctx.fillStyle = 'rgba(56,189,248,0.45)';
        ctx.beginPath();
        ctx.ellipse(320, 148, 28, 15, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = '#0f3d6e';
        ctx.fillRect(0, 0, 512, 256);
        for (let i = 0; i < 22; i++) {
          ctx.fillStyle = i % 3 === 0 ? '#15803d' : '#166534';
          ctx.beginPath();
          ctx.ellipse(Math.random() * 512, 30 + Math.random() * 196, 20 + Math.random() * 50, 12 + Math.random() * 32, Math.random() * 3, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = 0; i < 32; i++) {
          ctx.fillStyle = 'rgba(255,255,255,0.32)';
          ctx.beginPath();
          ctx.ellipse(Math.random() * 512, Math.random() * 256, 22 + Math.random() * 60, 5 + Math.random() * 10, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      return new THREE.CanvasTexture(c);
    }

    // ------------------------------------------------------------------
    // A. SPACE BACKGROUND (Starfield, Planets, Moons, Meteors, Spaceship, Astronaut)
    // ------------------------------------------------------------------
    const starSprite = createStarSprite();
    function createStarLayer(count, size, spreadX, spreadY, minZ, maxZ) {
      const pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = (Math.random() - 0.5) * spreadX;
        pos[i * 3 + 1] = (Math.random() - 0.5) * spreadY;
        pos[i * 3 + 2] = minZ + Math.random() * (maxZ - minZ);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        size: size,
        map: starSprite,
        alphaTest: 0.01,
        transparent: true,
        depthWrite: false
      });
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);
      return { pts: pts, mat: mat };
    }
    const starsFar = createStarLayer(240, 0.22, 42, 30, -24, -10);
    const starsNear = createStarLayer(75, 0.34, 32, 24, -10, -2);

    // Load Real NASA / Three.js Planet Textures (with procedural CanvasTexture fallback)
    const texLoader = new THREE.TextureLoader();
    texLoader.setCrossOrigin('anonymous');
    const PLANET_TEX_BASE = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@r147/examples/textures/planets/';

    // Cratered Moon (Real NASA moon_1024.jpg + bump relief)
    const moonFallback = createPlanetTexture('moon');
    const moonMat = new THREE.MeshStandardMaterial({
      map: moonFallback,
      bumpMap: moonFallback,
      bumpScale: 0.05,
      roughness: 0.9,
      transparent: true
    });
    texLoader.load(PLANET_TEX_BASE + 'moon_1024.jpg', function (tex) {
      moonMat.map = tex;
      moonMat.bumpMap = tex;
      moonMat.needsUpdate = true;
    });
    const moonMesh = new THREE.Mesh(new THREE.SphereGeometry(1.45, 40, 32), moonMat);
    scene.add(moonMesh);

    // Red Planet (Mars-style rocky planet using real NASA surface + bump relief + warm rim)
    const marsMat = new THREE.MeshStandardMaterial({
      color: 0xd96b43,
      map: moonFallback,
      bumpMap: moonFallback,
      bumpScale: 0.05,
      roughness: 0.85,
      transparent: true
    });
    texLoader.load(PLANET_TEX_BASE + 'moon_1024.jpg', function (tex) {
      marsMat.map = tex;
      marsMat.bumpMap = tex;
      marsMat.needsUpdate = true;
    });
    const marsGroup = new THREE.Group();
    marsGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.18, 38, 30), marsMat));
    const marsAtmoMat = new THREE.MeshBasicMaterial({
      color: 0xfb923c,
      transparent: true,
      opacity: 0.16,
      side: THREE.BackSide
    });
    marsGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.29, 28, 24), marsAtmoMat));
    scene.add(marsGroup);

    // Distant Earth / Exoplanet (Real NASA earth_atmos_2048.jpg + cloud layer + atmosphere rim)
    const exoMat = new THREE.MeshStandardMaterial({
      map: createPlanetTexture('planet'),
      roughness: 0.65,
      transparent: true
    });
    texLoader.load(PLANET_TEX_BASE + 'earth_atmos_2048.jpg', function (tex) {
      exoMat.map = tex;
      exoMat.needsUpdate = true;
    });
    const exoGroup = new THREE.Group();
    exoGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.05, 36, 30), exoMat));

    const cloudMat = new THREE.MeshStandardMaterial({
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    const cloudMesh = new THREE.Mesh(new THREE.SphereGeometry(1.075, 32, 26), cloudMat);
    cloudMesh.visible = false;
    texLoader.load(PLANET_TEX_BASE + 'earth_clouds_1024.png', function (tex) {
      cloudMat.map = tex;
      cloudMat.needsUpdate = true;
      cloudMesh.visible = true;
    });
    exoGroup.add(cloudMesh);

    const atmoMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.18,
      side: THREE.BackSide
    });
    exoGroup.add(new THREE.Mesh(new THREE.SphereGeometry(1.16, 28, 24), atmoMat));
    scene.add(exoGroup);

    // Realistic 3D Spaceship (LatheGeometry fuselage + nacelles + dual-layer ion thrusters)
    const shipGroup = new THREE.Group();
    shipGroup.position.set(1.6, 1.8, -4.5);
    scene.add(shipGroup);

    const shipBodyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.55, transparent: true, opacity: 0.95 });
    const shipTrimMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.4, transparent: true, opacity: 0.95 });
    const shipDarkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.6, transparent: true, opacity: 0.95 });
    const canopyMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0284c7, emissiveIntensity: 0.45, roughness: 0.1, metalness: 0.75, transparent: true, opacity: 0.9 });
    const flameCoreMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.92 });
    const flameOuterMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 });

    const hullProfile = [
      new THREE.Vector2(0.0, 1.05),
      new THREE.Vector2(0.12, 0.72),
      new THREE.Vector2(0.26, 0.32),
      new THREE.Vector2(0.31, -0.25),
      new THREE.Vector2(0.24, -0.68),
      new THREE.Vector2(0.16, -0.75)
    ];
    shipGroup.add(new THREE.Mesh(new THREE.LatheGeometry(hullProfile, 24), shipBodyMat));

    const shipCanopy = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14), canopyMat);
    shipCanopy.scale.set(0.85, 1.65, 0.75);
    shipCanopy.position.set(0, 0.25, 0.2);
    shipGroup.add(shipCanopy);

    const thrusterFlames = [];
    [-1, 1].forEach(function (side) {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.42, 0.045), shipTrimMat);
      wing.position.set(side * 0.48, -0.28, -0.02);
      wing.rotation.z = side * -0.38;
      shipGroup.add(wing);

      const nacelle = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 0.56, 14), shipDarkMat);
      nacelle.position.set(side * 0.78, -0.38, -0.02);
      shipGroup.add(nacelle);

      const fCore = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.45, 10), flameCoreMat);
      fCore.rotation.x = Math.PI;
      fCore.position.set(side * 0.78, -0.88, -0.02);
      shipGroup.add(fCore);

      const fOuter = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.7, 10), flameOuterMat);
      fOuter.rotation.x = Math.PI;
      fOuter.position.set(side * 0.78, -1.0, -0.02);
      shipGroup.add(fOuter);
      thrusterFlames.push(fCore, fOuter);
    });
    const dorsalFin = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.34), shipTrimMat);
    dorsalFin.position.set(0, -0.32, -0.28);
    dorsalFin.rotation.x = 0.35;
    shipGroup.add(dorsalFin);

    // Realistic 3D Floating Astronaut (Gold EVA Visor + PLSS Backpack + Jointed Suit)
    const astroRoot = new THREE.Group();
    astroRoot.position.set(-1.7, -1.4, -3.2);
    astroRoot.visible = window.innerWidth >= 720;
    scene.add(astroRoot);

    const suitMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.45, metalness: 0.08, transparent: true, opacity: 0.96 });
    const astroJointMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6, transparent: true, opacity: 0.96 });
    const goldVisorMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0x78350f, emissiveIntensity: 0.35, roughness: 0.1, metalness: 0.88, transparent: true, opacity: 0.96 });

    const astroTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.64, 18), suitMat);
    astroRoot.add(astroTorso);

    // PLSS Life-Support Backpack + Twin Oxygen Tanks
    const plss = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.54, 0.22), suitMat);
    plss.position.set(0, 0.04, -0.24);
    astroRoot.add(plss);
    [-0.12, 0.12].forEach(function (ox) {
      const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 12), astroJointMat);
      tank.position.set(ox, 0.02, -0.35);
      astroRoot.add(tank);
    });

    const dcm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.18, 0.08), astroJointMat);
    dcm.position.set(0, 0.08, 0.26);
    astroRoot.add(dcm);

    const astroHead = new THREE.Group();
    astroHead.position.set(0, 0.56, 0);
    astroRoot.add(astroHead);
    astroHead.add(new THREE.Mesh(new THREE.SphereGeometry(0.3, 22, 20), suitMat));
    const astroVisor = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 18), goldVisorMat);
    astroVisor.scale.set(0.95, 0.78, 0.72);
    astroVisor.position.set(0, 0.02, 0.14);
    astroHead.add(astroVisor);

    // Jagged 3D Meteors with Dual-Layer Fiery/Ion Tails
    const meteorRockMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.92, metalness: 0.15, transparent: true, opacity: 0.94 });
    const meteorInnerMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.72 });
    const meteorOuterMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.34 });
    const meteors = [];

    function createCraggyRockGeo(radius) {
      const g = new THREE.IcosahedronGeometry(radius, 1);
      const pos = g.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vy = pos.getY(i);
        const vz = pos.getZ(i);
        const jitter = 0.78 + 0.38 * Math.abs(Math.sin(vx * 12.7 + vy * 7.3 + vz * 5.1));
        pos.setXYZ(i, vx * jitter, vy * jitter, vz * jitter);
      }
      g.computeVertexNormals();
      return g;
    }

    function getHalfBoundsAtZ(z) {
      const dist = Math.max(1, camera.position.z - z);
      const halfH = Math.tan((camera.fov * Math.PI) / 360) * dist;
      return { halfW: halfH * camera.aspect, halfH: halfH };
    }

    function resetMeteor(m, initialIndex) {
      const z = -4 - Math.random() * 10;
      const bounds = getHalfBoundsAtZ(z);
      const stagger = initialIndex >= 0 ? initialIndex * 2.8 : Math.random() * 6;
      m.group.position.set(
        bounds.halfW + 2.5 + stagger,
        bounds.halfH * (0.45 + Math.random() * 0.65) + 1.5,
        z
      );
      m.speed = 0.035 + Math.random() * 0.045;
    }

    for (let i = 0; i < 6; i++) {
      const mGroup = new THREE.Group();
      const s = 0.13 + Math.random() * 0.13;
      const rock = new THREE.Mesh(createCraggyRockGeo(s), meteorRockMat);
      mGroup.add(rock);

      const tailInner = new THREE.Mesh(new THREE.ConeGeometry(s * 0.65, s * 4.8, 10), meteorInnerMat);
      tailInner.rotation.z = -Math.PI / 2;
      tailInner.position.x = s * 2.4;
      mGroup.add(tailInner);

      const tailOuter = new THREE.Mesh(new THREE.ConeGeometry(s * 1.05, s * 7.5, 10), meteorOuterMat);
      tailOuter.rotation.z = -Math.PI / 2;
      tailOuter.position.x = s * 3.7;
      mGroup.add(tailOuter);

      mGroup.rotation.z = 0.52;
      scene.add(mGroup);
      const meteor = { group: mGroup, rock: rock, speed: 0.05 };
      resetMeteor(meteor, i);
      meteors.push(meteor);
    }

    // ------------------------------------------------------------------
    // B. FOREGROUND: Scroll-Solving 3D Rubik's Cube (Pushed Far Right)
    // ------------------------------------------------------------------
    function getSideOffset() {
      return window.innerWidth < 720 ? 0 : Math.min(6.4, Math.max(4.4, camera.aspect * 3.5));
    }
    const cubeGroup = new THREE.Group();
    cubeGroup.position.set(getSideOffset(), 0, 0.5);
    scene.add(cubeGroup);

    const faceColors = [0xef4444, 0xf97316, 0xf8fafc, 0xeab308, 0x2563eb, 0x10b981];
    const stickerMats = faceColors.map(function (hex) {
      return new THREE.MeshStandardMaterial({
        color: hex,
        roughness: 0.35,
        metalness: 0.05,
        transparent: true,
        opacity: 0.78
      });
    });
    const cubeBodyMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.6,
      transparent: true,
      opacity: 0.85
    });

    const cubieGeo = new THREE.BoxGeometry(0.92, 0.92, 0.92);
    const cubies = [];
    const spacing = 1.0;

    for (let ix = -1; ix <= 1; ix++) {
      for (let iy = -1; iy <= 1; iy++) {
        for (let iz = -1; iz <= 1; iz++) {
          const mats = [
            ix === 1 ? stickerMats[0] : cubeBodyMat,
            ix === -1 ? stickerMats[1] : cubeBodyMat,
            iy === 1 ? stickerMats[2] : cubeBodyMat,
            iy === -1 ? stickerMats[3] : cubeBodyMat,
            iz === 1 ? stickerMats[4] : cubeBodyMat,
            iz === -1 ? stickerMats[5] : cubeBodyMat
          ];
          const mesh = new THREE.Mesh(cubieGeo, mats);
          cubeGroup.add(mesh);
          cubies.push({ mesh: mesh, ix: ix, iy: iy, iz: iz });
        }
      }
    }

    const SCRAMBLE_MOVES = [
      { axis: 'y', layer: 1, dir: 1 },
      { axis: 'x', layer: 1, dir: -1 },
      { axis: 'z', layer: 1, dir: 1 },
      { axis: 'y', layer: -1, dir: -1 },
      { axis: 'x', layer: -1, dir: 1 },
      { axis: 'z', layer: -1, dir: -1 },
      { axis: 'y', layer: 1, dir: -1 },
      { axis: 'x', layer: 1, dir: 1 },
      { axis: 'z', layer: 1, dir: -1 },
      { axis: 'y', layer: -1, dir: 1 }
    ];

    const axisVec = {
      x: new THREE.Vector3(1, 0, 0),
      y: new THREE.Vector3(0, 1, 0),
      z: new THREE.Vector3(0, 0, 1)
    };
    const tempVec = new THREE.Vector3();
    const tempQuat = new THREE.Quaternion();

    function applyMoveToCubie(state, move, angle) {
      const coord = move.axis === 'x' ? state.gx : move.axis === 'y' ? state.gy : state.gz;
      if (coord !== move.layer) return;
      const q = tempQuat.setFromAxisAngle(axisVec[move.axis], angle);
      tempVec.set(state.px, state.py, state.pz).applyQuaternion(q);
      state.px = tempVec.x;
      state.py = tempVec.y;
      state.pz = tempVec.z;
      state.quat.premultiply(q);

      if (Math.abs(Math.abs(angle) - Math.PI / 2) < 0.001) {
        state.gx = Math.round(state.px);
        state.gy = Math.round(state.py);
        state.gz = Math.round(state.pz);
        state.px = state.gx;
        state.py = state.gy;
        state.pz = state.gz;
      }
    }

    function applyCubeScrollState(ratio, extraMoveProgress) {
      const clamped = Math.max(0, Math.min(1, ratio));
      const unsolveProgress = (1 - clamped) * SCRAMBLE_MOVES.length;
      const fullMoves = Math.floor(unsolveProgress);
      const partial = unsolveProgress - fullMoves;

      const extraMoves = Math.max(0, extraMoveProgress || 0);
      const fullExtra = Math.floor(extraMoves);
      const partialExtra = extraMoves - fullExtra;

      for (let i = 0; i < cubies.length; i++) {
        const c = cubies[i];
        const state = {
          gx: c.ix, gy: c.iy, gz: c.iz,
          px: c.ix, py: c.iy, pz: c.iz,
          quat: new THREE.Quaternion()
        };
        for (let m = 0; m < fullMoves; m++) {
          const mv = SCRAMBLE_MOVES[m];
          applyMoveToCubie(state, mv, mv.dir * (Math.PI / 2));
        }
        if (partial > 0 && fullMoves < SCRAMBLE_MOVES.length) {
          const mv = SCRAMBLE_MOVES[fullMoves];
          applyMoveToCubie(state, mv, mv.dir * (Math.PI / 2) * partial);
        }
        for (let e = 0; e < fullExtra; e++) {
          const mv = SCRAMBLE_MOVES[e % SCRAMBLE_MOVES.length];
          applyMoveToCubie(state, mv, mv.dir * (Math.PI / 2));
        }
        if (partialExtra > 0) {
          const mv = SCRAMBLE_MOVES[fullExtra % SCRAMBLE_MOVES.length];
          applyMoveToCubie(state, mv, mv.dir * (Math.PI / 2) * partialExtra);
        }
        c.mesh.position.set(state.px * spacing, state.py * spacing, state.pz * spacing);
        c.mesh.quaternion.copy(state.quat);
      }
    }

    // ------------------------------------------------------------------
    // C. FOREGROUND: 3D Space Monkey Clinging to Far-Left Jungle Vine
    // ------------------------------------------------------------------
    const charRoot = new THREE.Group();
    charRoot.position.set(
      window.innerWidth < 720 ? -(getHalfBoundsAtZ(0.4).halfW * 0.78) : -getSideOffset(),
      -0.35,
      0.4
    );
    charRoot.rotation.y = 0.38;
    charRoot.scale.setScalar(window.innerWidth < 720 ? 0.68 : 1);
    charRoot.visible = true;
    scene.add(charRoot);

    const furMat = new THREE.MeshStandardMaterial({ color: 0x8b5a2b, roughness: 0.65, transparent: true, opacity: 0.92 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0xe6c29f, roughness: 0.55, transparent: true, opacity: 0.94 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3, transparent: true, opacity: 0.95 });
    const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, transparent: true, opacity: 0.95 });
    const vineMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55, transparent: true, opacity: 0.85 });
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.45, side: THREE.DoubleSide, transparent: true, opacity: 0.88 });
    const branchMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.75, transparent: true, opacity: 0.88 });

    const vineX = -0.82;
    const vinePoints = [];
    for (let v = -10; v <= 10; v++) {
      vinePoints.push(new THREE.Vector3(Math.sin(v * 0.65) * 0.05, v * 1.0, Math.cos(v * 0.55) * 0.04));
    }
    const vineCurve = new THREE.CatmullRomCurve3(vinePoints);
    const vineMesh = new THREE.Mesh(new THREE.TubeGeometry(vineCurve, 56, 0.065, 10, false), vineMat);
    vineMesh.position.set(vineX, 0, 0);
    charRoot.add(vineMesh);

    const leavesGroup = new THREE.Group();
    leavesGroup.position.set(vineX, 0, 0);
    const leafGeo = new THREE.SphereGeometry(0.22, 8, 8);
    leafGeo.scale(1.4, 0.25, 0.75);
    const knotGeo = new THREE.SphereGeometry(0.095, 10, 10);

    for (let l = -4; l <= 4; l++) {
      const knot = new THREE.Mesh(knotGeo, branchMat);
      knot.position.y = l * 2.0;
      leavesGroup.add(knot);
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      const side = l % 2 === 0 ? -1 : 1;
      leaf.position.set(side * 0.2, l * 2.0 + 0.55, 0.05);
      leaf.rotation.z = side * 0.55;
      leaf.rotation.y = side * 0.3;
      leavesGroup.add(leaf);
    }
    charRoot.add(leavesGroup);

    const charBody = new THREE.Group();
    charBody.position.set(-0.08, -0.1, 0);
    charRoot.add(charBody);

    const torso = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 18), furMat);
    torso.scale.set(0.88, 1.22, 0.85);
    torso.position.set(0, 0.05, 0);
    charBody.add(torso);

    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.33, 18, 16), skinMat);
    belly.scale.set(0.82, 1.12, 0.52);
    belly.position.set(-0.18, 0.02, 0);
    charBody.add(belly);

    const headGroup = new THREE.Group();
    headGroup.position.set(-0.06, 0.82, 0);
    charBody.add(headGroup);
    headGroup.add(new THREE.Mesh(new THREE.SphereGeometry(0.37, 22, 22), furMat));

    const faceMask = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 16), skinMat);
    faceMask.scale.set(0.75, 0.85, 0.92);
    faceMask.position.set(-0.18, 0.02, 0);
    headGroup.add(faceMask);

    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.21, 16, 14), skinMat);
    muzzle.scale.set(0.95, 0.76, 1.02);
    muzzle.position.set(-0.29, -0.1, 0);
    headGroup.add(muzzle);

    [-0.04, 0.04].forEach(function (nz) {
      const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), darkMat);
      nostril.position.set(-0.47, -0.05, nz);
      headGroup.add(nostril);
    });

    [-0.35, 0.35].forEach(function (ez) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 14), furMat);
      ear.scale.set(0.45, 1, 1);
      ear.position.set(0.02, 0.05, ez);
      headGroup.add(ear);
      const innerEar = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), skinMat);
      innerEar.scale.set(0.4, 0.85, 0.85);
      innerEar.position.set(-0.02, 0.05, ez * 1.03);
      headGroup.add(innerEar);
    });

    [-0.125, 0.125].forEach(function (ez) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), eyeWhiteMat);
      eye.position.set(-0.32, 0.11, ez);
      headGroup.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), darkMat);
      pupil.position.set(-0.375, 0.11, ez);
      headGroup.add(pupil);
    });

    // Astronaut Space Helmet around Monkey Head
    const monkeyHelmetMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.12,
      roughness: 0.08,
      metalness: 0.15,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    });
    const monkeyHelmet = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), monkeyHelmetMat);
    monkeyHelmet.position.set(-0.04, 0.02, 0);
    headGroup.add(monkeyHelmet);

    const monkeyCollar = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.05, 10, 28), astroJointMat);
    monkeyCollar.rotation.x = Math.PI / 2;
    monkeyCollar.position.set(-0.02, -0.36, 0);
    headGroup.add(monkeyCollar);

    const monkeyAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 8), shipTrimMat);
    monkeyAntenna.position.set(0.18, 0.46, 0.24);
    monkeyAntenna.rotation.z = -0.3;
    headGroup.add(monkeyAntenna);

    // Tapered + Curled Monkey Tail with Rounded Tip
    const tailGroup = new THREE.Group();
    tailGroup.position.set(0.28, -0.32, 0);
    const tailCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.45, -0.08, 0.06),
      new THREE.Vector3(0.82, 0.35, -0.05),
      new THREE.Vector3(0.76, 0.92, 0.06),
      new THREE.Vector3(1.02, 1.18, 0.02),
      new THREE.Vector3(1.14, 1.02, -0.02)
    ]);
    const tailTubularSegs = 28;
    const tailRadialSegs = 10;
    const tailGeo = new THREE.TubeGeometry(tailCurve, tailTubularSegs, 0.058, tailRadialSegs, false);
    const tailPos = tailGeo.attributes.position;
    for (let i = 0; i <= tailTubularSegs; i++) {
      const t = i / tailTubularSegs;
      const center = tailCurve.getPointAt(t);
      const taper = 1 - 0.52 * t;
      for (let j = 0; j <= tailRadialSegs; j++) {
        const idx = i * (tailRadialSegs + 1) + j;
        tailPos.setXYZ(
          idx,
          center.x + (tailPos.getX(idx) - center.x) * taper,
          center.y + (tailPos.getY(idx) - center.y) * taper,
          center.z + (tailPos.getZ(idx) - center.z) * taper
        );
      }
    }
    tailGeo.computeVertexNormals();
    tailGroup.add(new THREE.Mesh(tailGeo, furMat));
    const tailTip = new THREE.Mesh(new THREE.SphereGeometry(0.058 * 0.48, 10, 10), furMat);
    tailTip.position.copy(tailCurve.getPointAt(1));
    tailGroup.add(tailTip);
    charBody.add(tailGroup);

    // Shared Joint-Pivot Limb Builder (used for both Monkey and Astronaut)
    function createJointedLimb(parent, cfg, primaryMat, jointMat, endMat) {
      const root = new THREE.Group();
      root.position.set(cfg.px, cfg.py, cfg.pz);
      root.add(new THREE.Mesh(new THREE.SphereGeometry(cfg.r1, 10, 10), jointMat));

      const upperGeo = new THREE.CylinderGeometry(cfg.r1, cfg.r2, cfg.len1, 10);
      upperGeo.translate(0, -cfg.len1 / 2, 0);
      root.add(new THREE.Mesh(upperGeo, primaryMat));

      const mid = new THREE.Group();
      mid.position.set(0, -cfg.len1, 0);
      root.add(mid);
      mid.add(new THREE.Mesh(new THREE.SphereGeometry(cfg.r2, 10, 10), jointMat));

      const lowerGeo = new THREE.CylinderGeometry(cfg.r2, cfg.r3, cfg.len2, 10);
      lowerGeo.translate(0, -cfg.len2 / 2, 0);
      mid.add(new THREE.Mesh(lowerGeo, primaryMat));

      const end = new THREE.Mesh(new THREE.SphereGeometry(cfg.endR, 10, 10), endMat);
      if (cfg.endScale) end.scale.set(cfg.endScale[0], cfg.endScale[1], cfg.endScale[2]);
      end.position.set(0, -cfg.len2, 0);
      mid.add(end);

      parent.add(root);
      return { root: root, mid: mid };
    }

    const astroArmL = createJointedLimb(astroRoot, { px: -0.34, py: 0.22, pz: 0, r1: 0.08, r2: 0.068, r3: 0.058, len1: 0.3, len2: 0.28, endR: 0.082 }, suitMat, astroJointMat, shipTrimMat);
    const astroArmR = createJointedLimb(astroRoot, { px: 0.34, py: 0.22, pz: 0, r1: 0.08, r2: 0.068, r3: 0.058, len1: 0.3, len2: 0.28, endR: 0.082 }, suitMat, astroJointMat, shipTrimMat);
    const astroLegL = createJointedLimb(astroRoot, { px: -0.14, py: -0.32, pz: 0, r1: 0.095, r2: 0.078, r3: 0.068, len1: 0.32, len2: 0.32, endR: 0.09, endScale: [1, 0.75, 1.35] }, suitMat, astroJointMat, astroJointMat);
    const astroLegR = createJointedLimb(astroRoot, { px: 0.14, py: -0.32, pz: 0, r1: 0.095, r2: 0.078, r3: 0.068, len1: 0.32, len2: 0.32, endR: 0.09, endScale: [1, 0.75, 1.35] }, suitMat, astroJointMat, astroJointMat);

    const armFront = createJointedLimb(charBody, { px: -0.14, py: 0.4, pz: 0.24, r1: 0.095, r2: 0.08, r3: 0.065, len1: 0.44, len2: 0.42, endR: 0.115 }, furMat, furMat, skinMat);
    const armBack = createJointedLimb(charBody, { px: -0.14, py: 0.4, pz: -0.24, r1: 0.095, r2: 0.08, r3: 0.065, len1: 0.44, len2: 0.42, endR: 0.115 }, furMat, furMat, skinMat);
    const legL = createJointedLimb(charBody, { px: -0.06, py: -0.38, pz: 0.2, r1: 0.11, r2: 0.09, r3: 0.07, len1: 0.42, len2: 0.4, endR: 0.11, endScale: [1.3, 0.7, 0.9] }, furMat, furMat, skinMat);
    const legR = createJointedLimb(charBody, { px: -0.06, py: -0.38, pz: -0.2, r1: 0.11, r2: 0.09, r3: 0.07, len1: 0.42, len2: 0.4, endR: 0.11, endScale: [1.3, 0.7, 0.9] }, furMat, furMat, skinMat);

    // Random Left<->Right Space Drifters (Moons, Planets, Spaceship, Astronaut)
    function spawnDrifter(d, initialIndex) {
      d.dir = Math.random() < 0.5 ? 1 : -1;
      const bounds = getHalfBoundsAtZ(d.zBase);
      const edgeX = bounds.halfW + d.margin;
      const stagger = initialIndex >= 0 ? initialIndex * 2.4 : Math.random() * 2.5;
      const startX = -d.dir * (edgeX + stagger);
      d.yBase = (Math.random() - 0.5) * Math.min(bounds.halfH * 1.35, 8.5);
      d.obj.position.set(startX, d.yBase, d.zBase);
    }

    const drifters = [
      { obj: moonMesh, dir: -1, speed: 0.008, yBase: 2.5, zBase: -9.5, ampY: 0.22, freqY: 0.4, margin: 3.2 },
      { obj: marsGroup, dir: 1, speed: 0.006, yBase: -2.2, zBase: -12.5, ampY: 0.2, freqY: 0.35, margin: 3.8 },
      { obj: exoGroup, dir: -1, speed: 0.005, yBase: 3.1, zBase: -14.5, ampY: 0.18, freqY: 0.3, margin: 4.5 },
      { obj: shipGroup, dir: 1, speed: 0.028, yBase: 1.2, zBase: -4.5, ampY: 0.35, freqY: 1.1, margin: 2.8, isShip: true },
      { obj: astroRoot, dir: -1, speed: 0.018, yBase: -1.1, zBase: -3.2, ampY: 0.4, freqY: 0.9, margin: 2.4 }
    ];
    drifters.forEach(function (d, idx) { spawnDrifter(d, idx); });

    threeState = {
      cubeBodyMat: cubeBodyMat,
      cubeGroup: cubeGroup,
      vineMat: vineMat,
      leafMat: leafMat,
      starMatFar: starsFar.mat,
      starMatNear: starsNear.mat,
      moonMat: moonMat,
      marsMat: marsMat,
      exoMat: exoMat,
      shipBodyMat: shipBodyMat,
      suitMat: suitMat
    };
    updateThreeTheme(theme);

    const stageEl = canvas.closest('.scroll-bg-stage');
    const finaleSpacer = document.getElementById('finale-scroll-spacer');
    const finaleHint = document.getElementById('cube-finale-hint');
    const footerEl = document.querySelector('.site-footer');
    const footerCols = footerEl ? Array.from(footerEl.querySelectorAll('.footer-grid > div')) : [];
    const footerBottom = footerEl ? footerEl.querySelector('.footer-bottom') : null;

    let cubeInteractive = false;
    let cubeDragging = false;
    let cubeDragMoved = false;
    let cubeDragLastX = 0;
    let cubeDragLastY = 0;
    let cubeUserRotX = 0;
    let cubeUserRotY = 0;
    let cubeVelX = 0;
    let cubeVelY = 0;
    let extraTwist = 0;
    let targetExtraTwist = 0;

    if (stageEl) {
      stageEl.addEventListener('pointerdown', function (e) {
        if (!cubeInteractive) return;
        cubeDragging = true;
        cubeDragMoved = false;
        cubeDragLastX = e.clientX;
        cubeDragLastY = e.clientY;
        cubeVelX = 0;
        cubeVelY = 0;
        stageEl.classList.add('is-cube-dragging');
        stageEl.setPointerCapture(e.pointerId);
      });

      stageEl.addEventListener('pointermove', function (e) {
        if (!cubeDragging) return;
        const dx = e.clientX - cubeDragLastX;
        const dy = e.clientY - cubeDragLastY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) cubeDragMoved = true;
        cubeUserRotY += dx * 0.01;
        cubeUserRotX += dy * 0.01;
        cubeVelY = dx * 0.008;
        cubeVelX = dy * 0.008;
        cubeDragLastX = e.clientX;
        cubeDragLastY = e.clientY;
      });

      function endCubeDrag(e) {
        if (!cubeDragging) return;
        cubeDragging = false;
        stageEl.classList.remove('is-cube-dragging');
        if (e && e.pointerId !== undefined && stageEl.hasPointerCapture(e.pointerId)) {
          stageEl.releasePointerCapture(e.pointerId);
        }
        if (!cubeDragMoved && cubeInteractive) {
          targetExtraTwist += 1;
        }
      }

      stageEl.addEventListener('pointerup', endCubeDrag);
      stageEl.addEventListener('pointercancel', endCubeDrag);
    }

    let scrollRatio = 0;
    let smoothedRatio = 0;
    let targetScrollY = window.scrollY;
    let smoothedScrollY = window.scrollY;
    let lastScrollTime = performance.now();

    function updateScrollRatio() {
      targetScrollY = window.scrollY;
      lastScrollTime = performance.now();
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scrollRatio = targetScrollY / maxScroll;
    }
    updateScrollRatio();
    window.addEventListener('scroll', updateScrollRatio, { passive: true });

    window.addEventListener('resize', function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const offset = getSideOffset();
      cubeGroup.position.x = offset;
      charRoot.position.x = window.innerWidth < 720 ? -(getHalfBoundsAtZ(0.4).halfW * 0.78) : -offset;
      charRoot.scale.setScalar(window.innerWidth < 720 ? 0.68 : 1);
      astroRoot.visible = window.innerWidth >= 720;
    }, { passive: true });

    let clock = 0;
    function animate() {
      clock += 0.008;
      smoothedRatio += (scrollRatio - smoothedRatio) * 0.14;
      smoothedScrollY += (targetScrollY - smoothedScrollY) * 0.14;
      const scrollVelocity = Math.min(1, Math.abs(targetScrollY - smoothedScrollY) / 40);

      // 1. Space Background Animation (Random Left<->Right Drift + Scroll Boost)
      starsFar.pts.rotation.y = clock * 0.02 + smoothedRatio * 0.45;
      starsFar.pts.position.y = smoothedRatio * 1.4;
      starsNear.pts.rotation.y = clock * 0.04 + smoothedRatio * 0.85;
      starsNear.pts.position.y = smoothedRatio * 2.6;

      moonMesh.rotation.y = clock * 0.1 + smoothedRatio * 0.8;
      marsGroup.rotation.y = -clock * 0.12 + smoothedRatio * 0.9;
      exoGroup.rotation.y = clock * 0.14;
      if (cloudMesh.visible) cloudMesh.rotation.y = clock * 0.05;

      const driftBoost = 1 + scrollVelocity * 2.8;
      for (let i = 0; i < drifters.length; i++) {
        const d = drifters[i];
        d.obj.position.x += d.dir * d.speed * driftBoost;
        d.obj.position.y = d.yBase + Math.sin(clock * d.freqY + i) * d.ampY;
        if (d.isShip) {
          d.obj.rotation.z = d.dir === 1 ? -Math.PI / 2 + 0.18 : Math.PI / 2 - 0.18;
          d.obj.rotation.y = clock * 0.25;
          d.obj.rotation.x = 0.2 + scrollVelocity * 0.2;
        }
        const exitX = getHalfBoundsAtZ(d.zBase).halfW + d.margin;
        if ((d.dir === 1 && d.obj.position.x > exitX) || (d.dir === -1 && d.obj.position.x < -exitX)) {
          spawnDrifter(d, -1);
        }
      }

      const flamePulse = 0.85 + Math.sin(clock * 18) * 0.2 + scrollVelocity * 0.9;
      thrusterFlames.forEach(function (f) { f.scale.set(1, flamePulse, 1); });

      // Floating Astronaut zero-G tumble & periodic wave
      const swim = clock * 1.3 + smoothedRatio * 10;
      astroRoot.rotation.z = Math.sin(clock * 0.7) * 0.22 + smoothedRatio * 0.8;
      astroRoot.rotation.y = 0.35 + Math.sin(clock * 0.5) * 0.22 + smoothedRatio * 1.2;
      const wavePhase = Math.max(0, Math.sin(clock * 0.65));
      astroArmR.root.rotation.z = 0.45 + wavePhase * 1.75 + Math.sin(clock * 6) * wavePhase * 0.25;
      astroArmR.mid.rotation.z = 0.35 + wavePhase * 0.5;
      astroArmL.root.rotation.z = -0.45 - Math.sin(swim) * 0.22;
      astroArmL.mid.rotation.z = -0.35 + Math.cos(swim) * 0.15;
      astroLegL.root.rotation.x = Math.sin(swim) * 0.32;
      astroLegL.mid.rotation.x = 0.35 + Math.cos(swim) * 0.2;
      astroLegR.root.rotation.x = -Math.sin(swim) * 0.32;
      astroLegR.mid.rotation.x = 0.35 - Math.cos(swim) * 0.2;

      // Meteors streak across space (both left->right and right->left)
      const boost = 1 + scrollVelocity * 2.4;
      for (let i = 0; i < meteors.length; i++) {
        const m = meteors[i];
        m.group.position.x -= m.speed * boost;
        m.group.position.y -= m.speed * 0.58 * boost;
        m.rock.rotation.x += 0.03;
        m.rock.rotation.y += 0.02;
        const mBounds = getHalfBoundsAtZ(m.group.position.z);
        if (m.group.position.x < -(mBounds.halfW + 4) || m.group.position.y < -(mBounds.halfH + 4)) {
          resetMeteor(m, -1);
        }
      }

      // Footer Finale Progress (extra scroll past footer)
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const spacerH = finaleSpacer ? finaleSpacer.offsetHeight : window.innerHeight * 1.1;
      const finaleStart = Math.max(0, maxScroll - spacerH * 0.92);
      const finaleT = Math.max(0, Math.min(1, (smoothedScrollY - finaleStart) / Math.max(1, maxScroll - finaleStart)));
      const spreadEase = finaleT * finaleT * (3 - 2 * finaleT);

      if (footerEl) {
        footerEl.style.opacity = String(Math.max(0, 1 - spreadEase * 1.08));
        footerEl.style.pointerEvents = spreadEase > 0.35 ? 'none' : '';
      }
      if (footerCols[0]) {
        footerCols[0].style.transform = 'translate3d(' + (-spreadEase * 240).toFixed(1) + 'px, 0, 0)';
        footerCols[0].style.opacity = String(Math.max(0, 1 - spreadEase * 1.15));
      }
      if (footerCols[1]) {
        footerCols[1].style.transform = 'translate3d(0, ' + (spreadEase * 70).toFixed(1) + 'px, 0)';
        footerCols[1].style.opacity = String(Math.max(0, 1 - spreadEase * 1.15));
      }
      if (footerCols[2]) {
        footerCols[2].style.transform = 'translate3d(' + (spreadEase * 240).toFixed(1) + 'px, 0, 0)';
        footerCols[2].style.opacity = String(Math.max(0, 1 - spreadEase * 1.15));
      }
      if (footerBottom) {
        footerBottom.style.opacity = String(Math.max(0, 1 - spreadEase * 1.2));
      }

      const nextInteractive = spreadEase > 0.42;
      if (nextInteractive !== cubeInteractive) {
        cubeInteractive = nextInteractive;
        if (stageEl) stageEl.classList.toggle('is-cube-interactive', cubeInteractive);
        if (finaleHint) finaleHint.classList.toggle('is-visible', cubeInteractive);
        if (!cubeInteractive) {
          cubeDragging = false;
          targetExtraTwist = 0;
          extraTwist = 0;
          cubeVelX = 0;
          cubeVelY = 0;
          cubeUserRotX = 0;
          cubeUserRotY = 0;
          if (stageEl) stageEl.classList.remove('is-cube-dragging');
        }
      }

      // 2. Rubik's Cube Scroll-Solving + Finale Center Zoom & Interactive Spin
      extraTwist += (targetExtraTwist - extraTwist) * 0.16;
      applyCubeScrollState(smoothedRatio, cubeInteractive ? extraTwist : 0);

      if (!cubeDragging) {
        cubeUserRotX += cubeVelX;
        cubeUserRotY += cubeVelY;
        cubeVelX *= 0.94;
        cubeVelY *= 0.94;
      }

      const baseSideX = getSideOffset();
      const baseCubeY = 0.3 - Math.sin(smoothedRatio * Math.PI) * 0.8;
      cubeGroup.position.x = baseSideX * (1 - spreadEase);
      cubeGroup.position.y = baseCubeY * (1 - spreadEase);
      cubeGroup.position.z = 0.5 + spreadEase * 3.1;
      cubeGroup.scale.setScalar(1 + spreadEase * 0.42);
      for (let sIdx = 0; sIdx < stickerMats.length; sIdx++) {
        stickerMats[sIdx].opacity = 0.78 + spreadEase * 0.22;
      }

      cubeGroup.rotation.x = 0.45 + smoothedRatio * 1.4 + Math.sin(clock * 0.5) * 0.08 + cubeUserRotX * spreadEase;
      cubeGroup.rotation.y = 0.65 + clock * 0.3 + smoothedRatio * Math.PI * 1.5 + cubeUserRotY * spreadEase;

      // 3. Monkey & Vine Clinging (starts above top edge, climbs down into view, exits past bottom edge)
      const monkeyBounds = getHalfBoundsAtZ(charRoot.position.z);
      const enterT = Math.min(1, smoothedRatio / 0.16);
      const enterEase = enterT * enterT * (3 - 2 * enterT);
      const exitT = Math.max(0, Math.min(1, (smoothedRatio - 0.80) / 0.16));
      const exitEase = exitT * exitT * (3 - 2 * exitT);
      const topStartY = monkeyBounds.halfH + 10.8;
      const midViewY = -0.35;
      const bottomExitY = -(monkeyBounds.halfH + 10.8);
      charRoot.position.y = topStartY + (midViewY - topStartY) * enterEase + (bottomExitY - midViewY) * exitEase;
      charRoot.visible = true;
      const now = performance.now();
      const idleMs = now - lastScrollTime;
      const isScrolling = Math.abs(targetScrollY - smoothedScrollY) > 1.5;
      const cycleMs = idleMs >= 5000 ? (idleMs - 5000) % 5200 : -1;
      const pullPhase = smoothedScrollY * 0.04;
      leavesGroup.position.y = -((smoothedScrollY * 0.015) % 2.0);

      torso.scale.set(
        0.88 + Math.sin(clock * 2.2) * 0.025,
        1.22 - Math.sin(clock * 2.2) * 0.02,
        0.85 + Math.sin(clock * 2.2) * 0.025
      );
      tailGroup.rotation.z = Math.sin(clock * 2.1) * 0.14 + Math.cos(clock * 1.3) * 0.07;
      tailGroup.rotation.y = Math.sin(clock * 1.4) * 0.18;

      let targetHeadX = 0;
      let targetHeadY = 0;
      let targetHeadZ = 0;
      let targetArmFRootZ = -1.2;
      let targetArmFRootY = 0.18;
      let targetArmFMidZ = -1.05;

      if (isScrolling) {
        targetArmFRootZ = -1.2 - Math.sin(pullPhase) * 0.42;
        targetArmFRootY = 0.18;
        targetArmFMidZ = -1.05 + Math.cos(pullPhase) * 0.32;

        armBack.root.rotation.z = -1.2 - Math.sin(pullPhase + Math.PI) * 0.42;
        armBack.mid.rotation.z = -1.05 + Math.cos(pullPhase + Math.PI) * 0.32;
        legL.root.rotation.z = -1.15 + Math.sin(pullPhase + Math.PI) * 0.25;
        legL.mid.rotation.z = 1.2 + Math.cos(pullPhase) * 0.2;
        legR.root.rotation.z = -1.15 + Math.sin(pullPhase) * 0.25;
        legR.mid.rotation.z = 1.2 + Math.cos(pullPhase + Math.PI) * 0.2;

        targetHeadX = 0.05;
        targetHeadY = 0;
        targetHeadZ = Math.sin(pullPhase) * 0.05;
        charBody.rotation.set(0, 0, -0.06 + Math.sin(pullPhase * 2) * 0.04);
        charBody.position.y = -0.1 + Math.abs(Math.sin(pullPhase)) * 0.12;
      } else {
        const swayA = Math.sin(clock * 1.1);
        const swayB = Math.cos(clock * 0.75);

        armBack.root.rotation.z = -1.2 + swayB * 0.06;
        armBack.mid.rotation.z = -1.05 - swayA * 0.06;
        legL.root.rotation.z = -1.12 + swayA * 0.06;
        legL.mid.rotation.z = 1.18 + swayB * 0.06;
        legR.root.rotation.z = -1.12 - swayB * 0.06;
        legR.mid.rotation.z = 1.18 - swayA * 0.06;

        charBody.rotation.set(0, Math.sin(clock * 0.6) * 0.08, -0.05 + swayA * 0.04);
        charBody.position.y = -0.1 + Math.sin(clock * 1.5) * 0.05;

        if (cycleMs >= 0 && cycleMs < 700) {
          targetHeadY = -0.95; targetHeadX = 0.06; targetHeadZ = 0.08;
        } else if (cycleMs >= 700 && cycleMs < 1350) {
          targetHeadY = 0.45; targetHeadX = -0.05; targetHeadZ = -0.06;
        } else if (cycleMs >= 1350 && cycleMs < 2000) {
          targetHeadY = -1.25; targetHeadX = 0.05; targetHeadZ = 0.08;
        } else if (cycleMs >= 2000 && cycleMs < 3500) {
          const scratchT = (cycleMs - 2000) / 1000;
          targetArmFRootZ = -2.45 + Math.sin(scratchT * 18) * 0.14;
          targetArmFRootY = -0.55;
          targetArmFMidZ = -1.45 + Math.cos(scratchT * 18) * 0.16;
          targetHeadY = -0.55; targetHeadX = 0.14; targetHeadZ = -0.18 + Math.sin(scratchT * 9) * 0.05;
        } else {
          targetHeadY = Math.sin(clock * 0.7) * 0.25 - 0.2;
          targetHeadX = Math.sin(clock * 0.9) * 0.08;
          targetHeadZ = swayB * 0.06;
        }
      }

      headGroup.rotation.x += (targetHeadX - headGroup.rotation.x) * 0.14;
      headGroup.rotation.y += (targetHeadY - headGroup.rotation.y) * 0.14;
      headGroup.rotation.z += (targetHeadZ - headGroup.rotation.z) * 0.14;

      armFront.root.rotation.z += (targetArmFRootZ - armFront.root.rotation.z) * 0.2;
      armFront.root.rotation.y += (targetArmFRootY - armFront.root.rotation.y) * 0.2;
      armFront.mid.rotation.z += (targetArmFMidZ - armFront.mid.rotation.z) * 0.2;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  // 5. Zero-Lag GSAP + ScrollTrigger Animations & Cursor Effects
  function initMotion() {
    if (prefersReducedMotion || !window.gsap) return;
    const { gsap, ScrollTrigger } = window;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);

      const progressBar = document.getElementById('scroll-progress');
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.1
          }
        });
      }

      gsap.from('.js-hero-reveal', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.07,
        ease: 'power2.out',
        clearProps: 'transform,opacity'
      });

      gsap.utils.toArray('.js-reveal').forEach(function (el) {
        gsap.from(el, {
          y: 18,
          opacity: 0,
          duration: 0.45,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true
          }
        });
      });

      gsap.utils.toArray('.js-stagger-grid').forEach(function (grid) {
        gsap.from(grid.children, {
          y: 14,
          opacity: 0,
          duration: 0.4,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: grid,
            start: 'top 92%',
            once: true
          }
        });
      });

      const eggWrap = document.getElementById('back-top-egg-wrap');
      if (eggWrap) {
        const egg = eggWrap.querySelector('.back-top-egg');
        const eggTop = eggWrap.querySelector('.egg-top');
        const eggBottom = eggWrap.querySelector('.egg-bottom');
        const eggCrack = eggWrap.querySelector('.egg-crack');
        const eggShadow = eggWrap.querySelector('.egg-shadow');
        const backBtn = eggWrap.querySelector('.back-top-btn');
        if (egg && eggTop && eggBottom && eggCrack && backBtn) {
          let eggTl = null;

          const resetEggState = function () {
            if (eggTl) {
              eggTl.kill();
              eggTl = null;
            }
            gsap.set(backBtn, { opacity: 0, scale: 0.3, y: 12, pointerEvents: 'none' });
            gsap.set(egg, { opacity: 1, scale: 0.72, rotation: 0, rotationY: 0, transformPerspective: 420, transformOrigin: '50% 85%' });
            gsap.set([eggTop, eggBottom], { x: 0, y: 0, rotation: 0, rotationX: 0, rotationY: 0, opacity: 1, transformPerspective: 420, transformOrigin: '50% 50%' });
            gsap.set(eggCrack, { opacity: 0 });
            if (eggShadow) gsap.set(eggShadow, { opacity: 1, scaleX: 1, x: 0, transformOrigin: '50% 50%' });
          };

          const playEggHatch = function () {
            resetEggState();
            eggTl = gsap.timeline({
              onComplete: function () {
                gsap.set(backBtn, { clearProps: 'transform,opacity,pointerEvents' });
                eggTl = null;
              }
            });

            eggTl
              .to(egg, { scale: 1, duration: 0.28, ease: 'back.out(1.6)' })
              .to(egg, { rotation: -10, rotationY: -22, duration: 0.16, ease: 'power1.inOut' })
              .to(egg, { rotation: 11, rotationY: 24, duration: 0.16, ease: 'power1.inOut' })
              .to(eggCrack, { opacity: 1, duration: 0.18 }, '<0.05')
              .to(egg, { rotation: -14, rotationY: -28, duration: 0.15, ease: 'power1.inOut' })
              .to(egg, { rotation: 14, rotationY: 28, duration: 0.15, ease: 'power1.inOut' })
              .to(egg, { rotation: 0, rotationY: 0, scale: 1.08, duration: 0.14, ease: 'power2.out' })
              .to(eggCrack, { opacity: 0, duration: 0.14 }, '+=0.08')
              .to(eggTop, { x: -16, y: -32, rotation: -38, rotationX: 48, rotationY: -24, opacity: 0, duration: 0.55, ease: 'power2.out' }, '<')
              .to(eggBottom, { x: 14, y: 24, rotation: 24, rotationX: -36, rotationY: 20, opacity: 0, duration: 0.55, ease: 'power2.out' }, '<')
              .to(eggShadow, { opacity: 0, scaleX: 1.4, duration: 0.35, ease: 'power2.out' }, '<')
              .to(backBtn, { opacity: 1, scale: 1, y: 0, duration: 0.52, ease: 'back.out(2.1)' }, '<0.08');
          };

          resetEggState();
          ScrollTrigger.create({
            trigger: eggWrap,
            start: 'top 97%',
            onEnter: playEggHatch,
            onLeaveBack: resetEggState
          });
        }
      }
    }

    if (!isDesktopPointer) return;

    // Cursor spotlight glow
    const glow = document.getElementById('cursor-glow');
    if (glow) {
      const setX = gsap.quickTo(glow, 'x', { duration: 0.25, ease: 'power2.out' });
      const setY = gsap.quickTo(glow, 'y', { duration: 0.25, ease: 'power2.out' });
      window.addEventListener('pointermove', function (e) {
        setX(e.clientX - 120);
        setY(e.clientY - 120);
      }, { passive: true });
    }

    // Cursor curved magnifying glass lens (magnifies only text within cursor scope)
    const mainEl = document.querySelector('main');
    if (mainEl) {
      const LENS_SIZE = 210;
      const LENS_RADIUS = LENS_SIZE / 2;
      const MAG_SCALE = 1.22;
      const TEXT_SELECTOR = 'h1, h2, h3, h4, p, li, blockquote, span, a, label, .section-eyebrow, .tech-active-label';
      const EXCLUDE_SELECTOR = 'dialog, canvas, .tech-carousel-stage, .btn, button, input, textarea';

      function buildCurvedLensFilter(size) {
        const mapCanvas = document.createElement('canvas');
        mapCanvas.width = size;
        mapCanvas.height = size;
        const ctx = mapCanvas.getContext('2d');
        if (!ctx) return false;

        const img = ctx.createImageData(size, size);
        const data = img.data;
        const half = size / 2;

        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            const dx = x - half;
            const dy = y - half;
            const dist = Math.hypot(dx, dy);
            const r = dist / half;
            const idx = (y * size + x) * 4;

            if (r > 0 && r < 1) {
              const strength = 4 * r * (1 - r);
              data[idx] = Math.round(128 - (dx / dist) * strength * 127);
              data[idx + 1] = Math.round(128 - (dy / dist) * strength * 127);
            } else {
              data[idx] = 128;
              data[idx + 1] = 128;
            }
            data[idx + 2] = 128;
            data[idx + 3] = 255;
          }
        }
        ctx.putImageData(img, 0, 0);

        const svgNS = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(svgNS, 'svg');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.position = 'fixed';
        svg.style.pointerEvents = 'none';

        const filter = document.createElementNS(svgNS, 'filter');
        filter.setAttribute('id', 'cursor-lens-curve');
        filter.setAttribute('x', '0%');
        filter.setAttribute('y', '0%');
        filter.setAttribute('width', '100%');
        filter.setAttribute('height', '100%');
        filter.setAttribute('color-interpolation-filters', 'sRGB');

        const feImg = document.createElementNS(svgNS, 'feImage');
        feImg.setAttribute('href', mapCanvas.toDataURL());
        feImg.setAttribute('result', 'lens-map');

        const feDisp = document.createElementNS(svgNS, 'feDisplacementMap');
        feDisp.setAttribute('in', 'SourceGraphic');
        feDisp.setAttribute('in2', 'lens-map');
        feDisp.setAttribute('scale', '16');
        feDisp.setAttribute('xChannelSelector', 'R');
        feDisp.setAttribute('yChannelSelector', 'G');

        filter.appendChild(feImg);
        filter.appendChild(feDisp);
        svg.appendChild(filter);
        document.body.appendChild(svg);
        return true;
      }

      const lens = document.createElement('div');
      lens.className = 'cursor-magnifier';
      lens.setAttribute('aria-hidden', 'true');
      lens.inert = true;
      if (buildCurvedLensFilter(LENS_SIZE)) {
        lens.style.filter = 'url(#cursor-lens-curve)';
      }

      const inner = document.createElement('div');
      inner.className = 'cursor-magnifier-inner';

      const sanitizeClone = function (node) {
        node.querySelectorAll('canvas, script, dialog, #tsparticles-hero, .back-top-egg').forEach(function (el) {
          el.remove();
        });
        node.removeAttribute('id');
        node.querySelectorAll('[id]').forEach(function (el) {
          el.removeAttribute('id');
        });
        node.querySelectorAll('[style]').forEach(function (el) {
          el.style.opacity = '';
          el.style.transform = '';
        });
      };

      const mainClone = mainEl.cloneNode(true);
      sanitizeClone(mainClone);
      inner.appendChild(mainClone);

      const footerEl = document.querySelector('footer');
      if (footerEl) {
        const footerClone = footerEl.cloneNode(true);
        sanitizeClone(footerClone);
        inner.appendChild(footerClone);
      }
      lens.appendChild(inner);
      document.body.appendChild(lens);

      let lastClientX = -500;
      let lastClientY = -500;
      let isLensActive = false;

      function syncInnerWidth() {
        inner.style.width = mainEl.getBoundingClientRect().width + 'px';
      }

      function updateLensContent() {
        const rect = mainEl.getBoundingClientRect();
        const relX = lastClientX - rect.left;
        const relY = lastClientY - rect.top;
        const tx = LENS_RADIUS - MAG_SCALE * relX;
        const ty = LENS_RADIUS - MAG_SCALE * relY;
        inner.style.transform = 'translate3d(' + tx + 'px, ' + ty + 'px, 0) scale(' + MAG_SCALE + ')';
      }

      syncInnerWidth();
      window.addEventListener('resize', syncInnerWidth, { passive: true });

      window.addEventListener('pointermove', function (e) {
        lastClientX = e.clientX;
        lastClientY = e.clientY;
        lens.style.transform = 'translate3d(' + (lastClientX - LENS_RADIUS) + 'px, ' + (lastClientY - LENS_RADIUS) + 'px, 0)';

        const target = e.target;
        const overText = target instanceof Element &&
          !target.closest(EXCLUDE_SELECTOR) &&
          Boolean(target.closest(TEXT_SELECTOR)) &&
          Boolean(target.closest(TEXT_SELECTOR).textContent.trim());

        if (overText !== isLensActive) {
          isLensActive = overText;
          lens.classList.toggle('is-active', isLensActive);
        }

        if (isLensActive) {
          updateLensContent();
        }
      }, { passive: true });

      window.addEventListener('scroll', function () {
        if (isLensActive) {
          updateLensContent();
        }
      }, { passive: true });

      document.addEventListener('pointerleave', function () {
        isLensActive = false;
        lens.classList.remove('is-active');
      });
    }

    // Magnetic buttons
    document.querySelectorAll('.js-magnetic').forEach(function (btn) {
      btn.addEventListener('pointermove', function (e) {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        gsap.to(btn, { x: dx, y: dy, duration: 0.2, ease: 'power2.out' });
      });
      btn.addEventListener('pointerleave', function () {
        gsap.to(btn, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
      });
    });

    // Spotlight + subtle 3D tilt on cards
    document.querySelectorAll('.js-spotlight').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', x + 'px');
        card.style.setProperty('--my', y + 'px');

        if (card.classList.contains('js-tilt-card')) {
          const rx = ((y / rect.height) - 0.5) * -5;
          const ry = ((x / rect.width) - 0.5) * 5;
          gsap.to(card, {
            rotateX: rx,
            rotateY: ry,
            transformPerspective: 800,
            duration: 0.25,
            ease: 'power2.out'
          });
        }
      });

      card.addEventListener('pointerleave', function () {
        if (card.classList.contains('js-tilt-card')) {
          gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.35, ease: 'power2.out' });
        }
      });
    });
  }

  // 6. Tech Stack 3D Rounded Carousel & Category Filters
  const techLabel = document.getElementById('change-techs');
  const techSection = document.getElementById('techs');
  const carouselStage = document.getElementById('tech-carousel-stage');
  const techGrid = document.getElementById('tech-grid');

  if (carouselStage && techGrid) {
    const ring = document.createElement('div');
    ring.className = 'tech-carousel-ring';
    const orbit = carouselStage.querySelector('.tech-carousel-orbit');
    if (orbit) ring.appendChild(orbit);
    const ringHandle = document.createElement('div');
    ringHandle.className = 'tech-ring-handle';
    ringHandle.setAttribute('aria-hidden', 'true');
    ring.appendChild(ringHandle);
    carouselStage.appendChild(ring);

    const sourceCards = Array.from(techGrid.querySelectorAll('.tech-card'));
    let angle = 0;
    let targetAngle = 0;
    let tiltX = 8;
    let tiltY = 0;
    let tiltZ = -6;
    let targetTiltX = 8;
    let targetTiltY = 0;
    let targetTiltZ = -6;
    let handleAngle = 0;
    let targetHandleAngle = 0;
    let handleReach = 0;
    let targetHandleReach = 0;
    let cursorNX = 0;
    const initRyBase = Math.min(54, Math.max(26, (carouselStage.clientWidth || 720) * 0.062));
    let chaseX = 0;
    let targetChaseX = 0;
    let chaseY = initRyBase;
    let targetChaseY = initRyBase;
    let isHovered = false;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartAngle = 0;
    let dragMoved = false;
    let lastScrollY = window.scrollY;

    const items = sourceCards.map(function (card, idx) {
      const clone = card.cloneNode(true);
      const name = clone.getAttribute('data-tech') || 'Techs';
      const cat = clone.getAttribute('data-cat') || '';
      const url = clone.getAttribute('data-url') || '';
      const initAngle = idx * ((Math.PI * 2) / sourceCards.length);
      const item = {
        el: clone,
        name: name,
        cat: cat,
        url: url,
        vis: 1,
        targetVis: 1,
        slotAngle: initAngle,
        targetSlotAngle: initAngle
      };
      clone.addEventListener('mouseenter', function () {
        if (techLabel && item.targetVis > 0.5) techLabel.textContent = name;
      });
      clone.addEventListener('focus', function () {
        if (techLabel && item.targetVis > 0.5) techLabel.textContent = name;
      });
      clone.addEventListener('click', function () {
        if (dragMoved || item.targetVis < 0.5 || !item.url) return;
        window.open(item.url, '_blank', 'noopener,noreferrer');
      });
      clone.addEventListener('keydown', function (e) {
        if ((e.key === 'Enter' || e.key === ' ') && item.targetVis > 0.5 && item.url) {
          e.preventDefault();
          window.open(item.url, '_blank', 'noopener,noreferrer');
        }
      });
      ring.appendChild(clone);
      return item;
    });

    function applyFilter(filter) {
      const matching = items.filter(function (it) {
        return filter === 'all' || it.cat === filter;
      });
      const step = matching.length ? (Math.PI * 2) / matching.length : 0;
      let matchIdx = 0;
      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const matches = filter === 'all' || it.cat === filter;
        if (matches) {
          const nextAngle = matchIdx * step;
          if (it.vis < 0.05) it.slotAngle = nextAngle;
          it.targetSlotAngle = nextAngle;
          it.targetVis = 1;
          it.el.tabIndex = 0;
          it.el.style.pointerEvents = 'auto';
          matchIdx++;
        } else {
          it.targetVis = 0;
          it.el.tabIndex = -1;
          it.el.style.pointerEvents = 'none';
        }
      }
    }

    function layoutCarousel() {
      const stageW = carouselStage.clientWidth || 720;
      const rx = Math.min(440, Math.max(125, stageW * 0.42));
      const ry = chaseY;
      let frontItem = null;
      let bestCos = -2;

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        const theta = angle + it.slotAngle;
        const sin = Math.sin(theta);
        const cos = Math.cos(theta);
        const depth = (cos + 1) * 0.5;
        const x = sin * rx + cos * chaseX;
        const y = cos * ry;
        const scale = (0.62 + 0.48 * depth) * it.vis;
        const opacity = (0.24 + 0.76 * depth) * it.vis;
        const tilt = -sin * 22;

        it.el.style.transform =
          'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0) scale(' + scale.toFixed(3) + ') rotateY(' + tilt.toFixed(1) + 'deg)';
        it.el.style.opacity = opacity.toFixed(3);
        it.el.style.zIndex = String(Math.round(depth * 100));

        if (it.targetVis > 0.5 && cos > bestCos) {
          bestCos = cos;
          frontItem = it;
        }
      }

      for (let i = 0; i < items.length; i++) {
        const isFront = items[i] === frontItem;
        items[i].el.classList.toggle('is-front', isFront);
      }
      if (frontItem && techLabel && !isHovered) {
        techLabel.textContent = frontItem.name;
      }
    }

    const pullTarget = techSection || carouselStage;
    pullTarget.addEventListener('mouseenter', function () {
      isHovered = true;
    });
    pullTarget.addEventListener('mouseleave', function () {
      isHovered = false;
      targetTiltX = 8;
      targetTiltY = 0;
      targetTiltZ = -6;
      targetChaseX = 0;
      targetChaseY = Math.min(54, Math.max(26, (carouselStage.clientWidth || 720) * 0.062));
      targetHandleReach = 0;
      cursorNX = 0;
    });
    pullTarget.addEventListener('pointermove', function (e) {
      if (prefersReducedMotion) return;
      const rect = pullTarget.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2));
      cursorNX = nx;
      // Front side aggressively chases the cursor while the back side tilts opposite
      targetChaseX = nx * 95;
      targetChaseY = ny * 150;
      targetTiltX = 6 + ny * 28;
      targetTiltY = -nx * 30;
      targetTiltZ = nx * 16;
      // Dragging point on the ring reaches strongly toward the cursor
      targetHandleAngle = Math.atan2(nx, ny);
      targetHandleReach = Math.min(1.35, Math.hypot(nx, ny) * 1.25);
    });

    // Drive endless loop rotation while scrolling through the Skill Set section
    window.addEventListener('scroll', function () {
      const currentY = window.scrollY;
      const dy = currentY - lastScrollY;
      lastScrollY = currentY;
      if (prefersReducedMotion || !techSection) return;
      const rect = techSection.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        targetAngle -= dy * 0.005;
      }
    }, { passive: true });

    carouselStage.addEventListener('pointerdown', function (e) {
      isDragging = true;
      dragMoved = false;
      dragStartX = e.clientX;
      dragStartAngle = targetAngle;
      carouselStage.setPointerCapture(e.pointerId);
    });
    carouselStage.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      const dx = e.clientX - dragStartX;
      if (Math.abs(dx) > 5) dragMoved = true;
      targetAngle = dragStartAngle + dx * 0.008;
    });
    function endDrag() { isDragging = false; }
    carouselStage.addEventListener('pointerup', endDrag);
    carouselStage.addEventListener('pointercancel', endDrag);

    function tickCarousel() {
      if (!prefersReducedMotion && !isDragging) {
        if (isHovered) {
          targetAngle -= 0.011 + cursorNX * 0.022;
        } else {
          targetAngle -= 0.011;
          targetHandleAngle = angle;
        }
      }
      angle += (targetAngle - angle) * 0.14;
      // Dynamic axial precession as the planet ring rotates
      const spinTiltZ = isHovered ? 0 : Math.sin(angle * 0.5) * 5;
      const spinTiltX = isHovered ? 0 : Math.cos(angle * 0.5) * 4;
      tiltX += (targetTiltX + spinTiltX - tiltX) * 0.24;
      tiltY += (targetTiltY - tiltY) * 0.24;
      tiltZ += (targetTiltZ + spinTiltZ - tiltZ) * 0.24;
      chaseX += (targetChaseX - chaseX) * 0.24;
      chaseY += (targetChaseY - chaseY) * 0.24;
      ring.style.transform =
        'rotateX(' + tiltX.toFixed(2) + 'deg) rotateY(' + tiltY.toFixed(2) + 'deg) rotateZ(' + tiltZ.toFixed(2) + 'deg)';

      // Position the dragging-point handle on the planet ring reaching toward cursor
      const handleDiff = Math.atan2(Math.sin(targetHandleAngle - handleAngle), Math.cos(targetHandleAngle - handleAngle));
      handleAngle += handleDiff * 0.24;
      handleReach += (targetHandleReach - handleReach) * 0.22;
      const stageW = carouselStage.clientWidth || 720;
      const rx = Math.min(440, Math.max(125, stageW * 0.42)) * (1 + handleReach * 0.24);
      const ry = Math.min(54, Math.max(26, stageW * 0.062)) * (1 + handleReach * 0.45);
      const hx = Math.sin(handleAngle) * rx;
      const hy = Math.cos(handleAngle) * ry;
      const hScale = 0.85 + handleReach * 0.65;
      ringHandle.style.transform = 'translate3d(' + hx.toFixed(2) + 'px, ' + hy.toFixed(2) + 'px, 32px) scale(' + hScale.toFixed(2) + ')';
      ringHandle.style.opacity = isHovered || isDragging ? '1' : '0.45';

      for (let i = 0; i < items.length; i++) {
        const it = items[i];
        it.vis += (it.targetVis - it.vis) * 0.16;
        const diff = Math.atan2(Math.sin(it.targetSlotAngle - it.slotAngle), Math.cos(it.targetSlotAngle - it.slotAngle));
        it.slotAngle += diff * 0.12;
      }

      layoutCarousel();
      requestAnimationFrame(tickCarousel);
    }

    applyFilter('all');
    layoutCarousel();
    window.addEventListener('resize', layoutCarousel);
    requestAnimationFrame(tickCarousel);

    document.querySelectorAll('.filter-pill').forEach(function (pill) {
      pill.addEventListener('click', function () {
        const filter = pill.getAttribute('data-filter') || 'all';
        document.querySelectorAll('.filter-pill').forEach(function (p) {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-selected', String(active));
        });
        applyFilter(filter);
      });
    });
  }

  // 7. Mobile Navigation Drawer & Anchor Scrolling
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileNav) return;
    mobileNav.classList.toggle('is-open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
    mobileToggle.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}" aria-hidden="true"></i>`;
    renderIcons();
  }

  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener('click', function () {
      setMobileMenu(!mobileNav.classList.contains('is-open'));
    });
  }

  function scrollToSection(targetEl) {
    if (!targetEl) return;
    const top = targetEl.getBoundingClientRect().top + window.scrollY - 64;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? 'auto' : 'smooth'
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;
      e.preventDefault();
      setMobileMenu(false);
      scrollToSection(targetEl);
    });
  });

  // 8. Active Nav Link on Scroll
  const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = Array.from(document.querySelectorAll('.nav-link'))
    .map(function (link) {
      const id = link.getAttribute('href');
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          const activeId = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === activeId);
          });
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach(function (sec) { observer.observe(sec); });
  }

  // 9. Native Media Dialog (Two-Stage Zoom-First Gallery + Vimeo Video)
  const dialog = document.getElementById('media-dialog');
  const dialogTitle = document.getElementById('dialog-title');
  const dialogContent = document.getElementById('dialog-content');
  const dialogClose = document.getElementById('dialog-close');
  const dialogBar = dialog ? dialog.querySelector('.dialog-bar') : null;
  let activeThumbImg = null;
  let activeGalleryTl = null;

  function resetDialogState() {
    if (activeGalleryTl) {
      activeGalleryTl.kill();
      activeGalleryTl = null;
    }
    if (dialog) dialog.classList.remove('is-zooming-in', 'is-zooming-out');
    if (window.gsap) {
      window.gsap.killTweensOf([dialog, dialogBar, dialogTitle, dialogClose].filter(Boolean));
      window.gsap.set([dialog, dialogBar, dialogTitle, dialogClose].filter(Boolean), { clearProps: 'opacity,transform,backgroundColor' });
    }
  }

  function finishCloseDialog() {
    resetDialogState();
    if (dialog) dialog.classList.remove('is-fullscreen-image');
    activeThumbImg = null;
    if (dialog && dialog.open) dialog.close();
    if (dialogContent) dialogContent.innerHTML = '';
  }

  function closeDialog() {
    if (!dialog || !dialog.open || dialog.classList.contains('is-zooming-out')) return;
    const modalImg = dialogContent ? dialogContent.querySelector('img') : null;
    if (modalImg && activeThumbImg && window.gsap && !prefersReducedMotion) {
      resetDialogState();
      const fromRect = modalImg.getBoundingClientRect();
      const toRect = activeThumbImg.getBoundingClientRect();
      if (!fromRect.width || !fromRect.height || !toRect.width || !toRect.height) {
        finishCloseDialog();
        return;
      }
      const dx = (toRect.left + toRect.width / 2) - (fromRect.left + fromRect.width / 2);
      const dy = (toRect.top + toRect.height / 2) - (fromRect.top + fromRect.height / 2);
      const sx = toRect.width / fromRect.width;
      const sy = toRect.height / fromRect.height;

      dialog.classList.add('is-zooming-out');
      activeGalleryTl = window.gsap.timeline({ onComplete: finishCloseDialog });

      activeGalleryTl.to(dialog, {
        backgroundColor: 'rgba(6, 10, 20, 0)',
        duration: 0.36,
        ease: 'power2.out'
      }, 0);

      if (dialogBar) {
        activeGalleryTl.to(dialogBar, { opacity: 0, duration: 0.18, ease: 'power2.in' }, 0);
      }

      // Smoothly zoom image back to card thumbnail
      activeGalleryTl.to(modalImg, {
        x: dx,
        y: dy,
        scaleX: sx,
        scaleY: sy,
        duration: 0.42,
        ease: 'power3.out'
      }, 0);
      activeGalleryTl.to(modalImg, {
        opacity: 0,
        duration: 0.08,
        ease: 'power1.in'
      }, 0.34);
      return;
    }
    finishCloseDialog();
  }

  if (dialog && dialogClose) {
    dialogClose.addEventListener('click', closeDialog);
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target === dialogContent) closeDialog();
    });
    dialog.addEventListener('cancel', function (e) {
      if (activeThumbImg && window.gsap && !prefersReducedMotion) {
        e.preventDefault();
        closeDialog();
      } else {
        finishCloseDialog();
      }
    });
  }

  document.querySelectorAll('.js-open-gallery').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (!dialog || !dialogTitle || !dialogContent) return;

      resetDialogState();
      if (dialog.open) dialog.close();

      const src = btn.getAttribute('data-image');
      const title = btn.getAttribute('data-title') || 'Project Preview';
      const card = btn.closest('.project-card');
      activeThumbImg = card ? card.querySelector('.project-thumb img') : null;
      const fromRect = activeThumbImg ? activeThumbImg.getBoundingClientRect() : null;

      dialogTitle.textContent = title;
      dialogContent.innerHTML = '';
      const img = document.createElement('img');
      img.src = src;
      img.alt = title;
      dialogContent.appendChild(img);

      dialog.classList.add('is-fullscreen-image');

      if (!fromRect || !window.gsap || prefersReducedMotion) {
        dialog.showModal();
        return;
      }

      dialog.classList.add('is-zooming-in');
      dialog.showModal();

      const runZoomIn = function () {
        if (!dialog.open) return;
        const liveFromRect = activeThumbImg ? activeThumbImg.getBoundingClientRect() : fromRect;
        const toRect = img.getBoundingClientRect();
        if (!toRect.width || !toRect.height || !liveFromRect.width || !liveFromRect.height) {
          dialog.classList.remove('is-zooming-in');
          return;
        }
        const dx = (liveFromRect.left + liveFromRect.width / 2) - (toRect.left + toRect.width / 2);
        const dy = (liveFromRect.top + liveFromRect.height / 2) - (toRect.top + toRect.height / 2);
        const sx = liveFromRect.width / toRect.width;
        const sy = liveFromRect.height / toRect.height;

        activeGalleryTl = window.gsap.timeline({
          onComplete: function () {
            dialog.classList.remove('is-zooming-in');
            activeGalleryTl = null;
          }
        });

        activeGalleryTl.fromTo(
          img,
          { x: dx, y: dy, scaleX: sx, scaleY: sy },
          { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.38, ease: 'power3.out', clearProps: 'transform' },
          0
        );
        if (dialogClose) {
          activeGalleryTl.fromTo(
            dialogClose,
            { scale: 0.7, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.24, ease: 'back.out(1.7)', clearProps: 'transform,opacity' },
            0.12
          );
        }
      };

      if (img.complete && img.naturalWidth) requestAnimationFrame(runZoomIn);
      else img.addEventListener('load', function () { requestAnimationFrame(runZoomIn); }, { once: true });
    });
  });

  const videoBtn = document.getElementById('open-journey-video');
  if (videoBtn && dialog && dialogTitle && dialogContent) {
    videoBtn.addEventListener('click', function () {
      resetDialogState();
      dialog.classList.remove('is-fullscreen-image');
      dialogTitle.textContent = 'AI Holo-Narrator — About Jexter';

      const proseLines = Array.from(document.querySelectorAll('#about-prose p'))
        .map(function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); })
        .filter(Boolean);
      const scriptLines = proseLines.length ? proseLines : [
        'Hi! I am Jexter E. Tomas, a full-stack web and mobile software engineer from Santiago City.'
      ];

      dialogContent.innerHTML =
        '<div class="holo-player" id="holo-player">' +
          '<div class="holo-stage">' +
            '<canvas class="holo-canvas" id="holo-canvas"></canvas>' +
            '<div class="holo-hud-top">' +
              '<span class="holo-live-pill"><span class="holo-live-dot" aria-hidden="true"></span><span id="holo-status-text">AI NARRATOR · LIVE</span></span>' +
              '<span id="holo-line-counter">1 / ' + scriptLines.length + '</span>' +
            '</div>' +
            '<div class="holo-subtitle-box" id="holo-subtitle"></div>' +
          '</div>' +
          '<div class="holo-controls">' +
            '<button type="button" class="btn btn-primary" id="holo-toggle-btn">Pause</button>' +
            '<button type="button" class="btn btn-secondary" id="holo-restart-btn">Restart</button>' +
            '<button type="button" class="btn btn-secondary" id="holo-mute-btn">Mute</button>' +
            '<div class="holo-progress-track" aria-hidden="true"><div class="holo-progress-fill" id="holo-progress-fill"></div></div>' +
          '</div>' +
        '</div>';

      const player = document.getElementById('holo-player');
      const canvas = document.getElementById('holo-canvas');
      const subtitleEl = document.getElementById('holo-subtitle');
      const counterEl = document.getElementById('holo-line-counter');
      const statusEl = document.getElementById('holo-status-text');
      const progressEl = document.getElementById('holo-progress-fill');
      const toggleBtn = document.getElementById('holo-toggle-btn');
      const restartBtn = document.getElementById('holo-restart-btn');
      const muteBtn = document.getElementById('holo-mute-btn');

      const audioClips = scriptLines.map(function (_, idx) {
        return 'assets/audio/about-' + (idx + 1) + '.mp3';
      });

      let lineIdx = 0;
      let isPlaying = true;
      let isMuted = false;
      let isSpeaking = false;
      let currentAudio = null;
      let fallbackTimer = null;
      let rafId = 0;
      let disposed = false;
      let threeRenderer = null;
      const speechSupported = 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function';

      function updateUI() {
        subtitleEl.textContent = scriptLines[lineIdx] || '';
        counterEl.textContent = (lineIdx + 1) + ' / ' + scriptLines.length;
        progressEl.style.width = (((lineIdx + 1) / scriptLines.length) * 100).toFixed(1) + '%';
        toggleBtn.textContent = isPlaying ? 'Pause' : 'Play';
        muteBtn.textContent = isMuted ? 'Unmute' : 'Mute';
        statusEl.textContent = isPlaying ? (isMuted ? 'AI NARRATOR · MUTED' : 'AI NARRATOR · SPEAKING') : 'AI NARRATOR · PAUSED';
        player.classList.toggle('is-speaking', isPlaying && isSpeaking && !isMuted);
      }

      function stopActiveAudio() {
        if (fallbackTimer) {
          clearTimeout(fallbackTimer);
          fallbackTimer = null;
        }
        if (currentAudio) {
          currentAudio.onended = null;
          currentAudio.onerror = null;
          currentAudio.pause();
          currentAudio.currentTime = 0;
          currentAudio = null;
        }
        if (speechSupported) {
          window.speechSynthesis.cancel();
        }
        isSpeaking = false;
      }

      function advanceLine() {
        if (disposed || !isPlaying) return;
        if (lineIdx < scriptLines.length - 1) {
          lineIdx++;
          speakCurrentLine();
        } else {
          isPlaying = false;
          isSpeaking = false;
          updateUI();
        }
      }

      function speakWithBrowserFallback(text) {
        if (speechSupported && !isMuted) {
          const utter = new window.SpeechSynthesisUtterance(text);
          const voices = window.speechSynthesis.getVoices();
          const preferredVoice = voices.find(function (v) {
            return /en/i.test(v.lang) && /natural|neural|online|google/i.test(v.name);
          }) || voices.find(function (v) { return /en/i.test(v.lang); });
          if (preferredVoice) utter.voice = preferredVoice;
          utter.rate = 0.98;
          utter.pitch = 1.0;

          let handled = false;
          utter.onend = function () {
            if (handled || disposed) return;
            handled = true;
            advanceLine();
          };
          utter.onerror = function () {
            if (handled || disposed) return;
            handled = true;
            const ms = Math.max(2600, Math.min(7500, text.length * 52));
            fallbackTimer = setTimeout(advanceLine, ms);
          };
          window.speechSynthesis.speak(utter);
        } else {
          const ms = Math.max(2800, Math.min(8000, text.length * 55));
          fallbackTimer = setTimeout(advanceLine, ms);
        }
      }

      function speakCurrentLine() {
        stopActiveAudio();
        if (disposed || !isPlaying) {
          updateUI();
          return;
        }
        const text = scriptLines[lineIdx];
        const clipUrl = audioClips[lineIdx];
        isSpeaking = true;
        updateUI();

        if (clipUrl) {
          const audio = new Audio(clipUrl);
          audio.muted = isMuted;
          currentAudio = audio;
          audio.onended = function () {
            if (disposed || currentAudio !== audio) return;
            advanceLine();
          };
          audio.onerror = function () {
            if (disposed || currentAudio !== audio) return;
            currentAudio = null;
            speakWithBrowserFallback(text);
          };
          const playPromise = audio.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(function () {
              if (disposed || currentAudio !== audio) return;
              currentAudio = null;
              speakWithBrowserFallback(text);
            });
          }
        } else {
          speakWithBrowserFallback(text);
        }
      }

      const THREE_LIB = window.THREE;
      let drawFrame = function () {};
      let holoLookX = 0;
      let holoLookY = 0;
      const holoStage = player.querySelector('.holo-stage');
      if (holoStage) {
        holoStage.addEventListener('pointermove', function (e) {
          const rect = holoStage.getBoundingClientRect();
          holoLookX = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
          holoLookY = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
        }, { passive: true });
        holoStage.addEventListener('pointerleave', function () {
          holoLookX = 0;
          holoLookY = 0;
        });
      }

      if (THREE_LIB) {
        const scene = new THREE_LIB.Scene();
        const camera = new THREE_LIB.PerspectiveCamera(38, 16 / 9, 0.1, 100);
        camera.position.set(0, 0.35, 4.4);

        threeRenderer = new THREE_LIB.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
        threeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

        // Space Lighting
        scene.add(new THREE_LIB.AmbientLight(0x93c5fd, 0.75));
        const keyLight = new THREE_LIB.DirectionalLight(0xffffff, 1.35);
        keyLight.position.set(2.5, 3.2, 4);
        scene.add(keyLight);
        const cyanRim = new THREE_LIB.PointLight(0x06b6d4, 2.2, 12);
        cyanRim.position.set(-2.6, 1.2, 2.2);
        scene.add(cyanRim);
        const blueRim = new THREE_LIB.PointLight(0x3b82f6, 2.0, 12);
        blueRim.position.set(2.8, -0.6, 1.8);
        scene.add(blueRim);

        // 3D Starfield
        const starCount = 160;
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
          starPos[i * 3] = (Math.random() - 0.5) * 14;
          starPos[i * 3 + 1] = (Math.random() - 0.5) * 8;
          starPos[i * 3 + 2] = -2 - Math.random() * 8;
        }
        const starGeo = new THREE_LIB.BufferGeometry();
        starGeo.setAttribute('position', new THREE_LIB.BufferAttribute(starPos, 3));
        const starField = new THREE_LIB.Points(
          starGeo,
          new THREE_LIB.PointsMaterial({ color: 0xbae6fd, size: 0.055, transparent: true, opacity: 0.85 })
        );
        scene.add(starField);

        // 3D Space Explorer Character
        const character = new THREE_LIB.Group();
        character.position.y = -0.15;
        scene.add(character);

        const armorMat = new THREE_LIB.MeshStandardMaterial({
          color: 0x1e293b,
          metalness: 0.65,
          roughness: 0.28
        });
        const trimMat = new THREE_LIB.MeshStandardMaterial({
          color: 0xe2e8f0,
          metalness: 0.45,
          roughness: 0.3
        });
        const glowMat = new THREE_LIB.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0ea5e9,
          emissiveIntensity: 1.5,
          roughness: 0.2
        });
        const visorMat = new THREE_LIB.MeshStandardMaterial({
          color: 0x050b18,
          metalness: 0.9,
          roughness: 0.08,
          emissive: 0x082f49,
          emissiveIntensity: 0.55
        });

        // Torso & Chest Core
        const torso = new THREE_LIB.Mesh(new THREE_LIB.CylinderGeometry(0.46, 0.36, 0.92, 24), armorMat);
        torso.position.y = -0.46;
        character.add(torso);

        const collar = new THREE_LIB.Mesh(new THREE_LIB.TorusGeometry(0.36, 0.055, 14, 32), trimMat);
        collar.rotation.x = Math.PI / 2;
        collar.position.y = 0.02;
        character.add(collar);

        const chestCore = new THREE_LIB.Mesh(new THREE_LIB.CylinderGeometry(0.13, 0.13, 0.06, 20), glowMat);
        chestCore.rotation.x = Math.PI / 2;
        chestCore.position.set(0, -0.34, 0.42);
        character.add(chestCore);

        // Jetpack & Shoulders
        const jetpack = new THREE_LIB.Mesh(new THREE_LIB.BoxGeometry(0.62, 0.68, 0.28), armorMat);
        jetpack.position.set(0, -0.44, -0.36);
        character.add(jetpack);

        [-1, 1].forEach(function (side) {
          const pauldron = new THREE_LIB.Mesh(new THREE_LIB.SphereGeometry(0.22, 18, 18), trimMat);
          pauldron.position.set(side * 0.54, -0.14, 0);
          pauldron.scale.set(1, 0.82, 0.9);
          character.add(pauldron);

          const arm = new THREE_LIB.Mesh(new THREE_LIB.CylinderGeometry(0.11, 0.095, 0.58, 16), armorMat);
          arm.position.set(side * 0.58, -0.48, 0.06);
          arm.rotation.z = side * 0.14;
          character.add(arm);
        });

        // Head Group (Helmet + Visor + Expressive Eyes + Voice Bars)
        const headGroup = new THREE_LIB.Group();
        headGroup.position.y = 0.54;
        character.add(headGroup);

        const helmet = new THREE_LIB.Mesh(new THREE_LIB.SphereGeometry(0.54, 32, 32), trimMat);
        helmet.scale.set(1, 0.96, 1.02);
        headGroup.add(helmet);

        const visor = new THREE_LIB.Mesh(new THREE_LIB.SphereGeometry(0.46, 32, 24, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.22, Math.PI * 0.56), visorMat);
        visor.rotation.y = Math.PI / 2;
        visor.position.z = 0.12;
        headGroup.add(visor);

        // Antenna
        const antennaStem = new THREE_LIB.Mesh(new THREE_LIB.CylinderGeometry(0.018, 0.024, 0.28, 10), armorMat);
        antennaStem.position.set(0.46, 0.34, -0.05);
        antennaStem.rotation.z = -0.35;
        headGroup.add(antennaStem);
        const antennaTip = new THREE_LIB.Mesh(new THREE_LIB.SphereGeometry(0.045, 12, 12), glowMat);
        antennaTip.position.set(0.51, 0.48, -0.05);
        headGroup.add(antennaTip);

        // Expressive Eyes inside Visor
        const eyeGeo = new THREE_LIB.SphereGeometry(0.058, 16, 16);
        const leftEye = new THREE_LIB.Mesh(eyeGeo, glowMat);
        leftEye.position.set(-0.15, 0.06, 0.54);
        leftEye.scale.set(1.15, 1, 0.5);
        headGroup.add(leftEye);

        const rightEye = new THREE_LIB.Mesh(eyeGeo, glowMat);
        rightEye.position.set(0.15, 0.06, 0.54);
        rightEye.scale.set(1.15, 1, 0.5);
        headGroup.add(rightEye);

        // Animated Voice Equalizer Mouth inside Visor
        const mouthBars = [];
        for (let m = 0; m < 5; m++) {
          const bar = new THREE_LIB.Mesh(new THREE_LIB.BoxGeometry(0.032, 0.05, 0.025), glowMat);
          bar.position.set((m - 2) * 0.055, -0.1, 0.54);
          headGroup.add(bar);
          mouthBars.push(bar);
        }

        // Orbiting Holographic Rings
        const orbitRing1 = new THREE_LIB.Mesh(
          new THREE_LIB.TorusGeometry(1.18, 0.015, 12, 72),
          new THREE_LIB.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.48 })
        );
        orbitRing1.rotation.x = Math.PI * 0.42;
        orbitRing1.rotation.y = 0.25;
        character.add(orbitRing1);

        const orbitRing2 = new THREE_LIB.Mesh(
          new THREE_LIB.TorusGeometry(1.38, 0.01, 10, 72),
          new THREE_LIB.MeshBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.32 })
        );
        orbitRing2.rotation.x = Math.PI * 0.56;
        orbitRing2.rotation.y = -0.35;
        character.add(orbitRing2);

        drawFrame = function (now) {
          if (disposed) return;
          const w = canvas.clientWidth || 640;
          const h = canvas.clientHeight || 360;
          if (canvas.width !== Math.round(w * Math.min(window.devicePixelRatio || 1, 2))) {
            threeRenderer.setSize(w, h, false);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
          }

          const t = now * 0.001;
          const speakingActive = isPlaying && isSpeaking && !isMuted;
          const voiceEnergy = speakingActive ? (0.45 + 0.55 * Math.abs(Math.sin(t * 11.5) * Math.cos(t * 6.2))) : 0.08;

          // Zero-gravity float + mouse look
          character.position.y = -0.14 + Math.sin(t * 1.6) * 0.06;
          character.rotation.y += (holoLookX * 0.36 + Math.sin(t * 0.7) * 0.08 - character.rotation.y) * 0.08;
          character.rotation.x += (holoLookY * 0.14 - character.rotation.x) * 0.08;

          // Expressive head nod while speaking
          headGroup.rotation.x = speakingActive ? Math.sin(t * 5.2) * 0.08 : Math.sin(t * 1.2) * 0.03;
          headGroup.rotation.z = speakingActive ? Math.cos(t * 3.4) * 0.06 : 0;

          // Periodic eye blink
          const blinkCycle = t % 4.2;
          const eyeScaleY = (blinkCycle > 4.02) ? 0.12 : 1;
          leftEye.scale.y = eyeScaleY;
          rightEye.scale.y = eyeScaleY;

          // Voice equalizer mouth animation
          for (let m = 0; m < mouthBars.length; m++) {
            const centerBoost = 1 - Math.abs(m - 2) * 0.22;
            const barScale = speakingActive
              ? (0.45 + 2.4 * centerBoost * Math.abs(Math.sin(t * 14 + m * 0.9)) * voiceEnergy)
              : 0.35;
            mouthBars[m].scale.y = barScale;
          }

          glowMat.emissiveIntensity = 1.1 + voiceEnergy * 1.1;
          orbitRing1.rotation.z = t * 0.45;
          orbitRing2.rotation.z = -t * 0.32;
          starField.rotation.y = t * 0.03;

          threeRenderer.render(scene, camera);
          rafId = requestAnimationFrame(drawFrame);
        }
      } else {
        drawFrame = function () {
          if (disposed) return;
          rafId = requestAnimationFrame(drawFrame);
        };
      }

      toggleBtn.addEventListener('click', function () {
        isPlaying = !isPlaying;
        if (isPlaying) {
          if (currentAudio && currentAudio.paused) {
            isSpeaking = true;
            updateUI();
            currentAudio.play();
          } else {
            speakCurrentLine();
          }
        } else {
          if (currentAudio) {
            currentAudio.pause();
            isSpeaking = false;
            updateUI();
          } else {
            stopActiveAudio();
            updateUI();
          }
        }
      });

      restartBtn.addEventListener('click', function () {
        lineIdx = 0;
        isPlaying = true;
        speakCurrentLine();
      });

      muteBtn.addEventListener('click', function () {
        isMuted = !isMuted;
        if (currentAudio) {
          currentAudio.muted = isMuted;
          updateUI();
        } else if (isPlaying) {
          speakCurrentLine();
        } else {
          updateUI();
        }
      });

      activeHoloCleanup = function () {
        disposed = true;
        if (rafId) cancelAnimationFrame(rafId);
        stopActiveAudio();
        if (threeRenderer) {
          threeRenderer.dispose();
          threeRenderer = null;
        }
      };

      dialog.showModal();
      rafId = requestAnimationFrame(drawFrame);
      speakCurrentLine();
    });
  }

  // 10. Quick Command Palette (Ctrl+K / Cmd+K)
  const cmdDialog = document.getElementById('cmd-dialog');
  const cmdOpen = document.getElementById('cmd-open');
  const mobileCmdOpen = document.getElementById('mobile-cmd-open');
  const cmdClose = document.getElementById('cmd-close');
  const cmdInput = document.getElementById('cmd-input');
  const cmdEmpty = document.getElementById('cmd-empty');
  const cmdItems = Array.from(document.querySelectorAll('.cmd-item'));
  let cmdActiveIdx = 0;

  function syncCmdSelection(visibleItems) {
    cmdItems.forEach(function (item) { item.classList.remove('is-selected'); });
    if (!visibleItems.length) return;
    cmdActiveIdx = ((cmdActiveIdx % visibleItems.length) + visibleItems.length) % visibleItems.length;
    const selected = visibleItems[cmdActiveIdx];
    selected.classList.add('is-selected');
    selected.scrollIntoView({ block: 'nearest' });
  }

  function openCmd() {
    if (!cmdDialog) return;
    setMobileMenu(false);
    if (cmdInput) cmdInput.value = '';
    cmdItems.forEach(function (item) { item.parentElement.style.display = ''; });
    if (cmdEmpty) cmdEmpty.hidden = true;
    cmdActiveIdx = 0;
    syncCmdSelection(cmdItems);
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  if (cmdOpen) cmdOpen.addEventListener('click', openCmd);
  if (mobileCmdOpen) mobileCmdOpen.addEventListener('click', openCmd);
  if (cmdClose && cmdDialog) cmdClose.addEventListener('click', function () { cmdDialog.close(); });
  if (cmdDialog) {
    cmdDialog.addEventListener('click', function (e) {
      if (e.target === cmdDialog) cmdDialog.close();
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) cmdDialog.close();
      else openCmd();
    } else if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) {
      setMobileMenu(false);
    }
  });

  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      const q = cmdInput.value.trim().toLowerCase();
      const visible = [];
      cmdItems.forEach(function (item) {
        const match = item.textContent.toLowerCase().includes(q);
        item.parentElement.style.display = match ? '' : 'none';
        if (match) visible.push(item);
      });
      if (cmdEmpty) cmdEmpty.hidden = visible.length > 0;
      cmdActiveIdx = 0;
      syncCmdSelection(visible);
    });

    cmdInput.addEventListener('keydown', function (e) {
      const visible = cmdItems.filter(function (item) {
        return item.parentElement.style.display !== 'none';
      });
      if (!visible.length) return;
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        cmdActiveIdx++;
        syncCmdSelection(visible);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        cmdActiveIdx--;
        syncCmdSelection(visible);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        visible[cmdActiveIdx].click();
      }
    });
  }

  function copyEmail() {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(EMAIL_ADDRESS).then(function () {
        showToast('Copied ' + EMAIL_ADDRESS);
      }).catch(function () {
        showToast('Email: ' + EMAIL_ADDRESS);
      });
    } else {
      showToast('Email: ' + EMAIL_ADDRESS);
    }
  }

  cmdItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const action = item.getAttribute('data-cmd') || '';
      if (cmdDialog) cmdDialog.close();

      if (action.startsWith('scroll:')) {
        scrollToSection(document.querySelector(action.replace('scroll:', '')));
      } else if (action === 'copy-email') {
        copyEmail();
      } else if (action === 'resume') {
        const link = document.querySelector('a[download="Jexter-Tomas-Resume-ATS-1.pdf"]');
        if (link) link.click();
        showToast('Downloading Resume...');
      }
    });
  });

  // 11. Contact Form & Copy Email
  const contactForm = document.getElementById('contact-form');
  const subjectInput = document.getElementById('email-subject');
  const messageInput = document.getElementById('email-message');
  const formFeedback = document.getElementById('form-feedback');
  const copyEmailBtn = document.getElementById('copy-email');

  if (copyEmailBtn) copyEmailBtn.addEventListener('click', copyEmail);

  if (contactForm && subjectInput && messageInput && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      if (!subject || !message) {
        formFeedback.textContent = 'Please enter both a subject and project details.';
        formFeedback.className = 'form-feedback is-error';
        (!subject ? subjectInput : messageInput).focus();
        return;
      }

      const gmailUrl =
        'https://mail.google.com/mail/u/0/?view=cm&fs=1&tf=1&to=' + EMAIL_ADDRESS +
        '&su=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(message);

      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      formFeedback.textContent = 'Opening Gmail compose in a new tab...';
      formFeedback.className = 'form-feedback is-success';
      showToast('Opening Gmail compose...');
    });
  }

  // 12. Floating & Draggable Zero-Gravity Profile Card
  function initFloatingProfileCard() {
    const card = document.querySelector('.hero-profile-card');
    if (!card) return;

    let offsetX = 0;
    let offsetY = 0;
    let vx = 0;
    let vy = 0;
    let isDragging = false;
    let isResizing = false;
    let isDetached = false;
    let baseLeft = 0;
    let baseTop = 0;
    let cardW = 0;
    let cardH = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let resizeStartX = 0;
    let resizeStartW = 0;
    let baseOffsetX = 0;
    let baseOffsetY = 0;
    let lastPointerX = 0;
    let lastPointerY = 0;
    let lastPointerTime = 0;
    let lastDriftX = 0;
    let lastDriftY = 0;
    let floatStarted = false;
    const startTime = performance.now();

    const resizeHandle = document.createElement('div');
    resizeHandle.className = 'hero-resize-handle';
    resizeHandle.setAttribute('aria-hidden', 'true');
    resizeHandle.title = 'Drag corner to resize';
    card.appendChild(resizeHandle);

    function clampPosition() {
      if (!isDetached) return;
      const pad = 12;
      const docW = Math.max(window.innerWidth, document.documentElement.scrollWidth);
      const docH = Math.max(window.innerHeight, document.documentElement.scrollHeight);
      const minX = pad - baseLeft;
      const maxX = docW - cardW - pad - baseLeft;
      const minY = pad - baseTop;
      const maxY = docH - cardH - pad - baseTop;
      if (offsetX < minX) { offsetX = minX; vx = Math.abs(vx) * 0.4; }
      if (offsetX > maxX) { offsetX = maxX; vx = -Math.abs(vx) * 0.4; }
      if (offsetY < minY) { offsetY = minY; vy = Math.abs(vy) * 0.4; }
      if (offsetY > maxY) { offsetY = maxY; vy = -Math.abs(vy) * 0.4; }
    }

    function detachCard() {
      if (isDetached) return;
      const rect = card.getBoundingClientRect();
      cardW = rect.width;
      cardH = rect.height;
      baseLeft = rect.left + window.scrollX - lastDriftX;
      baseTop = rect.top + window.scrollY - lastDriftY;

      const placeholder = document.createElement('div');
      placeholder.setAttribute('aria-hidden', 'true');
      placeholder.style.width = cardW + 'px';
      placeholder.style.height = cardH + 'px';
      placeholder.style.justifySelf = getComputedStyle(card).justifySelf;
      placeholder.style.visibility = 'hidden';
      placeholder.style.pointerEvents = 'none';
      card.parentNode.insertBefore(placeholder, card);

      card.classList.add('is-free');
      card.style.left = baseLeft + 'px';
      card.style.top = baseTop + 'px';
      card.style.width = cardW + 'px';
      document.body.appendChild(card);
      isDetached = true;
    }

    resizeHandle.addEventListener('pointerdown', function (e) {
      e.stopPropagation();
      detachCard();
      isResizing = true;
      floatStarted = true;
      card.classList.add('is-resizing');
      resizeHandle.setPointerCapture(e.pointerId);
      resizeStartX = e.clientX;
      resizeStartW = card.getBoundingClientRect().width;
    });

    resizeHandle.addEventListener('pointermove', function (e) {
      if (!isResizing) return;
      const nextW = Math.max(170, Math.min(440, resizeStartW + (e.clientX - resizeStartX)));
      card.style.width = nextW + 'px';
      cardW = nextW;
      cardH = card.offsetHeight;
      clampPosition();
    });

    function stopResize(e) {
      if (!isResizing) return;
      isResizing = false;
      card.classList.remove('is-resizing');
      if (e && e.pointerId !== undefined && resizeHandle.hasPointerCapture(e.pointerId)) {
        resizeHandle.releasePointerCapture(e.pointerId);
      }
    }

    resizeHandle.addEventListener('pointerup', stopResize);
    resizeHandle.addEventListener('pointercancel', stopResize);

    card.addEventListener('dragstart', function (e) {
      e.preventDefault();
    });

    card.addEventListener('pointerdown', function (e) {
      if (e.target instanceof Element && e.target.closest('a, button, .hero-resize-handle')) return;
      detachCard();

      isDragging = true;
      floatStarted = true;
      card.classList.add('is-dragging');
      card.setPointerCapture(e.pointerId);
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      baseOffsetX = offsetX;
      baseOffsetY = offsetY;
      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      lastPointerTime = performance.now();
      vx = 0;
      vy = 0;
    });

    card.addEventListener('pointermove', function (e) {
      if (!isDragging) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastPointerTime);
      const stepX = e.clientX - lastPointerX;
      const stepY = e.clientY - lastPointerY;

      offsetX = baseOffsetX + (e.clientX - dragStartX);
      offsetY = baseOffsetY + (e.clientY - dragStartY);
      vx = (stepX / dt) * 16;
      vy = (stepY / dt) * 16;
      clampPosition();

      lastPointerX = e.clientX;
      lastPointerY = e.clientY;
      lastPointerTime = now;
    });

    function stopDrag(e) {
      if (!isDragging) return;
      isDragging = false;
      card.classList.remove('is-dragging');
      if (e && e.pointerId !== undefined && card.hasPointerCapture(e.pointerId)) {
        card.releasePointerCapture(e.pointerId);
      }
    }

    card.addEventListener('pointerup', stopDrag);
    card.addEventListener('pointercancel', stopDrag);
    window.addEventListener('resize', clampPosition, { passive: true });

    function tickFloat(now) {
      if (!floatStarted && now - startTime > 650) {
        floatStarted = true;
      }

      if (floatStarted) {
        let driftX = 0;
        let driftY = 0;
        let rotZ = 0;
        let rotX = 0;
        let rotY = 0;

        if (!prefersReducedMotion) {
          const t = (now - startTime) * 0.001;
          driftX = Math.sin(t * 0.72) * 10 + Math.cos(t * 0.41) * 5;
          driftY = Math.cos(t * 0.91) * 12 + Math.sin(t * 0.48) * 4;
          rotZ = Math.sin(t * 0.65) * 2.4;
          rotX = Math.cos(t * 0.8) * 3.2;
          rotY = Math.sin(t * 0.55) * 3.5;
        }
        lastDriftX = driftX;
        lastDriftY = driftY;

        if (!isDragging && (Math.abs(vx) > 0.02 || Math.abs(vy) > 0.02)) {
          // Pure space inertia with gentle friction—stays wherever it drifts
          vx *= 0.94;
          vy *= 0.94;
          offsetX += vx;
          offsetY += vy;
          clampPosition();
          if (Math.abs(vx) < 0.02) vx = 0;
          if (Math.abs(vy) < 0.02) vy = 0;
        }

        const dragBankZ = Math.max(-10, Math.min(10, vx * 0.35));
        const x = offsetX + driftX;
        const y = offsetY + driftY;
        card.style.transform =
          'perspective(900px) translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0) ' +
          'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) rotateZ(' + (rotZ + dragBankZ).toFixed(2) + 'deg)';
      }

      requestAnimationFrame(tickFloat);
    }

    requestAnimationFrame(tickFloat);
  }

  // Initialize
  renderIcons();
  initParticles();
  initThreeScrollBg('dark');
  initMotion();
  initFloatingProfileCard();
})();
