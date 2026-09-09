import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GlobalBackground3D = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 12;

    // 3. Renderer with transparent background
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.appendChild(renderer.domElement);

    // 4. Lights for Neon Glow
    const ambientLight = new THREE.AmbientLight(0x011627, 2);
    scene.add(ambientLight);

    const cyanPointLight = new THREE.PointLight(0x00D4FF, 3, 30);
    cyanPointLight.position.set(-5, 5, 5);
    scene.add(cyanPointLight);

    const softCyanPointLight = new THREE.PointLight(0x64FFDA, 3, 30);
    softCyanPointLight.position.set(5, -5, 5);
    scene.add(softCyanPointLight);

    // 5. Group for 3D Objects
    const group = new THREE.Group();
    scene.add(group);

    // Vibrant Neon Wireframe Materials (Strict Cyan Palette)
    const cyanMaterial = new THREE.MeshBasicMaterial({
      color: 0x00D4FF,
      wireframe: true,
      transparent: true,
      opacity: 0.25,
    });

    const softCyanMaterial = new THREE.MeshBasicMaterial({
      color: 0x64FFDA,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });

    const subtleCyanMaterial = new THREE.MeshBasicMaterial({
      color: 0x00D4FF,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });

    // --- Object 1: Large Torus Knot (Top Left - Hero / About) ---
    const torusKnotGeo = new THREE.TorusKnotGeometry(1.5, 0.35, 80, 12);
    const torusKnot = new THREE.Mesh(torusKnotGeo, cyanMaterial);
    torusKnot.position.set(-6.5, 4.5, -3);
    group.add(torusKnot);

    // --- Object 2: Glowing Icosahedron (Top Right - Hero / Skills) ---
    const icoGeo = new THREE.IcosahedronGeometry(1.7, 1);
    const icoMesh = new THREE.Mesh(icoGeo, softCyanMaterial);
    icoMesh.position.set(6.5, 3.5, -4);
    group.add(icoMesh);

    // --- Object 3: Floating Octahedron (Middle Left - Skills / Projects) ---
    const octaGeo = new THREE.OctahedronGeometry(1.4, 0);
    const octaMesh = new THREE.Mesh(octaGeo, cyanMaterial);
    octaMesh.position.set(-7.5, -1.5, -2);
    group.add(octaMesh);

    // --- Object 4: Dodecahedron (Middle Right - Projects) ---
    const dodecaGeo = new THREE.DodecahedronGeometry(1.6, 0);
    const dodecaMesh = new THREE.Mesh(dodecaGeo, softCyanMaterial);
    dodecaMesh.position.set(6.8, -4.5, -3);
    group.add(dodecaMesh);

    // --- Object 5: Tetrahedron (Bottom Left - Education) ---
    const tetraGeo = new THREE.TetrahedronGeometry(1.5, 0);
    const tetraMesh = new THREE.Mesh(tetraGeo, cyanMaterial);
    tetraMesh.position.set(-6, -8, -4);
    group.add(tetraMesh);

    // --- Object 6: Secondary Torus (Bottom Right - Contact) ---
    const ring3Geo = new THREE.TorusGeometry(1.8, 0.2, 16, 50);
    const ring3Mesh = new THREE.Mesh(ring3Geo, softCyanMaterial);
    ring3Mesh.position.set(7, -12, -3);
    group.add(ring3Mesh);

    // --- Object 7: 3D Orbiting Double Rings (Center Deep) ---
    const ring1Geo = new THREE.TorusGeometry(4.0, 0.025, 16, 100);
    const ring1Mesh = new THREE.Mesh(ring1Geo, cyanMaterial);
    ring1Mesh.position.set(0, 0, -7);
    ring1Mesh.rotation.x = Math.PI / 4;
    group.add(ring1Mesh);

    const ring2Geo = new THREE.TorusGeometry(4.8, 0.02, 16, 100);
    const ring2Mesh = new THREE.Mesh(ring2Geo, softCyanMaterial);
    ring2Mesh.position.set(0, 0, -7);
    ring2Mesh.rotation.y = -Math.PI / 3;
    group.add(ring2Mesh);

    // (Floating particles and small objects removed to make the background clutter-free)

    // --- Mouse & Scroll Tracking ---
    let targetX = 0;
    let targetY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX - width / 2) * 0.0006;
      mouseY = (e.clientY - height / 2) * 0.0006;
    };

    const handleScroll = () => {
      const scrollY = window.scrollY;
      group.position.y = scrollY * 0.0035;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    // --- Animation Loop ---
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Slow Rotations & Floats
      torusKnot.rotation.x = time * 0.15;
      torusKnot.rotation.y = time * 0.2;
      torusKnot.position.y = 4.5 + Math.sin(time * 0.8) * 0.4;

      icoMesh.rotation.y = time * 0.14;
      icoMesh.rotation.z = time * 0.18;
      icoMesh.position.y = 3.5 + Math.cos(time * 0.9) * 0.35;

      octaMesh.rotation.x = time * 0.22;
      octaMesh.rotation.y = time * 0.12;
      octaMesh.position.y = -1.5 + Math.sin(time * 0.7) * 0.3;

      dodecaMesh.rotation.y = time * 0.16;
      dodecaMesh.rotation.x = time * 0.12;
      dodecaMesh.position.y = -4.5 + Math.cos(time * 0.85) * 0.4;

      tetraMesh.rotation.z = time * 0.25;
      tetraMesh.rotation.x = time * 0.15;
      tetraMesh.position.y = -8 + Math.sin(time * 0.9) * 0.35;

      ring3Mesh.rotation.x = time * 0.18;
      ring3Mesh.rotation.y = time * 0.14;

      ring1Mesh.rotation.z = time * 0.06;
      ring2Mesh.rotation.z = -time * 0.05;

      // Mouse Interpolation
      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      group.rotation.y = targetX;
      group.rotation.x = targetY;

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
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
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
};

export default GlobalBackground3D;
