import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, X, Eye, Compass } from 'lucide-react';

const TUNNEL_PROJECTS = [
  {
    id: 'lumen-product-identity',
    index: '01',
    title: 'Lumen Atelier Identity',
    category: 'AI Product Photography & Brand Identity',
    z: -12,
    side: 'left',
    image: '/showcase/lumen/slide-1-hero.jpg',
    metric: 'Product Photo & Brand Kit',
    summary:
      'Studio-lit AI product photography and cohesive luxury brand identity built from a single product reference.',
  },
  {
    id: 'verdant-ugc-ads',
    index: '02',
    title: 'Verdant Roasters Hooks',
    category: 'AI UGC-Style Video Ads',
    z: -18,
    side: 'right',
    image: '/showcase/verdant/slide-1-hero.jpg',
    metric: 'AI Presenter Ad Pack',
    summary:
      'Scroll-stopping AI presenter-led video ads with clear opening hooks, product callouts, and ad-ready captions.',
  },
  {
    id: 'kineta-ai-content',
    index: '03',
    title: 'Kineta Visual Engine',
    category: 'AI Content Creation',
    z: -24,
    side: 'left',
    image: '/showcase/kineta/slide-1-hero.jpg',
    metric: 'Brand-Matched AI Visuals',
    summary:
      'Distinctive AI-generated editorial scenes and campaign visuals tailored to Kineta Studio’s minimalist palette.',
  },
  {
    id: 'solis-product-staging',
    index: '04',
    title: 'Solis Trail Gear Studio',
    category: 'AI Product Photography & Brand Identity',
    z: -30,
    side: 'right',
    image: '/showcase/solis/slide-2-product.jpg',
    metric: 'Studio Product Staging',
    summary:
      'High-contrast outdoor product staging and packaging identity systems engineered for ecommerce launches.',
  },
  {
    id: 'lumen-ugc-reel',
    index: '05',
    title: 'Lumen AW23 UGC Reel',
    category: 'AI UGC-Style Video Ads',
    z: -36,
    side: 'left',
    image: '/showcase/lumen/slide-2-collection.jpg',
    metric: '9:16 Vertical Ad Creatives',
    summary:
      'Vertical AI UGC-style video creatives structured for Meta and TikTok paid social testing.',
  },
  {
    id: 'verdant-ai-campaign',
    index: '06',
    title: 'Verdant Ritual Series',
    category: 'AI Content Creation',
    z: -42,
    side: 'right',
    image: '/showcase/verdant/slide-3-product.jpg',
    metric: 'Monthly Visual Pack',
    summary:
      'Art-directed AI imagery and carousel assets crafted for consistent multi-platform social storytelling.',
  },
  {
    id: 'kineta-brand-kit',
    index: '07',
    title: 'Kineta Architectural Kit',
    category: 'AI Product Photography & Brand Identity',
    z: -48,
    side: 'left',
    image: '/showcase/kineta/slide-3-atelier.jpg',
    metric: 'Brand Identity System',
    summary:
      'Refined typography, art-directed product stills, and cohesive brand guidelines for modern design studios.',
  },
  {
    id: 'solis-ugc-launch',
    index: '08',
    title: 'Solis Field Ad Sprint',
    category: 'AI UGC-Style Video Ads',
    z: -54,
    side: 'right',
    image: '/showcase/solis/slide-1-hero.jpg',
    metric: 'Hook & Script Sprints',
    summary:
      'AI presenter video ads pairing rugged product storytelling with crisp, readable on-screen captions.',
  },
  {
    id: 'lumen-ai-editorial',
    index: '09',
    title: 'Lumen Editorial Drops',
    category: 'AI Content Creation',
    z: -60,
    side: 'left',
    image: '/showcase/lumen/slide-3-search-journal.jpg',
    metric: 'Campaign Art Direction',
    summary:
      'Human-retouched generative AI lookbook scenes maintaining strict garment and color fidelity.',
  },
  {
    id: 'verdant-product-photo',
    index: '10',
    title: 'Verdant Roast & Pack',
    category: 'AI Product Photography & Brand Identity',
    z: -66,
    side: 'right',
    image: '/showcase/verdant/slide-2-subscription.jpg',
    metric: 'Ecommerce Packshots',
    summary:
      'Clean, studio-grade AI product photography and subscription packaging visuals ready for storefronts.',
  },
  {
    id: 'kineta-ugc-spotlight',
    index: '11',
    title: 'Kineta Studio Spotlight',
    category: 'AI UGC-Style Video Ads',
    z: -72,
    side: 'left',
    image: '/showcase/kineta/slide-2-projects.jpg',
    metric: 'Ad-Ready Exports',
    summary:
      'Structured presenter-led video ads highlighting key product benefits and clear calls to action.',
  },
  {
    id: 'solis-ai-expeditions',
    index: '12',
    title: 'Solis Expedition Visuals',
    category: 'AI Content Creation',
    z: -78,
    side: 'right',
    image: '/showcase/solis/slide-3-expeditions.jpg',
    metric: 'Visual Content Engine',
    summary:
      'Bespoke AI-assisted campaign imagery and social feed visuals built for high-growth outdoor brands.',
  },
];

/**
 * Generates a realistic architectural concrete / stone tile texture for floor & walls.
 */
function createArchitecturalTexture({
  baseColor,
  grainAlpha,
  seamColor,
  tilesX,
  tilesY,
  repeatX,
  repeatY,
}) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, size, size);

  // Subtle mineral / concrete grain
  for (let i = 0; i < 6500; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const lum = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${lum},${lum},${lum},${Math.random() * grainAlpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Architectural panel seams
  ctx.strokeStyle = seamColor;
  ctx.lineWidth = 2;
  const stepX = size / tilesX;
  const stepY = size / tilesY;
  for (let x = 0; x <= size; x += stepX) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, size);
    ctx.stroke();
  }
  for (let y = 0; y <= size; y += stepY) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(size, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Creates a crisp high-DPI CanvasTexture plaque for below each 3D wall frame.
 */
function createPlaqueTexture(project) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 170;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(14, 14, 19, 0.94)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#9E6F24');
  grad.addColorStop(0.5, '#F5D791');
  grad.addColorStop(1, '#9E6F24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, 4);

  ctx.font = '600 19px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#DDA74F';
  ctx.textAlign = 'left';
  ctx.fillText(
    `${project.index}  //  ${project.category.toUpperCase()}`,
    28,
    46,
    canvas.width - 56
  );

  ctx.font = '800 34px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#FDFBF7';
  ctx.fillText(project.title, 28, 94, canvas.width - 56);

  ctx.font = '600 20px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#F5D791';
  ctx.fillText(project.metric, 28, 136, canvas.width - 56);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates an ultra-soft, feathered radial glow sprite texture (no hard edges).
 */
function createGlowTexture(inner = 'rgba(255, 248, 232, 0.92)', mid = 'rgba(221, 167, 79, 0.38)') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(256, 256, 0, 256, 256, 256);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.18, 'rgba(255, 241, 210, 0.72)');
  grad.addColorStop(0.42, mid);
  grad.addColorStop(0.72, 'rgba(198, 147, 65, 0.1)');
  grad.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

export default function TunnelShowcase3D() {
  const trackRef = useRef(null);
  const canvasHostRef = useRef(null);
  const bloomOverlayRef = useRef(null);
  const progressBarRef = useRef(null);
  const hudDepthRef = useRef(null);

  const [hoveredProject, setHoveredProject] = useState(null);
  const [focusedProject, setFocusedProject] = useState(null);
  const [selectedProject, setSelectedProject] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hoveredIdRef = useRef(null);
  const focusedIdRef = useRef(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const host = canvasHostRef.current;
    const track = trackRef.current;
    if (!host || !track) return;

    // =========================================================================
    // THREE.JS SCENE, CAMERA & RENDERER
    // =========================================================================
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0e);
    scene.fog = new THREE.FogExp2(0x0a0a0e, 0.0155);

    const aspect = host.clientWidth / Math.max(1, host.clientHeight);
    const camera = new THREE.PerspectiveCamera(
      aspect < 0.8 ? 72 : 56,
      aspect,
      0.1,
      145
    );
    camera.position.set(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    host.appendChild(renderer.domElement);

    // =========================================================================
    // REALISTIC ARCHITECTURAL LIGHTING
    // =========================================================================
    const hemiLight = new THREE.HemisphereLight(0xfff1d2, 0x16161d, 0.85);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xfff1d2, 0.65);
    dirLight.position.set(0, 8, 12);
    scene.add(dirLight);

    // Warm overhead gallery bay lights spaced down the corridor (4 lights for fast Mac Retina shading)
    for (let z = -14; z >= -86; z -= 24) {
      const bayLight = new THREE.PointLight(0xf5d791, 7.5, 28, 1.3);
      bayLight.position.set(0, 3.1, z);
      scene.add(bayLight);
    }

    const portalLight = new THREE.PointLight(0xfff1d2, 10, 48, 1.3);
    portalLight.position.set(0, 0, -94);
    scene.add(portalLight);

    // =========================================================================
    // PHYSICAL GALLERY CORRIDOR (CONCRETE FLOOR, SLATE WALLS, COLUMNS, COFFERS)
    // =========================================================================
    const tunnelWidth = 12.4;
    const tunnelHeight = 7.4;
    const tunnelLength = 122;

    const floorTex = createArchitecturalTexture({
      baseColor: '#16161c',
      grainAlpha: 0.06,
      seamColor: 'rgba(198, 147, 65, 0.14)',
      tilesX: 4,
      tilesY: 4,
      repeatX: 3,
      repeatY: 28,
    });
    const wallTex = createArchitecturalTexture({
      baseColor: '#1a1a22',
      grainAlpha: 0.07,
      seamColor: 'rgba(255, 255, 255, 0.06)',
      tilesX: 2,
      tilesY: 2,
      repeatX: 24,
      repeatY: 2,
    });
    const ceilingTex = createArchitecturalTexture({
      baseColor: '#121218',
      grainAlpha: 0.05,
      seamColor: 'rgba(255, 255, 255, 0.05)',
      tilesX: 2,
      tilesY: 2,
      repeatX: 2,
      repeatY: 24,
    });

    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      roughness: 0.28,
      metalness: 0.42,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      map: wallTex,
      roughness: 0.72,
      metalness: 0.18,
    });
    const ceilingMat = new THREE.MeshStandardMaterial({
      map: ceilingTex,
      roughness: 0.82,
      metalness: 0.12,
    });
    const columnMat = new THREE.MeshStandardMaterial({
      color: 0x20202a,
      roughness: 0.55,
      metalness: 0.35,
    });
    const bronzeTrimMat = new THREE.MeshStandardMaterial({
      color: 0x8a5d20,
      roughness: 0.32,
      metalness: 0.78,
    });
    const coveLightMat = new THREE.MeshBasicMaterial({
      color: 0xf5d791,
    });

    const floorGeo = new THREE.PlaneGeometry(tunnelWidth, tunnelLength);
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -tunnelHeight / 2, -tunnelLength / 2 + 8);
    scene.add(floor);

    const ceiling = new THREE.Mesh(floorGeo, ceilingMat);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.set(0, tunnelHeight / 2, -tunnelLength / 2 + 8);
    scene.add(ceiling);

    const sideGeo = new THREE.PlaneGeometry(tunnelLength, tunnelHeight);
    const leftWall = new THREE.Mesh(sideGeo, wallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-tunnelWidth / 2, 0, -tunnelLength / 2 + 8);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(sideGeo, wallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(tunnelWidth / 2, 0, -tunnelLength / 2 + 8);
    scene.add(rightWall);

    // Solid Floor Baseboards (Skirting) & Ceiling Cove Trim
    const skirtingGeo = new THREE.BoxGeometry(0.18, 0.28, tunnelLength);
    const coveGeo = new THREE.BoxGeometry(0.24, 0.18, tunnelLength);
    const ledStripGeo = new THREE.BoxGeometry(0.06, 0.04, tunnelLength);

    [-tunnelWidth / 2 + 0.09, tunnelWidth / 2 - 0.09].forEach((x) => {
      const skirt = new THREE.Mesh(skirtingGeo, bronzeTrimMat);
      skirt.position.set(x, -tunnelHeight / 2 + 0.14, -tunnelLength / 2 + 8);
      scene.add(skirt);

      const cove = new THREE.Mesh(coveGeo, columnMat);
      cove.position.set(x, tunnelHeight / 2 - 0.09, -tunnelLength / 2 + 8);
      scene.add(cove);
    });

    // Recessed warm LED cove strips along ceiling edges
    [-tunnelWidth / 2 + 0.32, tunnelWidth / 2 - 0.32].forEach((x) => {
      const led = new THREE.Mesh(ledStripGeo, coveLightMat);
      led.position.set(x, tunnelHeight / 2 - 0.03, -tunnelLength / 2 + 8);
      scene.add(led);
    });

    // Real Architectural Columns & Overhead Ceiling Beams every 12 units
    const colGeo = new THREE.BoxGeometry(0.55, tunnelHeight, 0.65);
    const beamGeo = new THREE.BoxGeometry(tunnelWidth - 0.5, 0.38, 0.6);
    const beamLedGeo = new THREE.BoxGeometry(tunnelWidth - 2.4, 0.05, 0.12);

    for (let z = -8; z >= -92; z -= 12) {
      const lCol = new THREE.Mesh(colGeo, columnMat);
      lCol.position.set(-tunnelWidth / 2 + 0.27, 0, z);
      scene.add(lCol);

      const rCol = new THREE.Mesh(colGeo, columnMat);
      rCol.position.set(tunnelWidth / 2 - 0.27, 0, z);
      scene.add(rCol);

      const beam = new THREE.Mesh(beamGeo, columnMat);
      beam.position.set(0, tunnelHeight / 2 - 0.19, z);
      scene.add(beam);

      const beamLed = new THREE.Mesh(beamLedGeo, coveLightMat);
      beamLed.position.set(0, tunnelHeight / 2 - 0.39, z);
      scene.add(beamLed);
    }

    // =========================================================================
    // LEFT & RIGHT WALL GALLERY FRAMES (ANCHORED TO ARCHITECTURAL MOUNTS)
    // =========================================================================
    const textureLoader = new THREE.TextureLoader();
    const interactiveMeshes = [];
    const frameEntries = [];
    const glowTex = createGlowTexture('#FFF1D2', '#DDA74F');
    const disposableTextures = [floorTex, wallTex, ceilingTex, glowTex];
    const disposableGeos = [
      floorGeo,
      sideGeo,
      skirtingGeo,
      coveGeo,
      ledStripGeo,
      colGeo,
      beamGeo,
      beamLedGeo,
    ];
    const disposableMats = [
      floorMat,
      wallMat,
      ceilingMat,
      columnMat,
      bronzeTrimMat,
      coveLightMat,
    ];

    const frameW = 3.6;
    const frameH = 2.02;
    const frameGeo = new THREE.PlaneGeometry(frameW, frameH);
    const backingGeo = new THREE.BoxGeometry(frameW + 0.22, frameH + 0.22, 0.14);
    const rimGeo = new THREE.PlaneGeometry(frameW + 0.14, frameH + 0.14);
    const plaqueGeo = new THREE.PlaneGeometry(frameW, 0.9);
    const strutGeo = new THREE.BoxGeometry(0.12, 0.12, 1.35);
    disposableGeos.push(frameGeo, backingGeo, rimGeo, plaqueGeo, strutGeo);

    TUNNEL_PROJECTS.forEach((proj) => {
      const group = new THREE.Group();
      const isLeft = proj.side === 'left';
      // Positioned cleanly inside the ±5.65 column line & ±6.2 walls so frames never clip into walls
      group.position.set(isLeft ? -3.7 : 3.7, 0.18, proj.z);
      group.rotation.y = isLeft ? 0.3 : -0.3;

      // Solid physical brushed-bronze frame housing
      const backingMesh = new THREE.Mesh(backingGeo, bronzeTrimMat);
      backingMesh.position.z = -0.09;
      group.add(backingMesh);

      // Wall anchor strut connecting frame housing behind the backing to the wall
      const strut = new THREE.Mesh(strutGeo, columnMat);
      strut.position.set(isLeft ? -0.85 : 0.85, 0, -0.72);
      group.add(strut);

      // Glowing Rim Highlight
      const rimMat = new THREE.MeshBasicMaterial({
        color: 0xc69341,
        transparent: true,
        opacity: 0.45,
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.position.z = -0.01;
      group.add(rimMesh);

      // Project Image Plane
      const imgTex = textureLoader.load(proj.image);
      imgTex.colorSpace = THREE.SRGBColorSpace;
      const imgMat = new THREE.MeshBasicMaterial({
        map: imgTex,
      });
      const imgMesh = new THREE.Mesh(frameGeo, imgMat);
      imgMesh.position.z = 0.01;
      imgMesh.userData = { project: proj };
      group.add(imgMesh);

      // Typography Plaque Below Frame
      const plaqueTex = createPlaqueTexture(proj);
      const plaqueMat = new THREE.MeshBasicMaterial({
        map: plaqueTex,
        transparent: true,
        opacity: 0.98,
      });
      const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
      plaqueMesh.position.set(0, -frameH / 2 - 0.65, 0.02);
      group.add(plaqueMesh);

      scene.add(group);
      interactiveMeshes.push(imgMesh);
      frameEntries.push({ group, rimMat, project: proj });
      disposableTextures.push(imgTex, plaqueTex);
      disposableMats.push(rimMat, imgMat, plaqueMat);
    });

    // =========================================================================
    // END-OF-TUNNEL SOFT BLURRED VOLUMETRIC LIGHT (NO HARD SHAPES)
    // =========================================================================
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0, -98);

    const outerGlowTex = createGlowTexture(
      'rgba(255, 241, 210, 0.55)',
      'rgba(198, 147, 65, 0.22)'
    );
    const portalOuterMat = new THREE.SpriteMaterial({
      map: outerGlowTex,
      color: 0xf5d791,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const portalOuterSprite = new THREE.Sprite(portalOuterMat);
    portalOuterSprite.scale.set(28, 22, 1);
    portalGroup.add(portalOuterSprite);

    const portalSpriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xfff8eb,
      transparent: true,
      opacity: 0.88,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const portalSprite = new THREE.Sprite(portalSpriteMat);
    portalSprite.position.z = -1.5;
    portalSprite.scale.set(16, 14, 1);
    portalGroup.add(portalSprite);

    scene.add(portalGroup);
    disposableTextures.push(outerGlowTex);
    disposableMats.push(portalOuterMat, portalSpriteMat);

    // =========================================================================
    // INPUT & SCROLL STATE (60FPS LERP + DIRECT DIRECTION SYNC + RAYCAST)
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    let targetYaw = 0;
    let targetPitch = 0;
    let targetStrafeX = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let currentStrafeX = 0;
    let currentZ = 0;
    let isVisible = true;
    let touchStartX = 0;
    let touchStartY = 0;

    const handlePointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.set(nx, ny);

      // Wide 48deg look rotation + subtle lateral strafe so left/right works are fully visible
      targetYaw = -nx * THREE.MathUtils.degToRad(48);
      targetPitch = ny * THREE.MathUtils.degToRad(12);
      targetStrafeX = nx * 1.15;
    };

    const handleTouchStart = (e) => {
      if (e.touches.length > 0) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };

    const handleTouchMove = (e) => {
      if (e.touches.length > 0) {
        const dx = (e.touches[0].clientX - touchStartX) / window.innerWidth;
        const dy = (e.touches[0].clientY - touchStartY) / window.innerHeight;
        targetYaw = THREE.MathUtils.clamp(
          -dx * THREE.MathUtils.degToRad(62),
          -THREE.MathUtils.degToRad(48),
          THREE.MathUtils.degToRad(48)
        );
        targetPitch = THREE.MathUtils.clamp(
          dy * THREE.MathUtils.degToRad(16),
          -THREE.MathUtils.degToRad(12),
          THREE.MathUtils.degToRad(12)
        );
        targetStrafeX = THREE.MathUtils.clamp(dx * 1.4, -1.15, 1.15);
      }
    };

    const handleClick = () => {
      if (hoveredIdRef.current) {
        const found = TUNNEL_PROJECTS.find(
          (p) => p.id === hoveredIdRef.current
        );
        if (found) setSelectedProject(found);
      }
    };

    host.addEventListener('pointermove', handlePointerMove);
    host.addEventListener('touchstart', handleTouchStart, { passive: true });
    host.addEventListener('touchmove', handleTouchMove, { passive: true });
    host.addEventListener('click', handleClick);

    const handleResize = () => {
      if (!host) return;
      const nextAspect = host.clientWidth / Math.max(1, host.clientHeight);
      camera.fov = nextAspect < 0.8 ? 72 : 56;
      camera.aspect = nextAspect;
      camera.updateProjectionMatrix();
      renderer.setSize(host.clientWidth, host.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.02 }
    );
    observer.observe(track);

    // =========================================================================
    // 60FPS RENDER LOOP
    // =========================================================================
    let autoYaw = 0;
    let autoStrafeX = 0;
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const rawProgress = THREE.MathUtils.clamp(-rect.top / scrollable, 0, 1);

      const targetZ =
        rawProgress < 0.82
          ? -(rawProgress / 0.82) * 86
          : -(86 + ((rawProgress - 0.82) / 0.18) * 16);

      const zLerp = 0.35;
      currentZ += (targetZ - currentZ) * zLerp;
      camera.position.z = currentZ;

      // Determine which product frame is currently in focus as user scrolls
      let activeScrollProject = null;
      let bestFocusScore = 0;
      for (let i = 0; i < frameEntries.length; i++) {
        const proj = frameEntries[i].project;
        const aheadDist = currentZ - proj.z;
        if (aheadDist >= 2.0 && aheadDist <= 10.5) {
          const score = 1 - Math.abs(aheadDist - 6.0) / 4.5;
          if (score > bestFocusScore) {
            bestFocusScore = score;
            activeScrollProject = proj;
          }
        }
      }

      const nextFocusedId = activeScrollProject ? activeScrollProject.id : null;
      if (nextFocusedId !== focusedIdRef.current) {
        focusedIdRef.current = nextFocusedId;
        setFocusedProject(activeScrollProject);
      }

      // Smoothly steer camera toward the currently scrolled-to product one by one
      // (Independent of hover state so hovering near a frame edge never causes oscillation)
      const desiredAutoYaw = activeScrollProject
        ? (activeScrollProject.side === 'left' ? 0.2 : -0.2) * bestFocusScore
        : 0;
      const desiredAutoStrafeX = activeScrollProject
        ? (activeScrollProject.side === 'left' ? -0.4 : 0.4) * bestFocusScore
        : 0;

      autoYaw += (desiredAutoYaw - autoYaw) * 0.08;
      autoStrafeX += (desiredAutoStrafeX - autoStrafeX) * 0.08;

      // Blend automatic scroll-focus with manual mouse/touch look
      currentYaw += (targetYaw + autoYaw - currentYaw) * 0.22;
      currentPitch += (targetPitch - currentPitch) * 0.34;
      currentStrafeX += (targetStrafeX + autoStrafeX - currentStrafeX) * 0.22;
      camera.position.x = currentStrafeX;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = currentYaw;
      camera.rotation.x = currentPitch;
      camera.rotation.z = -currentYaw * 0.05;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactiveMeshes, false);
      const hitProject =
        hits.length > 0 && hits[0].distance < 34
          ? hits[0].object.userData.project
          : null;

      const nextHoveredId = hitProject ? hitProject.id : null;
      if (nextHoveredId !== hoveredIdRef.current) {
        hoveredIdRef.current = nextHoveredId;
        setHoveredProject(hitProject);
      }

      frameEntries.forEach(({ rimMat, project }) => {
        const isHit =
          project.id === hoveredIdRef.current ||
          (!hoveredIdRef.current && project.id === focusedIdRef.current);
        const targetOpacity = isHit ? 0.95 : 0.42;
        rimMat.opacity += (targetOpacity - rimMat.opacity) * 0.18;
        rimMat.color.setHex(isHit ? 0xfff1d2 : 0xc69341);
      });

      if (bloomOverlayRef.current) {
        let bloomOpacity = 0;
        if (rawProgress >= 0.84 && rawProgress <= 0.95) {
          bloomOpacity = (rawProgress - 0.84) / 0.11;
        } else if (rawProgress > 0.95) {
          bloomOpacity = 1 - (rawProgress - 0.95) / 0.05;
        }
        bloomOverlayRef.current.style.opacity = String(
          THREE.MathUtils.clamp(bloomOpacity, 0, 1)
        );
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${rawProgress})`;
      }
      if (hudDepthRef.current) {
        hudDepthRef.current.textContent = `${Math.round(rawProgress * 100)}%`;
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener('resize', handleResize);
      host.removeEventListener('pointermove', handlePointerMove);
      host.removeEventListener('touchstart', handleTouchStart);
      host.removeEventListener('touchmove', handleTouchMove);
      host.removeEventListener('click', handleClick);

      disposableGeos.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="py-24 bg-[#070709] border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold-500/10 border border-gold-500/25 text-gold-400 text-xs font-mono uppercase tracking-widest font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              AI Showcase Gallery
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
              Recent AI Websites, Ads &amp; <span className="gradient-text">Digital Flagships.</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TUNNEL_PROJECTS.map((proj) => (
              <div
                key={proj.id}
                onClick={() => setSelectedProject(proj)}
                className="dark-card rounded-2xl overflow-hidden cursor-pointer group"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 space-y-2">
                  <div className="flex items-center justify-between text-[11px] font-mono text-gold-400 uppercase tracking-wider">
                    <span>
                      {proj.index} // {proj.category}
                    </span>
                    <span>{proj.metric}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-white">
                    {proj.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const activeHudProject = hoveredProject || focusedProject;

  return (
    <section
      id="showcase-tunnel"
      ref={trackRef}
      aria-label="3D Showcase Tunnel"
      className="relative w-full h-[340vh] sm:h-[460vh] bg-[#070709]"
    >
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden bg-[#070709]">
        <div
          ref={canvasHostRef}
          data-cursor-text={hoveredProject ? 'VIEW PROJECT' : undefined}
          className={`w-full h-full ${
            hoveredProject ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
          }`}
        />

        {/* Minimal Editorial HUD Overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111116]/85 backdrop-blur-md border border-gold-500/30 text-gold-300 text-[11px] font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>3D Architectural Gallery</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111116]/85 backdrop-blur-md border border-white/10 text-gray-300 text-[11px] font-mono">
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Move mouse to look • Scroll to walk</span>
            <span ref={hudDepthRef} className="text-gold-300 font-bold ml-1">
              0%
            </span>
          </div>
        </div>

        {/* Active Focus / Hover Inspection Pill */}
        {activeHudProject && (
          <button
            type="button"
            onClick={() => setSelectedProject(activeHudProject)}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#111116]/90 backdrop-blur-xl border border-gold-400/50 text-white shadow-glow-gold hover:border-gold-300 transition-all max-w-[92vw]"
          >
            <Eye className="w-4 h-4 text-gold-400 shrink-0" />
            <span className="text-[11px] font-mono text-gold-400 shrink-0">
              {activeHudProject.index}
            </span>
            <span className="text-xs font-bold tracking-wide truncate">
              {activeHudProject.title}
            </span>
            <span className="text-[11px] font-mono text-gold-300 hidden sm:inline shrink-0">
              • {activeHudProject.category}
            </span>
          </button>
        )}

        {/* Bottom Flight Progress Hairline */}
        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-[2px] bg-white/10 z-20">
          <div
            ref={progressBarRef}
            className="h-full origin-left bg-gradient-to-r from-[#9E6F24] via-[#F5D791] to-[#FFF1D2]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        {/* End-of-Tunnel Luminous Champagne Portal Bloom (80% -> 100%) */}
        <div
          ref={bloomOverlayRef}
          className="pointer-events-none absolute inset-0 z-30"
          style={{
            opacity: 0,
            background:
              'radial-gradient(circle at 50% 50%, #FFFFFF 0%, #FFF1D2 40%, #F5D791 75%, #FDFBF7 100%)',
          }}
        />
      </div>

      {/* CLEAN PROJECT PREVIEW MODAL ON FRAME CLICK */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-3xl bg-[#111116] border border-gold-500/40 shadow-2xl overflow-hidden"
          >
            <button
              onClick={() => setSelectedProject(null)}
              aria-label="Close project preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-black/70 border border-white/15 text-white hover:border-gold-400 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-video w-full bg-black overflow-hidden">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono uppercase tracking-widest text-gold-400 font-bold">
                  {selectedProject.index} // {selectedProject.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-300 text-xs font-bold">
                  {selectedProject.metric}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-display font-extrabold text-white">
                {selectedProject.title}
              </h3>

              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedProject.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <Link
                  to="/portfolio"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-extrabold text-black bg-gradient-to-r from-[#FFF1D2] via-[#F5D791] to-[#C69341] hover:shadow-glow-gold transition-all"
                >
                  <span>Explore Full Portfolio</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
