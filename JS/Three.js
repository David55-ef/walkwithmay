// Part A
// assets/js/shop-logic.js

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

const init3DViewer = () => {
  const canvas = document.getElementById("shoe-3d-viewer");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
  });

  // 1. Scene Setup
  const scene = new THREE.Scene();
  scene.background = null; // Transparent background

  // 2. Camera Setup
  const camera = new THREE.PerspectiveCamera(
    50,
    canvas.clientWidth / canvas.clientHeight,
    0.1,
    1000
  );
  camera.position.set(0, 0.5, 3);

  // 3. Lighting (Crucial for material realism)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1.5);
  directionalLight.position.set(5, 5, 5);
  scene.add(directionalLight);

  // 4. Model Loading (Assumes shoe model is in GLB/GLTF format)
  const loader = new GLTFLoader();
  loader.load(
    "assets/img/product-3d-model.glb",
    (gltf) => {
      const shoe = gltf.scene;
      scene.add(shoe);
      // Center the shoe in the view
      shoe.position.set(0, -0.5, 0);
    },
    undefined,
    (error) => {
      console.error("An error occurred loading the 3D model:", error);
      // Fallback: Display high-res 2D image carousel
    }
  );

  // 5. Animation Loop and User Controls (using orbit controls for drag/rotate)
  const animate = () => {
    requestAnimationFrame(animate);
    // Add rotation or idle animation here
    renderer.render(scene, camera);
  };

  // Handle responsiveness
  window.addEventListener("resize", () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });

  animate();
};

init3DViewer();

// Part B
// assets/js/shop-logic.js (Continued)

const aiScanButton = document.getElementById("ai-scan-btn");
const aiResultDisplay = document.getElementById("ai-result");

aiScanButton.addEventListener("click", () => {
  // 1. Simulate Accessing Camera/Measurement API
  aiScanButton.textContent = "Scanning Foot... Please wait.";
  aiResultDisplay.classList.remove("hidden");
  aiResultDisplay.textContent = "Processing data...";
  aiScanButton.disabled = true;

  // 2. Core Sizing Logic Simulation (Simulate a 3-second API call)
  setTimeout(() => {
    // In reality, this data comes from the backend
    const recommendedSize = 7.5;
    const confidence = 98; // High confidence based on 3D scan

    const resultHTML = `
            Based on your unique foot geometry, **May recommends size ${recommendedSize}**. 
            (Confidence: ${confidence}%) 
            <br>
            <span class="tip">This size accounts for arch height and toe box width.</span>
        `;

    aiResultDisplay.innerHTML = resultHTML;
    aiScanButton.textContent = "Scan Complete! Find Your Fit.";
    aiScanButton.disabled = false;

    // Dynamic UI Update: Select the recommended size in the size dropdown
    // updateSizeSelector(recommendedSize);
  }, 3000);
});
