// ThreeScene.jsx
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const ThreeScene = () => {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // ==== Sizes (full container) ====
    const container = containerRef.current;
    const sizes = {
      width: container.clientWidth,
      height: container.clientHeight,
    };

    // ==== Scene, Camera, Renderer ====
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      60,
      sizes.width / sizes.height,
      0.1,
      1000
    );
    camera.position.set(0, 8, 18);

    const renderer = new THREE.WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
    });
    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x050712, 1);

    // ==== Lights ====
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(5, 10, 5);
    scene.add(dirLight);

    // ==== Wireframe Mountain Geometry ====
    const width = 20;
    const depth = 20;
    const segmentsX = 120;
    const segmentsZ = 120;

    const geometry = new THREE.PlaneGeometry(
      width,
      depth,
      segmentsX,
      segmentsZ
    );
    geometry.rotateX(-Math.PI / 2);

    const pos = geometry.attributes.position;
    const temp = new THREE.Vector3();

    for (let i = 0; i < pos.count; i++) {
      temp.fromBufferAttribute(pos, i);

      const x = temp.x;
      const z = temp.z;

      let y =
        Math.sin(x * 0.5) * 0.8 +
        Math.cos(z * 0.4) * 0.6 +
        Math.sin((x + z) * 0.35) * 0.4;

      const distFromCenter = Math.sqrt(x * x + z * z);
      const falloff = Math.max(0, 1 - distFromCenter / 12);
      y *= falloff;

      pos.setY(i, y);
    }

    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    const material = new THREE.MeshBasicMaterial({
      color: 0x66ccff, // yahan tum apna brand color use kar sakte ho
      wireframe: true,
    });

    const mountain = new THREE.Mesh(geometry, material);
    scene.add(mountain);

    scene.fog = new THREE.Fog(0x050712, 10, 40);

    // ==== Controls ====
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.45;
    controls.minDistance = 10;
    controls.maxDistance = 35;
    controls.maxPolarAngle = Math.PI / 2;

    // ==== Animation ====
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      mountain.rotation.y += 0.0008;
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    // ==== Resize ====
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;

      camera.aspect = width / height;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // ==== Cleanup ====
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);

      controls.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100vh", // chaaho to yahan custom height de sakte ho
        overflow: "hidden",
        background: "#050712",
      }}
    >
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ThreeScene;
