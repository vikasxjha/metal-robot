import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  Html,
  Float,
  ContactShadows,
  Sparkles,
} from "@react-three/drei";
import { Suspense, useRef } from "react";
import gsap from "gsap";

// ...existing RobotModel code...

export default function Robot3D({ cursor }) {
  const waveFnRef = useRef();

  // Pass a callback to get the wave function from RobotModel
  const handleWave = (fn) => {
    waveFnRef.current = fn;
  };

  // Click handler: left side = right hand, right side = left hand
  const handleCanvasClick = (e) => {
    if (!waveFnRef.current) return;
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) {
      waveFnRef.current("right");
    } else {
      waveFnRef.current("left");
    }
  };

  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.2, 4], fov: 50 }}
      style={{ width: "100vw", height: "100vh" }}
      onClick={handleCanvasClick}
    >
      <color attach="background" args={["#181c20"]} />
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <Suspense fallback={<Html center>Loading...</Html>}>
        <Environment preset="city" background={false} />
        <Float floatIntensity={0.2} speed={1.2}>
          <RobotModel cursor={cursor} onWave={handleWave} />
        </Float>
        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.5}
          scale={6}
          blur={2.5}
          far={4.5}
        />
        <Sparkles count={80} scale={[4, 1, 4]} size={2} color="#00e5ff" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 2.6}
      />
    </Canvas>
  );
}
            repeat: 3,
            ease: "power1.inOut",
            onComplete: () => {
              gsap.to(armRef.current.rotation, {
                z: hand === "left" ? 0.3 : -0.3,
                duration: 0.3,
                ease: "power2.inOut",
              });
            },
          });
        },
      });
    }
  };

  if (onWave) onWave((hand) => RobotModel.wave(hand));

  return (
    <group position={[0, -1, 0]}>
      {/* Body */}
      <mesh castShadow receiveShadow position={[0, -0.7, 0]}>
        <cylinderGeometry args={[0.55, 0.7, 1.05, 40]} />
        <meshPhysicalMaterial
          color="#b0bec5"
          metalness={1}
          roughness={0.13}
          clearcoat={1}
          reflectivity={1}
          envMapIntensity={2.5}
        />
      </mesh>
      {/* Chest core */}
      <mesh position={[0, -0.3, 0.38]}>
        <sphereGeometry args={[0.13, 32, 32]} />
        <meshPhysicalMaterial
          color="#00e5ff"
          metalness={0.7}
          roughness={0.1}
          emissive="#00e5ff"
          emissiveIntensity={1.2}
          reflectivity={1}
          envMapIntensity={3}
          clearcoat={1}
          transparent
          opacity={0.85}
        />
      </mesh>
      {/* Head (large, glossy) */}
      <group ref={headRef} position={[0, 0.95, 0]}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[0.55, 48, 48]} />
          <meshPhysicalMaterial
            color="#e3eaf7"
            metalness={1}
            roughness={0.07}
            clearcoat={1}
            reflectivity={1}
            envMapIntensity={3.5}
          />
        </mesh>
        {/* Faceplate (black, glossy) */}
        <group ref={faceRef} position={[0, 0.08, 0.47]}>
          <mesh>
            <sphereGeometry args={[0.36, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.7]} />
            <meshPhysicalMaterial
              color="#181c20"
              metalness={1}
              roughness={0.15}
              clearcoat={1}
              reflectivity={1}
              envMapIntensity={2.5}
            />
          </mesh>
          {/* Eyes (big, glowing blue) */}
          <mesh ref={eyeLRef} position={[-0.19, 0.08, 0.28]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshPhysicalMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={2.2}
              metalness={0.7}
              roughness={0.1}
              reflectivity={1}
              envMapIntensity={2.5}
              clearcoat={1}
              transparent
              opacity={0.95}
            />
          </mesh>
          <mesh ref={eyeRRef} position={[0.19, 0.08, 0.28]}>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshPhysicalMaterial
              color="#00e5ff"
              emissive="#00e5ff"
              emissiveIntensity={2.2}
              metalness={0.7}
              roughness={0.1}
              reflectivity={1}
              envMapIntensity={2.5}
              clearcoat={1}
              transparent
              opacity={0.95}
            />
          </mesh>
        </group>
      </group>
      {/* Shoulders (rounded) */}
      <mesh position={[-0.48, 0.1, 0]}>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.48, 0.1, 0]}>
        <sphereGeometry args={[0.17, 24, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Arms (thick, segmented) */}
      <mesh ref={leftArmRef} position={[-0.62, -0.18, 0]} rotation={[0, 0, 0.45]}>
        <cylinderGeometry args={[0.11, 0.13, 0.62, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.62, -0.18, 0]} rotation={[0, 0, -0.45]}>
        <cylinderGeometry args={[0.11, 0.13, 0.62, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Elbow joints */}
      <mesh position={[-0.62, -0.48, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshPhysicalMaterial color="#90a4ae" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.62, -0.48, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshPhysicalMaterial color="#90a4ae" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Hands (rounded) */}
      <mesh position={[-0.62, -0.75, 0]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.62, -0.75, 0]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Hips (rounded) */}
      <mesh position={[-0.23, -1.05, 0]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.23, -1.05, 0]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Legs (thick, segmented) */}
      <mesh position={[-0.23, -1.45, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.7, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.23, -1.45, 0]}>
        <cylinderGeometry args={[0.13, 0.15, 0.7, 24]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Knees */}
      <mesh position={[-0.23, -1.8, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshPhysicalMaterial color="#90a4ae" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.23, -1.8, 0]}>
        <sphereGeometry args={[0.11, 20, 20]} />
        <meshPhysicalMaterial color="#90a4ae" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      {/* Feet (rounded) */}
      <mesh position={[-0.23, -2.05, 0.13]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
      <mesh position={[0.23, -2.05, 0.13]}>
        <sphereGeometry args={[0.16, 20, 20]} />
        <meshPhysicalMaterial color="#b0bec5" metalness={1} roughness={0.18} clearcoat={1} />
      </mesh>
    </group>
  );
}


export default function Robot3D({ cursor }) {
  const waveFnRef = useRef();

  // Pass a callback to get the wave function from RobotModel
  const handleWave = (fn) => {
    waveFnRef.current = fn;
  };

  // Click handler: left side = right hand, right side = left hand
  const handleCanvasClick = (e) => {
    if (!waveFnRef.current) return;
    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (x < rect.width / 2) {
      waveFnRef.current("right");
    } else {
      waveFnRef.current("left");
    }
  };

  return (
    <Canvas
      shadows
      camera={{ position: [0, 1.2, 4], fov: 50 }}
      style={{ width: "100vw", height: "100vh" }}
      onClick={handleCanvasClick}
    >
      <color attach="background" args={["#181c20"]} />
      <ambientLight intensity={0.7} />
      <directionalLight
        position={[5, 10, 5]}
        intensity={2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
      />
      <Suspense fallback={<Html center>Loading...</Html>}>
        <Environment preset="city" background={false} />
        <Float floatIntensity={0.2} speed={1.2}>
          <RobotModel cursor={cursor} onWave={handleWave} />
        </Float>
        <ContactShadows
          position={[0, -2, 0]}
          opacity={0.5}
          scale={6}
          blur={2.5}
          far={4.5}
        />
        <Sparkles count={80} scale={[4, 1, 4]} size={2} color="#00e5ff" />
      </Suspense>
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2.1}
        minPolarAngle={Math.PI / 2.6}
      />
    </Canvas>
  );
}
