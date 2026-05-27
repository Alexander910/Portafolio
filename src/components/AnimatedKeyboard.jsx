import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PresentationControls, Text } from '@react-three/drei';
import * as THREE from 'three';

const Key = ({ position, name, color }) => {
  const mesh = useRef();
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!mesh.current) return;
    const targetY = hovered ? 0.15 : 0;
    mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, targetY, 0.15);
  });

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[0.85, 0.4, 0.85]} />
        <meshStandardMaterial 
          color={hovered ? color : "#ffffff"} 
          emissive={hovered ? color : "#ffffff"}
          emissiveIntensity={hovered ? 0.5 : 0.1}
          metalness={0.1}
          roughness={0.5}
        />
        <Text
          position={[0, 0.21, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          fontSize={0.2}
          color={hovered ? "white" : "#333"}
        >
          {name}
        </Text>
      </mesh>
    </group>
  );
};

const AnimatedKeyboard = () => {
  const techStack = [
    { name: 'JS', color: '#f7df1e' }, { name: 'TS', color: '#3178c6' }, { name: 'PY', color: '#3776ab' },
    { name: 'React', color: '#61dafb' }, { name: 'Node', color: '#339933' }, { name: 'HTML', color: '#e34f26' },
    { name: 'CSS', color: '#1572b6' }, { name: 'Git', color: '#f05032' }, { name: 'Docker', color: '#2496ed' }
  ];

  return (
    <div style={{ width: '100%', height: '480px', position: 'relative', cursor: 'grab' }}>
      <Canvas camera={{ position: [0, 6, 9], fov: 35 }} dpr={[1, 2]}>
        <color attach="background" args={['#0B0F19']} />
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <spotLight position={[-10, 10, 10]} angle={0.2} penumbra={1} intensity={3} />
        
        <PresentationControls
          global
          config={{ mass: 1, tension: 200 }}
          snap={{ mass: 2, tension: 400 }}
          rotation={[0.4, 0.6, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <Float speed={2} rotationIntensity={0.3} floatIntensity={0.4}>
            <group>
              {/* Base Plate */}
              <mesh position={[0, -0.25, 0]}>
                <boxGeometry args={[3.6, 0.3, 3.6]} />
                <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
              </mesh>
              
              {techStack.map((tech, i) => (
                <Key 
                  key={tech.name}
                  name={tech.name}
                  color={tech.color}
                  position={[
                    (i % 3 - 1) * 1.1, 
                    0, 
                    (Math.floor(i / 3) - 1) * 1.1
                  ]}
                />
              ))}
            </group>
          </Float>
        </PresentationControls>
      </Canvas>
    </div>
  );
};

export default AnimatedKeyboard;
