import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const FuturisticNeural3D = ({ fullScreen = false }) => {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Dimensions
    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || (width * 9) / 16;

    // 1. Scene
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040209); // Deep black with purple tint
    scene.fog = new THREE.FogExp2(0x040209, 0.12);

    // 2. Camera (16:9 Aspect ratio focus)
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.appendChild(renderer.domElement);

    // 4. Background Ambient Purple Light Glow
    const bgLight = new THREE.PointLight(0x4a148c, 4, 15);
    bgLight.position.set(0, 0, -3);
    scene.add(bgLight);

    const cyanLight = new THREE.PointLight(0x00e5ff, 2.5, 12);
    cyanLight.position.set(2, 2, 2);
    scene.add(cyanLight);

    const ambientLight = new THREE.AmbientLight(0x100820, 1.5);
    scene.add(ambientLight);

    // 5. Irregular Deforming 3D Wireframe Mesh Structure
    const baseGeo = new THREE.IcosahedronGeometry(2.0, 2);
    const posAttribute = baseGeo.attributes.position;
    const vertexCount = posAttribute.count;

    // Save initial vertex coordinates for organic deformation math
    const initialPositions = new Float32Array(vertexCount * 3);
    for (let i = 0; i < vertexCount * 3; i++) {
      initialPositions[i] = posAttribute.array[i];
    }

    // Create Wireframe Line Mesh
    const wireGeo = new THREE.WireframeGeometry(baseGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x00f2fe, // Glowing cyan/teal
      transparent: true,
      opacity: 0.85,
      linewidth: 1.5,
    });
    const wireframeMesh = new THREE.LineSegments(wireGeo, wireMat);
    scene.add(wireframeMesh);

    // Semi-transparent inner faceted mesh for light reflections
    const innerFaceMat = new THREE.MeshPhysicalMaterial({
      color: 0x031828,
      emissive: 0x003d4c,
      emissiveIntensity: 0.2,
      roughness: 0.1,
      metalness: 0.9,
      transparent: true,
      opacity: 0.25,
      wireframe: false,
      side: THREE.DoubleSide,
    });
    const innerFaceMesh = new THREE.Mesh(baseGeo, innerFaceMat);
    scene.add(innerFaceMesh);

    // 6. Glowing Teal Sphere inside Mesh
    const sphereGeo = new THREE.SphereGeometry(0.16, 32, 32);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x00f5d4,
    });
    const glowingSphere = new THREE.Mesh(sphereGeo, sphereMat);
    scene.add(glowingSphere);

    // Light attached to internal sphere
    const sphereLight = new THREE.PointLight(0x00f5d4, 6, 6);
    glowingSphere.add(sphereLight);

    // Outer Soft Glow Shell on sphere
    const glowShellGeo = new THREE.SphereGeometry(0.28, 16, 16);
    const glowShellMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
    });
    const glowShell = new THREE.Mesh(glowShellGeo, glowShellMat);
    glowingSphere.add(glowShell);

    // 7. Subtle Particle Atmosphere (Floating digital nodes)
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      particlePos[i * 3] = (Math.random() - 0.5) * 14;
      particlePos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      particlePos[i * 3 + 2] = (Math.random() - 0.5) * 10;
      particleScales[i] = Math.random() * 0.03 + 0.01;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 0.045,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 8. Animation & Organic Deformation Loop
    let animationFrameId;
    let clock = new THREE.Clock();

    // Render single clean static frame (Zero Motion)
    const renderStaticFrame = () => {
      const time = 1.2; // Fixed static pose timestamp

      wireframeMesh.rotation.y = 0.5;
      wireframeMesh.rotation.x = 0.2;
      wireframeMesh.rotation.z = 0.1;
      innerFaceMesh.rotation.copy(wireframeMesh.rotation);

      const currentPos = baseGeo.attributes.position.array;
      for (let i = 0; i < vertexCount; i++) {
        const vx = initialPositions[i * 3];
        const vy = initialPositions[i * 3 + 1];
        const vz = initialPositions[i * 3 + 2];
        const dist = Math.sqrt(vx * vx + vy * vy + vz * vz);
        const wave = Math.sin(time * 1.2 + vx * 1.5 + vy * 1.2 + vz * 1.8) * 0.12;
        const factor = 1 + wave / dist;

        currentPos[i * 3] = vx * factor;
        currentPos[i * 3 + 1] = vy * factor;
        currentPos[i * 3 + 2] = vz * factor;
      }
      baseGeo.attributes.position.needsUpdate = true;
      wireframeMesh.geometry.dispose();
      wireframeMesh.geometry = new THREE.WireframeGeometry(baseGeo);

      glowingSphere.position.set(0.6, 0.4, 0.5);
      sphereLight.intensity = 5;
      glowShell.scale.setScalar(1);

      particles.rotation.y = 0.1;

      camera.position.set(0, 0, 7.5);
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    renderStaticFrame();

    // Resize listener
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || (width * 9) / 16;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderStaticFrame();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.clear();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      style={{
        width: '100%',
        position: 'relative',
        borderRadius: fullScreen ? '0' : '20px',
        overflow: 'hidden',
        boxShadow: fullScreen ? 'none' : '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(0, 242, 254, 0.15)',
        border: fullScreen ? 'none' : '1px solid rgba(0, 242, 254, 0.25)',
        aspectRatio: fullScreen ? 'unset' : '16 / 9',
        height: fullScreen ? '100vh' : 'auto',
        backgroundColor: '#040209',
      }}
    >
      <div
        ref={mountRef}
        style={{
          width: '100%',
          height: '100%',
        }}
      />
      {/* Subtle Corner Ambient Label */}
      {!fullScreen && (
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '20px',
            fontFamily: 'var(--font-mono, monospace)',
            fontSize: '0.75rem',
            color: 'rgba(0, 242, 254, 0.8)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            pointerEvents: 'none',
            background: 'rgba(4, 2, 9, 0.7)',
            padding: '4px 12px',
            borderRadius: '12px',
            border: '1px solid rgba(0, 242, 254, 0.2)',
            backdropFilter: 'blur(8px)',
          }}
        >
          3D Neural Network Animation
        </div>
      )}
    </div>
  );
};

export default FuturisticNeural3D;
