import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * Geometric 3D glyph builders for "AJ Desıgners".
 * Every contour is strictly continuous and non-self-intersecting so
 * ExtrudeGeometry bevels render cleanly without spikes or tears.
 * All glyphs sit on baseline y = 0.
 */
function buildGlyphShape(char) {
  const shape = new THREE.Shape();

  switch (char) {
    case 'A': {
      const h = 1.36;
      const w = 1.12;
      const sw = 0.21;
      // Outer A contour (CCW)
      shape.moveTo(0, 0);
      shape.lineTo(sw, 0);
      shape.lineTo(0.34, 0.42);
      shape.lineTo(0.78, 0.42);
      shape.lineTo(w - sw, 0);
      shape.lineTo(w, 0);
      shape.lineTo(0.67, h);
      shape.lineTo(0.45, h);
      shape.closePath();

      // Inner triangular counter hole
      const hole = new THREE.Path();
      hole.moveTo(0.39, 0.62);
      hole.lineTo(0.56, 1.08);
      hole.lineTo(0.73, 0.62);
      hole.closePath();
      shape.holes.push(hole);

      return { shapes: [shape], width: w + 0.04 };
    }

    case 'J': {
      const h = 1.36;
      const w = 0.78;
      const sw = 0.21;
      const cx = w / 2; // 0.39
      const cy = cx; // 0.39
      const outerR = cx; // 0.39
      const innerR = outerR - sw; // 0.18

      shape.moveTo(w, h);
      shape.lineTo(w - sw, h);
      shape.lineTo(w - sw, cy);
      shape.absarc(cx, cy, innerR, 0, -Math.PI, true);
      shape.lineTo(0, cy);
      shape.absarc(cx, cy, outerR, Math.PI, Math.PI * 2, false);
      shape.closePath();

      return { shapes: [shape], width: w + 0.08 };
    }

    case 'D': {
      const h = 1.36;
      const w = 1.06;
      const r = h / 2;
      const sw = 0.23;

      shape.moveTo(0, 0);
      shape.lineTo(w - r, 0);
      shape.absarc(w - r, r, r, -Math.PI / 2, Math.PI / 2, false);
      shape.lineTo(0, h);
      shape.closePath();

      const hole = new THREE.Path();
      const ir = r - sw;
      hole.moveTo(sw, sw);
      hole.lineTo(sw, h - sw);
      hole.lineTo(w - r, h - sw);
      hole.absarc(w - r, r, ir, Math.PI / 2, -Math.PI / 2, true);
      hole.closePath();
      shape.holes.push(hole);

      return { shapes: [shape], width: w + 0.06 };
    }

    case 'e': {
      const cx = 0.49;
      const cy = 0.49;
      const R = 0.49;
      const sw = 0.215;
      const r = R - sw; // 0.275
      const barBot = 0.42;
      const barTop = 0.59;
      const gapAngle = -0.36;

      const a0 = Math.asin((barBot - cy) / R);
      const aL = Math.PI - Math.asin((barBot - cy) / r);

      shape.moveTo(cx + R * Math.cos(a0), barBot);
      shape.absarc(cx, cy, R, a0, Math.PI * 2 + gapAngle, false);
      shape.lineTo(cx + r * Math.cos(gapAngle), cy + r * Math.sin(gapAngle));
      shape.absarc(cx, cy, r, Math.PI * 2 + gapAngle, aL, true);
      shape.closePath();

      const aTop = Math.asin((barTop - cy) / r);
      const eye = new THREE.Path();
      eye.moveTo(cx + r * Math.cos(aTop), barTop);
      eye.absarc(cx, cy, r, aTop, Math.PI - aTop, false);
      eye.closePath();
      shape.holes.push(eye);

      return { shapes: [shape], width: 1.02 };
    }

    case 's': {
      const steps = 44;
      const halfT = 0.105;
      const spine = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        let x, y;
        if (t < 0.5) {
          const u = t / 0.5;
          const a = 0.32 + u * (Math.PI * 1.18);
          x = 0.44 + 0.30 * Math.cos(a);
          y = 0.72 + 0.175 * Math.sin(a);
        } else {
          const u = (t - 0.5) / 0.5;
          const a = Math.PI * 0.52 - u * (Math.PI * 1.18);
          x = 0.44 + 0.32 * Math.cos(a);
          y = 0.29 + 0.185 * Math.sin(a);
        }
        spine.push(new THREE.Vector2(x, y));
      }

      const leftPts = [];
      const rightPts = [];
      for (let i = 0; i < spine.length; i++) {
        const prev = spine[Math.max(0, i - 1)];
        const next = spine[Math.min(spine.length - 1, i + 1)];
        const dir = new THREE.Vector2().subVectors(next, prev).normalize();
        const normal = new THREE.Vector2(-dir.y, dir.x);
        leftPts.push(spine[i].clone().addScaledVector(normal, halfT));
        rightPts.push(spine[i].clone().addScaledVector(normal, -halfT));
      }

      shape.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) {
        shape.lineTo(leftPts[i].x, leftPts[i].y);
      }
      for (let i = rightPts.length - 1; i >= 0; i--) {
        shape.lineTo(rightPts[i].x, rightPts[i].y);
      }
      shape.closePath();
      return { shapes: [shape], width: 0.90 };
    }

    case 'ı': {
      const sw = 0.22;
      const h = 0.98;
      shape.moveTo(0, 0);
      shape.lineTo(sw, 0);
      shape.lineTo(sw, h);
      shape.lineTo(0, h);
      shape.closePath();
      return { shapes: [shape], width: sw + 0.07, stemCenterX: sw / 2, stemTopY: h };
    }

    case 'g': {
      // Bold Plus-Jakarta-style geometric 'g' with full descender below baseline
      const cx = 0.46;
      const cy = 0.51;
      const R = 0.46;
      const sw = 0.20;
      const r = R - sw; // 0.26
      const stemInX = 0.72; // cx + r
      const stemOutX = 0.92; // cx + R
      const joinA = Math.acos((stemInX - cx) / R);
      const hookCx = 0.64;
      const hookCy = -0.02;
      const hookR = 0.28; // stemOutX = 0.92
      const hookr = hookR - sw; // 0.08 -> 0.72 = stemInX
      const hookEndA = -Math.PI * 0.80;

      shape.moveTo(stemOutX, 0.98);
      shape.lineTo(stemInX, 0.98);
      shape.lineTo(stemInX, cy + R * Math.sin(joinA));
      shape.absarc(cx, cy, R, joinA, Math.PI * 2 - joinA, false);
      shape.lineTo(stemInX, hookCy);
      shape.absarc(hookCx, hookCy, hookr, 0, hookEndA, true);
      shape.lineTo(hookCx + hookR * Math.cos(hookEndA), hookCy + hookR * Math.sin(hookEndA));
      shape.absarc(hookCx, hookCy, hookR, hookEndA, 0, false);
      shape.closePath();

      const bowlHole = new THREE.Path();
      bowlHole.absarc(cx, cy, r, 0, Math.PI * 2, false);
      shape.holes.push(bowlHole);

      return { shapes: [shape], width: 0.98 };
    }

    case 'n': {
      // Bold geometric 'n' with crisp top-left stem spur (matching Plus Jakarta Sans)
      const sw = 0.21;
      const w = 0.92;
      const h = 0.98;
      const cx = 0.46;
      const cy = 0.52;
      const outerR = 0.46;
      const innerR = outerR - sw; // 0.25 -> meets x = 0.21
      const outerMeetA = Math.acos((sw - cx) / outerR); // ~2.145 rad

      shape.moveTo(0, 0);
      shape.lineTo(sw, 0);
      shape.lineTo(sw, cy);
      shape.absarc(cx, cy, innerR, Math.PI, 0, true);
      shape.lineTo(w - sw, 0);
      shape.lineTo(w, 0);
      shape.lineTo(w, cy);
      shape.absarc(cx, cy, outerR, 0, outerMeetA, false);
      shape.lineTo(sw, h);
      shape.lineTo(0, h);
      shape.closePath();

      return { shapes: [shape], width: w + 0.06 };
    }

    case 'r': {
      // Bold geometric 'r' with crisp top-left stem spur (matching Plus Jakarta Sans)
      const sw = 0.21;
      const h = 0.98;
      const cx = 0.42;
      const cy = 0.56;
      const outerR = 0.42;
      const innerR = outerR - sw; // 0.21
      const endA = Math.PI * 0.24;
      const outerMeetA = (2 * Math.PI) / 3; // cos(2pi/3) = -0.5 -> x = 0.21

      shape.moveTo(0, 0);
      shape.lineTo(sw, 0);
      shape.lineTo(sw, cy);
      shape.absarc(cx, cy, innerR, Math.PI, endA, true);
      shape.lineTo(cx + outerR * Math.cos(endA), cy + outerR * Math.sin(endA));
      shape.absarc(cx, cy, outerR, endA, outerMeetA, false);
      shape.lineTo(sw, h);
      shape.lineTo(0, h);
      shape.closePath();

      return { shapes: [shape], width: 0.64 };
    }

    default:
      return { shapes: [shape], width: 0.42 };
  }
}

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function Horizon3DScene({ scrollYProgress, prefersReducedMotion }) {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const hudStatsRef = useRef(null);
  const portalFadeRef = useRef(null);

  useEffect(() => {
    progressRef.current = scrollYProgress.get();
    const unsub = scrollYProgress.on('change', (v) => {
      progressRef.current = v;
    });
    return () => unsub();
  }, [scrollYProgress]);

  useEffect(() => {
    const onMouseMove = (e) => {
      if (prefersReducedMotion) return;
      mouseRef.current.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [prefersReducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // -----------------------------------------------------------------------
    // 1. RENDERER, SCENE, CAMERA
    // -----------------------------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // Deep warm obsidian-amber black fading to pure black on zoom
    const bgObsidian = new THREE.Color('#070502');
    const bgPureBlack = new THREE.Color('#000000');
    scene.background = bgObsidian.clone();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.05, 100);
    camera.position.set(0, 0.55, 10.2);
    camera.lookAt(0, 0.45, 0);

    // -----------------------------------------------------------------------
    // 2. GOLDEN STUDIO 3-POINT + CHAMPAGNE-GOLD RIM LIGHTING
    // -----------------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0x281b08, 0.85);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0xfff9ec, 0x3b2608, 0.9);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.3);
    keyLight.position.set(1.2, 4.5, 6.4);
    scene.add(keyLight);

    // Rich champagne-gold & warm amber-gold rim lights for beveled edges & extruded sides
    const leftGoldRim = new THREE.DirectionalLight(0xf5d791, 1.55);
    leftGoldRim.position.set(-5.8, 2.5, -2.5);
    scene.add(leftGoldRim);

    const rightGoldRim = new THREE.DirectionalLight(0xc69440, 1.45);
    rightGoldRim.position.set(5.8, 1.8, -2.5);
    scene.add(rightGoldRim);

    // Warm golden bounce lights from the glowing horizon beam
    const leftHorizonBounce = new THREE.PointLight(0xdda74f, 2.2, 14);
    leftHorizonBounce.position.set(-4.5, 0.28, 1.2);
    scene.add(leftHorizonBounce);

    const rightHorizonBounce = new THREE.PointLight(0xf5d791, 2.2, 14);
    rightHorizonBounce.position.set(4.5, 0.28, 1.2);
    scene.add(rightHorizonBounce);

    // -----------------------------------------------------------------------
    // 3. SHARED MATTE-SATIN IVORY-GOLD 3D MATERIAL & EXTRUDE SETTINGS
    // -----------------------------------------------------------------------
    const letterMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#faf6ed'),
      roughness: 0.34,
      metalness: 0.08,
    });

    const reflectionMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#e6cfa0'),
      roughness: 0.44,
      metalness: 0.06,
      transparent: true,
      opacity: 0.34,
    });

    const sphereMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#fbf7ee'),
      roughness: 0.30,
      metalness: 0.05,
      emissive: new THREE.Color('#fdfbf7'),
      emissiveIntensity: 0.05,
    });

    const extrudeSettings = {
      depth: 0.40,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: 0.018,
      bevelThickness: 0.026,
      curveSegments: 18,
    };

    // -----------------------------------------------------------------------
    // 4. BUILD 3D WORDMARK ("AJ Desıgners") + SEPARATE 3D "i" SPHERE
    // -----------------------------------------------------------------------
    const wordmarkGroup = new THREE.Group();
    const reflectionGroup = new THREE.Group();
    scene.add(wordmarkGroup);
    scene.add(reflectionGroup);

    const chars = ['A', 'J', ' ', 'D', 'e', 's', 'ı', 'g', 'n', 'e', 'r', 's'];
    const letterSpacing = 0.075;
    const builtGlyphs = [];
    let totalWidth = 0;

    chars.forEach((ch) => {
      if (ch === ' ') {
        builtGlyphs.push({ ch: ' ', shapes: null, width: 0.36 });
        totalWidth += 0.36 + letterSpacing;
        return;
      }
      const data = buildGlyphShape(ch);
      builtGlyphs.push({ ch, ...data });
      totalWidth += data.width + letterSpacing;
    });
    totalWidth -= letterSpacing;

    const disposableGeometries = [];
    const letterMeshes = [];
    const reflectionMeshes = [];

    // Deterministic 3D scatter & tumble presets per glyph (plus 'i' dot sphere)
    const tumblePresets = [
      { dx: -1.8, dy: 2.1, dz: 1.4, rx: 0.9, ry: -1.2, rz: 1.8 },
      { dx: -1.1, dy: -1.6, dz: -1.2, rx: -1.1, ry: 1.4, rz: -2.2 },
      { dx: -0.7, dy: 2.4, dz: 1.8, rx: 1.3, ry: 0.8, rz: -1.5 },
      { dx: -0.2, dy: -1.9, dz: 1.1, rx: -0.8, ry: -1.6, rz: 2.4 },
      { dx: 0.1, dy: 2.6, dz: -1.5, rx: 1.2, ry: 1.1, rz: -1.7 },
      { dx: 0.0, dy: -1.4, dz: 1.6, rx: -1.4, ry: 0.9, rz: 2.1 },
      { dx: 0.4, dy: 2.2, dz: 1.3, rx: 0.7, ry: -1.5, rz: -2.5 },
      { dx: 0.9, dy: -2.1, dz: -1.1, rx: -1.2, ry: 1.7, rz: 1.9 },
      { dx: 1.3, dy: 1.9, dz: 1.5, rx: 1.1, ry: -0.9, rz: -1.6 },
      { dx: 1.7, dy: -1.7, dz: 1.2, rx: -0.9, ry: 1.3, rz: 2.3 },
      { dx: 2.1, dy: 2.3, dz: -1.4, rx: 1.4, ry: -1.1, rz: -2.0 },
    ];

    let cursorX = -totalWidth / 2;
    let iDotLocalPos = new THREE.Vector3(0, 1.32, 0);
    let meshIdx = 0;

    builtGlyphs.forEach((item) => {
      if (item.ch === ' ' || !item.shapes) {
        cursorX += item.width + letterSpacing;
        return;
      }

      const geo = new THREE.ExtrudeGeometry(item.shapes, extrudeSettings);
      geo.computeBoundingBox();
      disposableGeometries.push(geo);

      const preset = tumblePresets[meshIdx % tumblePresets.length];
      const baseZ = -extrudeSettings.depth / 2;

      const mesh = new THREE.Mesh(geo, letterMaterial);
      mesh.position.set(cursorX, 0, baseZ);
      mesh.userData = {
        idx: meshIdx,
        basePos: new THREE.Vector3(cursorX, 0, baseZ),
        initPos: new THREE.Vector3(
          cursorX + preset.dx,
          preset.dy,
          baseZ + preset.dz
        ),
        initRot: new THREE.Euler(preset.rx, preset.ry, preset.rz),
      };
      wordmarkGroup.add(mesh);
      letterMeshes.push(mesh);

      const refMesh = new THREE.Mesh(geo, reflectionMaterial);
      refMesh.position.set(cursorX, -0.02, baseZ);
      refMesh.scale.set(1, -1, 1);
      reflectionGroup.add(refMesh);
      reflectionMeshes.push(refMesh);

      if (item.ch === 'ı') {
        iDotLocalPos = new THREE.Vector3(
          cursorX + (item.stemCenterX || 0.105),
          (item.stemTopY || 0.98) + 0.33,
          0.0
        );
      }

      meshIdx += 1;
      cursorX += item.width + letterSpacing;
    });

    // Separate 3D Sphere for the "i" dot
    const sphereRadius = 0.145;
    const sphereGeo = new THREE.SphereGeometry(sphereRadius, 32, 32);
    disposableGeometries.push(sphereGeo);

    const iDotSphere = new THREE.Mesh(sphereGeo, sphereMaterial);
    iDotSphere.position.copy(iDotLocalPos);
    iDotSphere.userData = {
      idx: meshIdx,
      basePos: iDotLocalPos.clone(),
      initPos: new THREE.Vector3(
        iDotLocalPos.x + 0.35,
        iDotLocalPos.y + 2.4,
        iDotLocalPos.z + 1.5
      ),
      initRot: new THREE.Euler(1.1, -1.3, 1.8),
    };
    wordmarkGroup.add(iDotSphere);

    const iDotReflection = new THREE.Mesh(sphereGeo, reflectionMaterial);
    iDotReflection.position.set(iDotLocalPos.x, -iDotLocalPos.y - 0.02, iDotLocalPos.z);
    iDotReflection.scale.set(1, -1, 1);
    reflectionGroup.add(iDotReflection);

    // -----------------------------------------------------------------------
    // 5. GOLDEN SKY GRADIENT + GLOSSY FLOOR + RAZOR-SHARP GLOWING HORIZON LINE
    // -----------------------------------------------------------------------
    // Smooth golden atmospheric gradient backdrop behind the 3D wordmark
    const skyGeo = new THREE.PlaneGeometry(70, 38);
    disposableGeometries.push(skyGeo);
    const skyMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uOpacity;
        void main() {
          // Plane is centered at y = 1.0 with height 38 -> world y = 0 is at vUv.y = 0.4737
          float dy = vUv.y - 0.4737;
          float above = max(0.0, dy);
          float dx = abs(vUv.x - 0.5) * 2.0;

          // Subtle, smooth dark-to-gold gradient rising from the horizon
          float radialCenter = 1.0 - smoothstep(0.0, 0.95, dx);
          float lowBand = exp(-above * 9.5) * (0.55 + 0.45 * radialCenter);
          float midAtmosphere = exp(-above * 3.2) * (0.35 + 0.65 * radialCenter);

          vec3 topVoid    = vec3(0.015, 0.011, 0.005); // #040301
          vec3 deepAmber  = vec3(0.11, 0.07, 0.015);   // #1c1204
          vec3 warmGold   = vec3(0.32, 0.20, 0.04);    // #52330a

          vec3 col = mix(topVoid, deepAmber, clamp(midAtmosphere * 1.15, 0.0, 1.0));
          col = mix(col, warmGold, clamp(lowBand * 0.9, 0.0, 1.0));

          // Keep below horizon pure black for crisp mirror reflection contrast
          float aboveMask = smoothstep(-0.006, 0.006, dy);
          col *= aboveMask;

          gl_FragColor = vec4(col, uOpacity);
        }
      `,
    });
    const skyPlane = new THREE.Mesh(skyGeo, skyMat);
    skyPlane.position.set(0, 1.0, -14.0);
    scene.add(skyPlane);

    const floorGeo = new THREE.PlaneGeometry(46, 20);
    disposableGeometries.push(floorGeo);
    const floorMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uFadeOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uFadeOpacity;
        void main() {
          float distFade = smoothstep(0.0, 0.55, 1.0 - vUv.y);
          float alpha = mix(0.55, 0.98, distFade) * uFadeOpacity;
          gl_FragColor = vec4(0.02, 0.014, 0.005, alpha);
        }
      `,
    });
    const floorPlane = new THREE.Mesh(floorGeo, floorMat);
    floorPlane.rotation.x = -Math.PI / 2;
    floorPlane.position.set(0, -0.005, 3.0);
    floorPlane.renderOrder = -1;
    scene.add(floorPlane);

    const refMaskGeo = new THREE.PlaneGeometry(28, 3.4);
    disposableGeometries.push(refMaskGeo);
    const refMaskMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uOpacity: { value: 1.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uOpacity;
        void main() {
          float mask = smoothstep(0.98, 0.36, vUv.y);
          gl_FragColor = vec4(0.0, 0.0, 0.0, mask * uOpacity);
        }
      `,
    });
    const refMaskPlane = new THREE.Mesh(refMaskGeo, refMaskMat);
    refMaskPlane.position.set(0, -1.96, 0.35);
    scene.add(refMaskPlane);

    // Razor-Sharp + High-Glow Golden Horizon Line with subtle left ripple
    const horizonGeo = new THREE.PlaneGeometry(36, 2.2);
    disposableGeometries.push(horizonGeo);
    const horizonMat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uIntensity: { value: 1.0 },
        uScaleX: { value: 1.0 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uIntensity;
        uniform float uScaleX;
        uniform float uTime;
        void main() {
          float hx = abs(vUv.x - 0.5) * 2.0;
          float reveal = 1.0 - smoothstep(max(0.01, uScaleX - 0.08), uScaleX, hx);

          // Subtle organic wave ripple on the left side, flattening smoothly before the wordmark
          float leftEnv = (1.0 - smoothstep(0.18, 0.36, vUv.x)) * smoothstep(0.04, 0.14, vUv.x);
          float ripple = sin(vUv.x * 52.0 - uTime * 1.1) * 0.026 * leftEnv
                       + sin(vUv.x * 29.0 + uTime * 0.7) * 0.012 * leftEnv;

          // Distance from the razor-sharp golden line center
          float dy = abs((vUv.y - 0.5) * 2.0 - ripple);

          // Rich golden gradient: deep amber-gold -> luminous champagne gold -> bright white-gold center
          vec3 outerGold  = vec3(0.85, 0.56, 0.14); // #d98f24
          vec3 midGold    = vec3(1.00, 0.85, 0.48); // #ffd97a
          vec3 centerGold = vec3(1.00, 0.97, 0.86); // #fff7db

          float centerProx = 1.0 - smoothstep(0.0, 0.85, hx);
          vec3 grad = mix(outerGold, midGold, smoothstep(0.10, 0.65, centerProx));
          grad = mix(grad, centerGold, smoothstep(0.55, 1.0, centerProx));

          // Ultra-sharp 1px laser core + tight intense golden halo + soft outer bloom
          float core = exp(-dy * 240.0) * 3.2;
          float tightHalo = exp(-dy * 28.0) * 0.88;
          float outerAura = exp(-dy * 6.5) * 0.28;

          float edgeFade = 1.0 - smoothstep(0.82, 1.0, hx);
          float intensity = (core + tightHalo + outerAura) * reveal * edgeFade * uIntensity;
          vec3 finalCol = mix(grad, vec3(1.0, 0.99, 0.94), clamp(core * 0.45, 0.0, 1.0));
          gl_FragColor = vec4(finalCol, clamp(intensity, 0.0, 1.0));
        }
      `,
    });
    const horizonPlane = new THREE.Mesh(horizonGeo, horizonMat);
    horizonPlane.position.set(0, 0.0, -0.26);
    scene.add(horizonPlane);

    // -----------------------------------------------------------------------
    // 6. RESIZE HANDLER
    // -----------------------------------------------------------------------
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // -----------------------------------------------------------------------
    // 7. ANIMATION LOOP DRIVEN BY SCROLL PROGRESS
    // -----------------------------------------------------------------------
    let rafId = 0;
    let wasActive = true;
    const startTime = performance.now();
    const targetLookAt = new THREE.Vector3();
    const currentCamPos = new THREE.Vector3();

    const renderFrame = (now) => {
      rafId = requestAnimationFrame(renderFrame);
      if (document.visibilityState !== 'visible') return;

      const p = progressRef.current;
      const isActive = p >= 0.34 && p < 0.998;
      // Render one final boundary frame when leaving the active range so fast scrolls never freeze mid-frame
      if (!isActive && !wasActive) {
        return;
      }
      wasActive = isActive;

      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.06;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.06;

      // Stage A (0.38->0.42): Horizon appears first over empty stage
      // Stage B (0.40->0.56): Staggered 3D letter tumble-in + reflection sync
      // Stage C (0.46->0.60): Whole-word collective 3D tilt & settle onto y = 0
      // Stage D (0.60->0.995): Resting view -> camera dolly to 'i' sphere -> #FDFBF7 portal
      const horizonAppearT = prefersReducedMotion ? 1 : smoothstep(0.38, 0.42, p);
      const dollyT = prefersReducedMotion ? 0 : smoothstep(0.72, 0.90, p);
      const sphereZoomT = prefersReducedMotion ? 0 : smoothstep(0.89, 0.985, p);
      const portalFillT = prefersReducedMotion
        ? smoothstep(0.90, 0.98, p)
        : smoothstep(0.945, 0.995, p);

      const updateTumbleMesh = (m, refM, idx) => {
        const start = 0.40 + idx * 0.0055;
        const end = 0.50 + idx * 0.0055;
        const rawT = prefersReducedMotion ? 1 : clamp01((p - start) / (end - start));
        const ease = 1 - Math.pow(1 - rawT, 3);
        const appear = prefersReducedMotion
          ? 1
          : smoothstep(start - 0.012, start + 0.012, p);

        const { basePos, initPos, initRot } = m.userData;
        m.position.lerpVectors(initPos, basePos, ease);
        m.rotation.set(
          lerp(initRot.x, 0, ease),
          lerp(initRot.y, 0, ease),
          lerp(initRot.z, 0, ease)
        );
        const s = Math.max(0.001, appear * lerp(0.55, 1.0, ease));
        m.scale.set(s, s, s);

        if (refM) {
          refM.position.set(m.position.x, -m.position.y - 0.02, m.position.z);
          refM.rotation.set(-m.rotation.x, m.rotation.y, -m.rotation.z);
          refM.scale.set(s, -s, s);
        }
      };

      letterMeshes.forEach((m, i) => {
        updateTumbleMesh(m, reflectionMeshes[i], m.userData.idx);
      });
      updateTumbleMesh(iDotSphere, iDotReflection, iDotSphere.userData.idx);

      // Whole-word collective 3D tilt & settle onto the horizon line
      const wordRawT = prefersReducedMotion ? 1 : clamp01((p - 0.46) / 0.14);
      const wordEase = 1 - Math.pow(1 - wordRawT, 3);
      wordmarkGroup.rotation.set(
        lerp(0.05, 0, wordEase),
        lerp(-0.07, 0, wordEase),
        lerp(0.045, 0, wordEase)
      );
      wordmarkGroup.position.y = lerp(0.18, 0, wordEase);

      reflectionGroup.rotation.set(
        -wordmarkGroup.rotation.x,
        wordmarkGroup.rotation.y,
        -wordmarkGroup.rotation.z
      );
      reflectionGroup.position.y = -wordmarkGroup.position.y;

      const horizonFadeOut = 1 - smoothstep(0.72, 0.80, p);
      skyMat.uniforms.uOpacity.value = horizonFadeOut;
      skyPlane.visible = horizonFadeOut > 0.01;
      horizonMat.uniforms.uScaleX.value = lerp(0.05, 1.0, horizonAppearT);
      horizonMat.uniforms.uIntensity.value = horizonAppearT * horizonFadeOut;
      horizonMat.uniforms.uTime.value = elapsed;

      const refVis = smoothstep(0.41, 0.50, p) * horizonFadeOut;
      reflectionMaterial.opacity = 0.36 * refVis;
      reflectionGroup.visible = refVis > 0.01;
      floorPlane.visible = horizonFadeOut > 0.01;
      refMaskPlane.visible = refVis > 0.01;

      scene.background.copy(bgObsidian).lerp(bgPureBlack, dollyT);

      // Dynamically fit the full wordmark width on every viewport (phone, tablet, laptop, desktop)
      const aspect = Math.max(0.35, camera.aspect || 1.6);
      const tanHalfV = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      const tanHalfH = tanHalfV * aspect;
      const fillRatio = aspect < 0.8 ? 0.88 : aspect < 1.3 ? 0.82 : 0.76;
      const baseZ = Math.max(11.5, (totalWidth / 2) / (tanHalfH * fillRatio));

      const restPos = new THREE.Vector3(
        mouseRef.current.x * 0.25 * (1 - dollyT),
        0.52 - mouseRef.current.y * 0.14 * (1 - dollyT),
        baseZ
      );
      const restLook = new THREE.Vector3(0, 0.44, 0);

      const midPos = new THREE.Vector3(
        iDotLocalPos.x + 0.18,
        iDotLocalPos.y + 0.08,
        1.75
      );
      const midLook = new THREE.Vector3(
        iDotLocalPos.x,
        iDotLocalPos.y,
        iDotLocalPos.z
      );

      const endPos = new THREE.Vector3(
        iDotLocalPos.x,
        iDotLocalPos.y,
        iDotLocalPos.z + sphereRadius + 0.09
      );

      if (dollyT < 1) {
        const t1 = smoothstep(0.0, 0.65, dollyT);
        const t2 = smoothstep(0.35, 1.0, dollyT);
        currentCamPos.lerpVectors(restPos, midPos, t1);
        currentCamPos.lerp(endPos, t2 * sphereZoomT);
        targetLookAt.lerpVectors(restLook, midLook, smoothstep(0.0, 0.5, dollyT));
      } else {
        currentCamPos.lerpVectors(midPos, endPos, sphereZoomT);
        targetLookAt.copy(midLook);
      }

      sphereMaterial.emissiveIntensity = lerp(0.05, 0.95, sphereZoomT);

      camera.position.copy(currentCamPos);
      camera.lookAt(targetLookAt);

      const hudVis = smoothstep(0.58, 0.64, p) * (1 - smoothstep(0.71, 0.77, p));
      const hudSlide = prefersReducedMotion ? 1 : smoothstep(0.58, 0.64, p);
      if (hudStatsRef.current) {
        hudStatsRef.current.style.opacity = String(hudVis);
        hudStatsRef.current.style.transform = `translate3d(0, ${(1 - hudSlide) * 14}px, 0)`;
      }
      if (portalFadeRef.current) {
        portalFadeRef.current.style.opacity = String(portalFillT);
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      disposableGeometries.forEach((g) => g.dispose());
      letterMaterial.dispose();
      reflectionMaterial.dispose();
      sphereMaterial.dispose();
      floorMat.dispose();
      skyMat.dispose();
      refMaskMat.dispose();
      horizonMat.dispose();
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      {/* Three.js WebGL Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle 3-Column Metrics Row over Lower Reflective Floor */}
      <div
        ref={hudStatsRef}
        style={{ opacity: 0 }}
        className="absolute bottom-10 sm:bottom-14 inset-x-0 z-10 max-w-4xl mx-auto px-6 grid grid-cols-3 gap-4 sm:gap-8 text-left sm:text-center pointer-events-none"
      >
        <div>
          <div className="text-xl sm:text-3xl font-display font-semibold text-[#F5D791]/85 tracking-tight">
            AI Video
          </div>
          <div className="text-[10px] sm:text-xs text-white/45 mt-0.5">
            Product &amp; UGC Visuals
          </div>
        </div>
        <div>
          <div className="text-xl sm:text-3xl font-display font-semibold text-[#F5D791]/85 tracking-tight">
            Brand
          </div>
          <div className="text-[10px] sm:text-xs text-white/45 mt-0.5">
            Identity &amp; Social Content
          </div>
        </div>
        <div>
          <div className="text-xl sm:text-3xl font-display font-semibold text-[#F5D791]/85 tracking-tight">
            Growth
          </div>
          <div className="text-[10px] sm:text-xs text-white/45 mt-0.5">
            Paid &amp; Web Conversion
          </div>
        </div>
      </div>

      {/* Seamless Dark Obsidian Portal Fill Overlay (matches Studio section in HomePage.jsx) */}
      <div
        ref={portalFadeRef}
        style={{
          opacity: 0,
          backgroundImage:
            'radial-gradient(ellipse 65% 50% at 50% 45%, rgba(198, 148, 64, 0.12) 0%, rgba(7, 7, 9, 0) 75%)',
        }}
        className="absolute inset-0 z-20 bg-[#070709] pointer-events-none"
      />
    </div>
  );
}
