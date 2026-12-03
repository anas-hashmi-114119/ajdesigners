import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Sparkles, X, Eye, Compass } from 'lucide-react';

const TUNNEL_PROJECTS = [
  {
    id: 'lumen-flagship',
    index: '01',
    title: 'Lumen Luxury Apparel',
    category: 'AI Website',
    side: 'left',
    z: -14,
    image: '/showcase/lumen/slide-1-hero.jpg',
    metric: '+312% Mobile Sales',
    summary:
      'High-fashion DTC storefront engineered with editorial video lookbooks, zero-latency collection search, and 1-tap Apple Pay checkout.',
  },
  {
    id: 'verdant-roasters',
    index: '02',
    title: 'Verdant Roasters',
    category: 'AI Commerce',
    side: 'right',
    z: -26,
    image: '/showcase/verdant/slide-1-hero.jpg',
    metric: '+285% Subscription LTV',
    summary:
      'Specialty coffee flagship featuring an interactive 4-step roast & grind subscription builder and single-origin tasting telemetry.',
  },
  {
    id: 'kineta-studio',
    index: '03',
    title: 'Kineta Studio',
    category: 'AI Brand Flagship',
    side: 'left',
    z: -38,
    image: '/showcase/kineta/slide-1-hero.jpg',
    metric: '+340% VIP Inquiries',
    summary:
      'Architectural atelier and bespoke furniture showcase with interactive material tear sheets and multi-city consultation booking.',
  },
  {
    id: 'solis-trail-gear',
    index: '04',
    title: 'Solis Trail Gear',
    category: 'Web App',
    side: 'right',
    z: -50,
    image: '/showcase/solis/slide-1-hero.jpg',
    metric: '6.8% Builder CVR',
    summary:
      'Technical alpinism storefront with 20k/20k fabric spec matrices and an interactive 4-step expedition pack weight customizer.',
  },
  {
    id: 'lumen-ad-reel',
    index: '05',
    title: 'Lumen AW23 Lookbook',
    category: 'AI Commercial Ad',
    side: 'left',
    z: -62,
    image: '/showcase/lumen/slide-2-collection.jpg',
    metric: '4.6% Store CVR',
    summary:
      'Multi-device social & paid-media creative system pairing vertical video lookbook reels with instant color-swatch shopping.',
  },
  {
    id: 'solis-field-log',
    index: '06',
    title: 'Patagonia Field Journal',
    category: 'AI Interactive Story',
    side: 'right',
    z: -74,
    image: '/showcase/solis/slide-3-expeditions.jpg',
    metric: '$380 Avg Order',
    summary:
      'Immersive alpine expedition log combining real-time elevation and weather telemetry with 1-click gear loadout commerce.',
  },
];

/**
 * Creates a crisp high-DPI CanvasTexture plaque for below each 3D wall frame.
 */
function createPlaqueTexture(project) {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 170;
  const ctx = canvas.getContext('2d');

  // Subtle dark obsidian backing with fine gold top border
  ctx.fillStyle = 'rgba(11, 11, 15, 0.88)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, '#9E6F24');
  grad.addColorStop(0.5, '#F5D791');
  grad.addColorStop(1, '#9E6F24');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, 4);

  // Index + Category
  ctx.font = '600 22px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#DDA74F';
  ctx.fillText(
    `${project.index}  //  ${project.category.toUpperCase()}`,
    28,
    54
  );

  // Project Title
  ctx.font = '800 38px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#FDFBF7';
  ctx.fillText(project.title, 28, 110);

  // Metric Badge on right
  ctx.font = '700 22px "Plus Jakarta Sans", Inter, sans-serif';
  ctx.fillStyle = '#F5D791';
  ctx.textAlign = 'right';
  ctx.fillText(project.metric, canvas.width - 28, 54);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Creates a soft radial glow sprite texture for floating gold light motes & portal.
 */
function createGlowTexture(inner = '#FFF1D2', mid = '#C69341') {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.28, mid);
  grad.addColorStop(0.65, 'rgba(198, 147, 65, 0.16)');
  grad.addColorStop(1, 'rgba(7, 7, 9, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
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
  const [selectedProject, setSelectedProject] = useState(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const hoveredIdRef = useRef(null);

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
    scene.background = new THREE.Color(0x070709);
    scene.fog = new THREE.FogExp2(0x070709, 0.022);

    const camera = new THREE.PerspectiveCamera(
      58,
      host.clientWidth / host.clientHeight,
      0.1,
      140
    );
    camera.position.set(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    host.appendChild(renderer.domElement);

    // Subtle Lighting
    const ambient = new THREE.AmbientLight(0xfff1d2, 0.7);
    scene.add(ambient);

    const portalLight = new THREE.PointLight(0xf5d791, 4.5, 45, 1.5);
    portalLight.position.set(0, 0, -96);
    scene.add(portalLight);

    // =========================================================================
    // ARCHITECTURAL CORRIDOR GEOMETRY & GOLD RIBBED LIGHTS
    // =========================================================================
    const tunnelWidth = 12.6;
    const tunnelHeight = 7.6;
    const tunnelLength = 120;

    // Floor & Ceiling architectural planes
    const surfaceMat = new THREE.MeshStandardMaterial({
      color: 0x0b0b10,
      roughness: 0.55,
      metalness: 0.35,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: 0x09090d,
      roughness: 0.7,
      metalness: 0.25,
    });

    const floorGeo = new THREE.PlaneGeometry(tunnelWidth, tunnelLength);
    const floor = new THREE.Mesh(floorGeo, surfaceMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, -tunnelHeight / 2, -tunnelLength / 2 + 8);
    scene.add(floor);

    const ceiling = new THREE.Mesh(floorGeo, surfaceMat);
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

    // Floor & Ceiling longitudinal gold guide strips
    const stripGeo = new THREE.BoxGeometry(0.06, 0.03, tunnelLength);
    const stripMat = new THREE.MeshBasicMaterial({
      color: 0xc69341,
      transparent: true,
      opacity: 0.48,
    });
    [-4.6, 4.6].forEach((x) => {
      const fStrip = new THREE.Mesh(stripGeo, stripMat);
      fStrip.position.set(x, -tunnelHeight / 2 + 0.02, -tunnelLength / 2 + 8);
      scene.add(fStrip);

      const cStrip = new THREE.Mesh(stripGeo, stripMat);
      cStrip.position.set(x, tunnelHeight / 2 - 0.02, -tunnelLength / 2 + 8);
      scene.add(cStrip);
    });

    // Architectural Ribbed Light Frames spaced down the corridor
    const ribGroup = new THREE.Group();
    const ribMat = new THREE.MeshBasicMaterial({
      color: 0xdda74f,
      transparent: true,
      opacity: 0.26,
    });
    const ribTopGeo = new THREE.BoxGeometry(tunnelWidth - 0.4, 0.05, 0.08);
    const ribSideGeo = new THREE.BoxGeometry(0.05, tunnelHeight - 0.4, 0.08);

    for (let z = -6; z >= -98; z -= 8) {
      const topRib = new THREE.Mesh(ribTopGeo, ribMat);
      topRib.position.set(0, tunnelHeight / 2 - 0.05, z);
      ribGroup.add(topRib);

      const botRib = new THREE.Mesh(ribTopGeo, ribMat);
      botRib.position.set(0, -tunnelHeight / 2 + 0.05, z);
      ribGroup.add(botRib);

      const lRib = new THREE.Mesh(ribSideGeo, ribMat);
      lRib.position.set(-tunnelWidth / 2 + 0.05, 0, z);
      ribGroup.add(lRib);

      const rRib = new THREE.Mesh(ribSideGeo, ribMat);
      rRib.position.set(tunnelWidth / 2 - 0.05, 0, z);
      ribGroup.add(rRib);
    }
    scene.add(ribGroup);

    // =========================================================================
    // FLOATING AMBIENT GOLD LIGHT MOTES
    // =========================================================================
    const moteCount = 260;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePositions[i * 3] = (Math.random() - 0.5) * (tunnelWidth - 1.5);
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * (tunnelHeight - 1.2);
      motePositions[i * 3 + 2] = -Math.random() * 102;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(motePositions, 3)
    );
    const glowTex = createGlowTexture('#FFF1D2', '#DDA74F');
    const moteMat = new THREE.PointsMaterial({
      size: 0.16,
      map: glowTex,
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // =========================================================================
    // LEFT & RIGHT WALL GALLERY FRAMES
    // =========================================================================
    const textureLoader = new THREE.TextureLoader();
    const interactiveMeshes = [];
    const frameEntries = [];
    const disposableTextures = [glowTex];
    const disposableGeos = [floorGeo, sideGeo, stripGeo, ribTopGeo, ribSideGeo, moteGeo];
    const disposableMats = [surfaceMat, wallMat, stripMat, ribMat, moteMat];

    const frameW = 4.6;
    const frameH = 2.58; // ~16:9
    const frameGeo = new THREE.PlaneGeometry(frameW, frameH);
    const rimGeo = new THREE.PlaneGeometry(frameW + 0.14, frameH + 0.14);
    const plaqueGeo = new THREE.PlaneGeometry(frameW, 1.0);
    disposableGeos.push(frameGeo, rimGeo, plaqueGeo);

    TUNNEL_PROJECTS.forEach((proj) => {
      const group = new THREE.Group();
      const isLeft = proj.side === 'left';
      group.position.set(isLeft ? -4.75 : 4.75, 0.15, proj.z);
      // Angle slightly inward toward the flight path
      group.rotation.y = isLeft ? 0.42 : -0.42;

      // Glowing Rim Backing
      const rimMat = new THREE.MeshBasicMaterial({
        color: 0xc69341,
        transparent: true,
        opacity: 0.45,
      });
      const rimMesh = new THREE.Mesh(rimGeo, rimMat);
      rimMesh.position.z = -0.03;
      group.add(rimMesh);

      // Project Image Plane
      const imgTex = textureLoader.load(proj.image);
      imgTex.colorSpace = THREE.SRGBColorSpace;
      const imgMat = new THREE.MeshBasicMaterial({
        map: imgTex,
      });
      const imgMesh = new THREE.Mesh(frameGeo, imgMat);
      imgMesh.userData = { project: proj };
      group.add(imgMesh);

      // Typography Plaque Below Frame
      const plaqueTex = createPlaqueTexture(proj);
      const plaqueMat = new THREE.MeshBasicMaterial({
        map: plaqueTex,
        transparent: true,
        opacity: 0.96,
      });
      const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
      plaqueMesh.position.set(0, -frameH / 2 - 0.62, 0.02);
      group.add(plaqueMesh);

      scene.add(group);
      interactiveMeshes.push(imgMesh);
      frameEntries.push({ group, rimMat, project: proj });
      disposableTextures.push(imgTex, plaqueTex);
      disposableMats.push(rimMat, imgMat, plaqueMat);
    });

    // =========================================================================
    // END-OF-TUNNEL ARCHITECTURAL PORTAL (z = -96)
    // =========================================================================
    const portalGroup = new THREE.Group();
    portalGroup.position.set(0, 0, -96);

    const portalCoreGeo = new THREE.CircleGeometry(3.6, 48);
    const portalCoreMat = new THREE.MeshBasicMaterial({
      color: 0xfff8eb,
      transparent: true,
      opacity: 0.95,
    });
    const portalCore = new THREE.Mesh(portalCoreGeo, portalCoreMat);
    portalGroup.add(portalCore);

    const portalRingGeo = new THREE.RingGeometry(3.5, 4.15, 64);
    const portalRingMat = new THREE.MeshBasicMaterial({
      color: 0xf5d791,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
    });
    const portalRing = new THREE.Mesh(portalRingGeo, portalRingMat);
    portalRing.position.z = 0.05;
    portalGroup.add(portalRing);

    const portalSpriteMat = new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xfff1d2,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const portalSprite = new THREE.Sprite(portalSpriteMat);
    portalSprite.scale.set(18, 18, 1);
    portalGroup.add(portalSprite);

    scene.add(portalGroup);
    disposableGeos.push(portalCoreGeo, portalRingGeo);
    disposableMats.push(portalCoreMat, portalRingMat, portalSpriteMat);

    // =========================================================================
    // INPUT & SCROLL STATE (60FPS LERP + RAYCAST)
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(0, 0);
    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let currentZ = 0;
    let isVisible = true;
    let touchStartX = 0;
    let touchStartY = 0;

    const handlePointerMove = (e) => {
      const rect = host.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      pointer.set(nx, ny);

      // ±18° horizontal look, ±6° vertical tilt
      targetYaw = -nx * THREE.MathUtils.degToRad(18);
      targetPitch = ny * THREE.MathUtils.degToRad(6);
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
          -dx * THREE.MathUtils.degToRad(26),
          -THREE.MathUtils.degToRad(18),
          THREE.MathUtils.degToRad(18)
        );
        targetPitch = THREE.MathUtils.clamp(
          dy * THREE.MathUtils.degToRad(10),
          -THREE.MathUtils.degToRad(6),
          THREE.MathUtils.degToRad(6)
        );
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
      camera.aspect = host.clientWidth / host.clientHeight;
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
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      if (!isVisible) return;

      // Compute normalized scroll progress (0 -> 1) across the 450vh track
      const rect = track.getBoundingClientRect();
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const rawProgress = THREE.MathUtils.clamp(-rect.top / scrollable, 0, 1);

      // Accelerate slightly in final 20% into the portal
      const targetZ =
        rawProgress < 0.8
          ? -rawProgress * 100
          : -(80 + ((rawProgress - 0.8) / 0.2) * 20);

      // Subtly slow forward drift while inspecting a hovered frame
      const zLerp = hoveredIdRef.current ? 0.04 : 0.09;
      currentZ += (targetZ - currentZ) * zLerp;
      camera.position.z = currentZ;

      // Damped mouse-look yaw, pitch & subtle roll
      currentYaw += (targetYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;
      camera.rotation.order = 'YXZ';
      camera.rotation.y = currentYaw;
      camera.rotation.x = currentPitch;
      camera.rotation.z = -currentYaw * 0.14;

      // Gentle drift of ambient light motes
      motes.rotation.z += 0.0004;

      // Raycast gallery frames for hover highlight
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

      // Highlight hovered frame rim
      frameEntries.forEach(({ rimMat, project }) => {
        const isHit = project.id === hoveredIdRef.current;
        const targetOpacity = isHit ? 0.95 : 0.42;
        rimMat.opacity += (targetOpacity - rimMat.opacity) * 0.14;
        rimMat.color.setHex(isHit ? 0xfff1d2 : 0xc69341);
      });

      // End-of-tunnel luminous portal bloom (scroll: 80% -> 100%)
      if (bloomOverlayRef.current) {
        let bloomOpacity = 0;
        if (rawProgress >= 0.8 && rawProgress <= 0.94) {
          bloomOpacity = (rawProgress - 0.8) / 0.14;
        } else if (rawProgress > 0.94) {
          // Dissolve cleanly from luminous champagne-white back to #070709
          bloomOpacity = 1 - (rawProgress - 0.94) / 0.06;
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

  // =========================================================================
  // REDUCED MOTION FALLBACK GRID
  // =========================================================================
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

  return (
    <section
      ref={trackRef}
      aria-label="3D Showcase Tunnel"
      className="relative w-full h-[450vh] bg-[#070709]"
    >
      {/* STICKY 100VH 3D VIEWPORT */}
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#070709]">
        {/* WebGL Canvas Host */}
        <div
          ref={canvasHostRef}
          data-cursor-text={hoveredProject ? 'VIEW PROJECT' : undefined}
          className={`w-full h-full ${
            hoveredProject ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
          }`}
        />

        {/* Minimal Editorial HUD Overlay */}
        <div className="pointer-events-none absolute inset-x-0 top-20 sm:top-24 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111116]/80 backdrop-blur-md border border-gold-500/30 text-gold-300 text-[11px] font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-gold-400" />
            <span>3D AI Showcase Tunnel</span>
          </div>

          <div className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#111116]/80 backdrop-blur-md border border-white/10 text-gray-300 text-[11px] font-mono">
            <Compass className="w-3.5 h-3.5 text-gold-400" />
            <span>Move mouse to look • Scroll to fly</span>
            <span ref={hudDepthRef} className="text-gold-300 font-bold ml-1">
              0%
            </span>
          </div>
        </div>

        {/* Hover Inspection Pill */}
        {hoveredProject && (
          <div className="pointer-events-none absolute bottom-10 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#111116]/90 backdrop-blur-xl border border-gold-400/50 text-white shadow-glow-gold">
            <Eye className="w-4 h-4 text-gold-400" />
            <span className="text-xs font-bold tracking-wide">
              {hoveredProject.title}
            </span>
            <span className="text-[11px] font-mono text-gold-300">
              • Click to Inspect
            </span>
          </div>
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

      {/* ===================================================================== */}
      {/* CLEAN PROJECT PREVIEW MODAL ON FRAME CLICK                            */}
      {/* ===================================================================== */}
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

