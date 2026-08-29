import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreePegboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // 1. Scene & Camera Setup
    const scene = new THREE.Scene();
    
    const width = container.clientWidth;
    const height = container.clientHeight;
    
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 1000);
    camera.position.set(0, 0, 13.5); // Câmera ajustada para o novo tamanho colossal

    // 2. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    
    container.appendChild(renderer.domElement);

    // 3. Studio Lighting (Clean Apple Style)
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xffffff, 2.0);
    mainLight.position.set(6, 8, 7);
    scene.add(mainLight);

    // Dynamic point light that will follow the mouse for interactive reflections
    const pointLight = new THREE.PointLight(0xffffff, 12.0, 14);
    pointLight.position.set(0, 0, 6);
    scene.add(pointLight);

    // 4. Main 3D Board Group (Centralizado no zero absoluto)
    const boardGroup = new THREE.Group();
    scene.add(boardGroup);

    // 5. Placa (Metal Panel) - ESCALA MASSIVA COM BORDAS 3D SUAVIZADAS (BEVEL)
    const boardWidth = 16.8; // Reduzida exatamente para retirar 2 colunas de cada lado
    const boardHeight = 7.6; // Altura mantida
    const boardThickness = 0.12;
    const boardRadius = 1.0; // Cantos gigantes e suaves

    const shape = new THREE.Shape();
    const x = -boardWidth / 2;
    const y = -boardHeight / 2;
    const w = boardWidth;
    const h = boardHeight;
    const r = boardRadius;

    // Desenhando o retângulo com cantos curvos suaves
    shape.moveTo(x + r, y);
    shape.lineTo(x + w - r, y);
    shape.quadraticCurveTo(x + w, y, x + w, y + r);
    shape.lineTo(x + w, y + h - r);
    shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    shape.lineTo(x + r, y + h);
    shape.quadraticCurveTo(x, y + h, x, y + h - r);
    shape.lineTo(x, y + r);
    shape.quadraticCurveTo(x, y, x + r, y);

    // Adicionando um bisel (bevel) 3D de alta resolução para suavizar a quina do metal
    const extrudeSettings: THREE.ExtrudeGeometryOptions = {
      depth: boardThickness,
      bevelEnabled: true,
      bevelSegments: 24,   // Alta resolução para uma borda hiper macia
      bevelSize: 0.08,     // Largura da curva da borda
      bevelThickness: 0.06 // Profundidade da curva
    };

    const geometry = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geometry.center(); 
    // Com depth = 0.12 e bevel = 0.06 (x2), o total de profundidade é 0.24.
    // Centralizado, a face frontal plana fica exatamente em Z = +0.12.

    // Material branco puro acetinado
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.5,
      roughness: 0.25,
    });
    
    const boardMesh = new THREE.Mesh(geometry, plateMaterial);
    boardGroup.add(boardMesh);

    // 6. Fake Holes Illusion via InstancedMesh
    const rows = 23; // Altura mantida
    const cols = 54; // Removidas 2 colunas da esquerda e 2 da direita (antes 58)
    const spacing = 0.30; 
    const totalHoles = rows * cols;
    
    const holeGeometry = new THREE.CylinderGeometry(0.095, 0.095, 0.03, 16);
    const holeMaterial = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.9,
    });

    const instancedHoles = new THREE.InstancedMesh(holeGeometry, holeMaterial, totalHoles);
    
    const dummy = new THREE.Object3D();
    let idx = 0;

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        // Garantindo espaçamento perfeito no centro da placa
        const hx = col * spacing - (cols * spacing) / 2 + (spacing / 2);
        const hy = row * spacing - (rows * spacing) / 2 + (spacing / 2);

        // Z = 0.122 (Logo acima da face da placa que agora está em Z=0.12 devido ao Bevel)
        dummy.position.set(hx, hy, 0.122);
        dummy.rotation.x = Math.PI / 2;
        dummy.updateMatrix();
        
        instancedHoles.setMatrixAt(idx, dummy.matrix);
        idx++;
      }
    }
    
    instancedHoles.instanceMatrix.needsUpdate = true;
    boardGroup.add(instancedHoles);

    // 7. Interactive Mouse Parallax & Dynamic Lighting
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;

      mouseX = nx * 2;
      mouseY = ny * 2;

      targetRotationX = mouseY * 0.08;
      targetRotationY = mouseX * 0.08;
    };

    window.addEventListener('mousemove', handleMouseMove);

    // 8. Animation Loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Smooth damping (lerp)
      boardGroup.rotation.y += (targetRotationY - boardGroup.rotation.y) * 0.1;
      boardGroup.rotation.x += (targetRotationX - boardGroup.rotation.x) * 0.1;

      // PointLight acompanhando o mouse suavemente
      pointLight.position.x += (mouseX * 4 - pointLight.position.x) * 0.1;
      pointLight.position.y += (-mouseY * 4 - pointLight.position.y) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize Handling
    const handleResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();

      renderer.setSize(newWidth, newHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      plateMaterial.dispose();
      holeGeometry.dispose();
      holeMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none"
    />
  );
};
