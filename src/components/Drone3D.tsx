import { Suspense, useRef, useEffect } from 'react';
import type { RefObject } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Component to handle the drone model with animations
interface DroneModelProps {
  containerRef?: RefObject<HTMLDivElement>;
}

function DroneModel({ containerRef }: DroneModelProps) {
  const { scene } = useGLTF('/drone/scene.gltf');
  const droneRef = useRef<THREE.Group>(null);
  const propellersRef = useRef<(THREE.Mesh | THREE.Group | THREE.Object3D)[]>([]);
  const targetRotation = useRef({ x: 0, y: 0 });
  const isDragging = useRef(false);
  const lastMouseX = useRef(0);
  const lastMouseY = useRef(0);

  // Load and apply textures manually
  useEffect(() => {
    const textureLoader = new THREE.TextureLoader();
    
    let diffuseTexture: THREE.Texture | null = null;
    let normalTexture: THREE.Texture | null = null;
    let occlusionTexture: THREE.Texture | null = null;
    let texturesLoaded = 0;
    
    const applyTextures = () => {
      if (!droneRef.current) return;
      
      // Traverse the scene to apply textures to materials
      droneRef.current.traverse((child) => {
        // Enable shadows on all meshes
        if (child instanceof THREE.Mesh) {
          child.castShadow = true;
          child.receiveShadow = true;
        }
        
        if (child instanceof THREE.Mesh && child.material) {
          const material = child.material as any;
          
          // Handle array of materials
          const materials = Array.isArray(material) ? material : [material];
          
          materials.forEach((mat: any, index: number) => {
            // Convert to MeshStandardMaterial if needed
            if (!(mat instanceof THREE.MeshStandardMaterial)) {
              const newMat = new THREE.MeshStandardMaterial();
              if (mat.color) newMat.color.copy(mat.color);
              if (mat.roughness !== undefined) newMat.roughness = mat.roughness;
              if (mat.metalness !== undefined) newMat.metalness = mat.metalness;
              materials[index] = newMat;
              child.material = Array.isArray(material) ? materials : newMat;
            }
            
            const standardMat = materials[index] as THREE.MeshStandardMaterial;
            
            // Apply textures if loaded
            if (diffuseTexture && !standardMat.map) {
              standardMat.map = diffuseTexture;
              if (standardMat.map) {
                standardMat.map.needsUpdate = true;
              }
            }
            
            if (normalTexture && !standardMat.normalMap) {
              standardMat.normalMap = normalTexture;
              if (standardMat.normalMap) {
                standardMat.normalMap.needsUpdate = true;
                standardMat.normalScale.set(1, 1);
              }
            }
            
            if (occlusionTexture && !standardMat.aoMap) {
              standardMat.aoMap = occlusionTexture;
              if (standardMat.aoMap) {
                standardMat.aoMap.needsUpdate = true;
              }
            }
            
            // Set realistic material properties
            standardMat.roughness = 0.3;
            standardMat.metalness = 0.8;
            standardMat.envMapIntensity = 1.5;
            standardMat.flatShading = false;
            standardMat.needsUpdate = true;
            
            // Enable shadows on mesh
            child.castShadow = true;
            child.receiveShadow = true;
          });
        }
      });
      
      // Force scene update
      if (droneRef.current) {
        droneRef.current.updateMatrixWorld(true);
      }
      console.log('Textures applied to materials');
    };
    
    const checkAndApply = () => {
      texturesLoaded++;
      if (texturesLoaded >= 3 || (diffuseTexture && texturesLoaded >= 1)) {
        applyTextures();
      }
    };
    
    textureLoader.load(
      '/drone/textures/material_0_diffuse.png',
      (texture) => {
        texture.flipY = false;
        diffuseTexture = texture;
        checkAndApply();
      },
      undefined,
      (error) => {
        console.error('Error loading diffuse texture:', error);
        checkAndApply();
      }
    );
    
    textureLoader.load(
      '/drone/textures/material_0_normal.png',
      (texture) => {
        texture.flipY = false;
        normalTexture = texture;
        checkAndApply();
      },
      undefined,
      (error) => {
        console.error('Error loading normal texture:', error);
        checkAndApply();
      }
    );
    
    textureLoader.load(
      '/drone/textures/material_0_occlusion.png',
      (texture) => {
        texture.flipY = false;
        occlusionTexture = texture;
        checkAndApply();
      },
      undefined,
      (error) => {
        console.error('Error loading occlusion texture:', error);
        checkAndApply();
      }
    );
  }, [scene]);

  // Find propellers/wings in the model
  useEffect(() => {
    if (!droneRef.current) return;
    
    propellersRef.current = [];
    
    // Traverse the scene to find propellers
    // Common names: propeller, prop, wing, blade, rotor
    droneRef.current.traverse((child) => {
      const name = child.name.toLowerCase();
      if (
        name.includes('propeller') ||
        name.includes('prop') ||
        name.includes('wing') ||
        name.includes('blade') ||
        name.includes('rotor') ||
        name.includes('fan') ||
        name.includes('motor')
      ) {
        // Avoid duplicates
        if (!propellersRef.current.includes(child)) {
          propellersRef.current.push(child);
        }
      }
    });
    
    // If no propellers found by name, try to find by structure
    // (objects that are likely propellers based on position or hierarchy)
    if (propellersRef.current.length === 0) {
      droneRef.current.traverse((child) => {
        // Look for meshes that might be propellers
        if (child instanceof THREE.Mesh || child instanceof THREE.Group) {
          // Check if it's a child of a likely propeller group
          const parentName = child.parent?.name.toLowerCase() || '';
          if (
            parentName.includes('prop') ||
            parentName.includes('rotor') ||
            parentName.includes('wing') ||
            parentName.includes('motor')
          ) {
            const parent = child.parent as THREE.Object3D;
            if (parent && !propellersRef.current.includes(parent)) {
              propellersRef.current.push(parent);
            }
          }
        }
      });
    }
    
    // If still no propellers, try finding outermost groups (likely propeller groups for quadcopter)
    if (propellersRef.current.length === 0 && droneRef.current) {
      const center = new THREE.Vector3();
      droneRef.current.getWorldPosition(center);
      
      const groups: THREE.Group[] = [];
      droneRef.current.traverse((child) => {
        if (child instanceof THREE.Group && child.children.length > 0) {
          groups.push(child);
        }
      });
      
      // Find the 4 outermost groups (likely propeller groups)
      if (groups.length >= 4) {
        const groupPositions = groups.map((group) => {
          const pos = new THREE.Vector3();
          group.getWorldPosition(pos);
          return { group, pos, distance: center.distanceTo(pos) };
        });
        
        // Sort by distance and take the 4 furthest
        groupPositions.sort((a, b) => b.distance - a.distance);
        const outerGroups = groupPositions.slice(0, 4);
        
        outerGroups.forEach(({ group }) => {
          if (!propellersRef.current.includes(group)) {
            propellersRef.current.push(group);
          }
        });
      }
    }
    
    // Log found propellers for debugging
    if (propellersRef.current.length > 0) {
      console.log(`Found ${propellersRef.current.length} propellers to animate`);
      console.log('Propeller names:', propellersRef.current.map(p => p.name || 'unnamed'));
    } else {
      console.log('No propellers found. Trying alternative detection...');
      // Last resort: try to find all meshes and groups
      const allObjects: THREE.Object3D[] = [];
      droneRef.current.traverse((child) => {
        if (child instanceof THREE.Mesh || child instanceof THREE.Group) {
          allObjects.push(child);
        }
      });
      console.log(`Total objects in scene: ${allObjects.length}`);
    }
  }, [scene]);

  // Handle mouse movement for rotation
  useEffect(() => {
    const handleMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      lastMouseX.current = e.clientX;
      lastMouseY.current = e.clientY;
      if (containerRef?.current) {
        containerRef.current.style.cursor = 'grabbing';
      }
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      if (containerRef?.current) {
        containerRef.current.style.cursor = 'grab';
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        // When dragging: calculate rotation based on mouse movement delta (both X and Y)
        const deltaX = e.clientX - lastMouseX.current;
        const deltaY = e.clientY - lastMouseY.current;
        const rotationSpeed = 0.01; // Adjust this for rotation sensitivity
        targetRotation.current.y += deltaX * rotationSpeed;
        targetRotation.current.x += deltaY * rotationSpeed; // Up/down rotation when dragging
        lastMouseX.current = e.clientX;
        lastMouseY.current = e.clientY;
      } else {
        // Normal cursor follow (only left/right, no up/down)
        const x = (e.clientX / window.innerWidth) * 2 - 1;
        // Only use X for Y rotation (left/right), lock X rotation to 0
        targetRotation.current = { x: 0, y: x * 0.8 };
      }
    };

    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Floating animation, mouse rotation, and propeller rotation
  useFrame((state) => {
    if (droneRef.current) {
      // Floating up and down
      const floatOffset = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
      droneRef.current.position.y = floatOffset;
      
      // Smooth mouse rotation
      droneRef.current.rotation.y += (targetRotation.current.y - droneRef.current.rotation.y) * 0.05;
      // X rotation (up/down) - only applies when dragging, otherwise smoothly return to 0
      if (isDragging.current) {
        // When dragging, allow up/down rotation
        droneRef.current.rotation.x += (targetRotation.current.x - droneRef.current.rotation.x) * 0.05;
      } else {
        // When not dragging, smoothly return X rotation to 0 (lock up/down)
        droneRef.current.rotation.x += (0 - droneRef.current.rotation.x) * 0.05;
      }
    }

    // Rotate propellers continuously - increased speed
    propellersRef.current.forEach((propeller, index) => {
      if (propeller) {
        // Rotate on Y axis for circular rotation (like real propellers)
        // Alternate rotation direction for visual appeal
        const direction = index % 2 === 0 ? 1 : -1;
        propeller.rotation.y += 1.5 * direction; // Increased from 0.3 to 1.5 for faster rotation
      }
    });
  });

  return (
    <primitive 
      ref={droneRef} 
      object={scene} 
      scale={[3, 3, 3]} 
      position={[0, 0, 0]}
    />
  );
}

// Loading fallback
function DroneLoader() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="gray" />
    </mesh>
  );
}

// Main component
export default function Drone3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div 
      ref={containerRef}
      className="w-full h-full"
      style={{ cursor: 'grab' }}
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.2
        }}
        onCreated={(state) => {
          state.gl.setClearColor('#000000', 0);
        }}
      >
        {/* Enhanced lighting for better visibility */}
        <ambientLight intensity={1.2} />
        <directionalLight position={[10, 10, 5]} intensity={2.5} castShadow />
        <directionalLight position={[-10, -10, -5]} intensity={2.0} />
        <directionalLight position={[0, 10, 0]} intensity={1.5} />
        <pointLight position={[0, 5, 5]} intensity={1.5} />
        <pointLight position={[-5, -5, -5]} intensity={1.2} />
        <pointLight position={[5, -5, 5]} intensity={1.0} />
        
        {/* Environment for better material rendering */}
        <Environment preset="city" />
        
        <Suspense fallback={<DroneLoader />}>
          <DroneModel containerRef={containerRef} />
        </Suspense>
      </Canvas>
    </div>
  );
}

// Preload the model
useGLTF.preload('/drone/scene.gltf');
