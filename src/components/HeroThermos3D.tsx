import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RotateCcw, Play, Pause, Move3d } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/products';

const MODEL_URL = `${import.meta.env.BASE_URL}models/floral-thermos.glb`;

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const center = size / 2;
    const grad = ctx.createRadialGradient(center, center, size * 0.04, center, center, size * 0.48);
    grad.addColorStop(0, 'rgba(30, 29, 26, 0.34)');
    grad.addColorStop(0.45, 'rgba(30, 29, 26, 0.14)');
    grad.addColorStop(1, 'rgba(30, 29, 26, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    if (mesh.material) {
      const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      for (const mat of mats) {
        const std = mat as THREE.MeshStandardMaterial;
        std.map?.dispose();
        std.normalMap?.dispose();
        std.roughnessMap?.dispose();
        std.metalnessMap?.dispose();
        std.aoMap?.dispose();
        std.emissiveMap?.dispose();
        mat.dispose();
      }
    }
  });
}

export const HeroThermos3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const resetViewFnRef = useRef<(() => void) | null>(null);
  const autoRotateRef = useRef<boolean>(true);
  const isSoftwareGlRef = useRef<boolean>(false);
  const requestRenderFnRef = useRef<(() => void) | null>(null);

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadProgress, setLoadProgress] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isAutoRotate, setIsAutoRotate] = useState<boolean>(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    isSoftwareGlRef.current = isSoftwareGl;
    if (isSoftwareGl) {
      autoRotateRef.current = false;
      setIsAutoRotate(false);
    }

    let width = Math.max(container.clientWidth, 300);
    let height = Math.max(container.clientHeight, 360);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#F3EFEA');
    scene.fog = new THREE.Fog('#F3EFEA', 8, 18);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 40);
    const defaultCamPos = new THREE.Vector3(0.45, 1.55, 3.85);
    const defaultTarget = new THREE.Vector3(0, 1.12, 0);
    camera.position.copy(defaultCamPos);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setHasError(true);
      setIsLoading(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'none';
    container.appendChild(renderer.domElement);

    // Studio environment map via RoomEnvironment
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // Warm/cool 3-point studio lighting
    const hemiLight = new THREE.HemisphereLight(0xfdfbf7, 0xd8cec2, 0.95);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.65);
    keyLight.position.set(3.2, 5.0, 4.0);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    const d = 2.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf0f4f8, 0.75);
    rimLight.position.set(-3.5, 3.2, -3.0);
    scene.add(rimLight);

    // Subtle matte pedestal & contact shadow
    const shadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(2.4, 2.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.002;
    scene.add(shadowPlane);

    const floorGeo = new THREE.CircleGeometry(3.2, 48);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowFloor = new THREE.Mesh(floorGeo, floorMat);
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.receiveShadow = !isSoftwareGl;
    scene.add(shadowFloor);

    // Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(defaultTarget);
    controls.enablePan = false;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 2.2;
    controls.maxDistance = 5.6;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.52;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.05;
    controls.update();

    let disposed = false;
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let resetTransitionActive = false;
    let loadedModel: THREE.Group | null = null;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const delta = Math.min(clock.getDelta(), 0.1);

        if (resetTransitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, defaultCamPos.x, 7, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, defaultCamPos.y, 7, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, defaultCamPos.z, 7, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, defaultTarget.x, 7, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, defaultTarget.y, 7, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, defaultTarget.z, 7, delta);
          if (
            camera.position.distanceToSquared(defaultCamPos) < 0.0004 &&
            controls.target.distanceToSquared(defaultTarget) < 0.0004
          ) {
            camera.position.copy(defaultCamPos);
            controls.target.copy(defaultTarget);
            resetTransitionActive = false;
          }
        }

        controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !resetTransitionActive;
        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (disposed) return;
          const keepSpinning = (!isSoftwareGl && autoRotateRef.current) || resetTransitionActive;
          if (renderDirty || keepSpinning) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    requestRenderFnRef.current = requestRender;

    const handleControlsStart = () => {
      resetTransitionActive = false;
      requestRender();
    };
    const handleControlsChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlsStart);
    controls.addEventListener('change', handleControlsChange);

    resetViewFnRef.current = () => {
      if (isSoftwareGl) {
        camera.position.copy(defaultCamPos);
        controls.target.copy(defaultTarget);
        controls.update();
        requestRender();
      } else {
        resetTransitionActive = true;
        requestRender();
      }
    };

    // Load optimized Meshopt GLB model
    const gltfLoader = new GLTFLoader();
    gltfLoader.setMeshoptDecoder(MeshoptDecoder);
    MeshoptDecoder.ready
      .then(() => {
        if (disposed) return;
        gltfLoader.load(
          MODEL_URL,
          (gltf) => {
            if (disposed) {
              disposeObject3D(gltf.scene);
              return;
            }

            const model = gltf.scene;
            const maxAniso = renderer.capabilities.getMaxAnisotropy();

            model.traverse((child) => {
              const mesh = child as THREE.Mesh;
              if (mesh.isMesh) {
                mesh.castShadow = !isSoftwareGl;
                mesh.receiveShadow = !isSoftwareGl;
                const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                for (const mat of mats) {
                  const std = mat as THREE.MeshStandardMaterial;
                  if (std && 'envMapIntensity' in std) {
                    std.envMapIntensity = 0.85;
                  }
                  if (std.map) {
                    std.map.colorSpace = THREE.SRGBColorSpace;
                    std.map.anisotropy = maxAniso;
                  }
                  if (std.normalMap) std.normalMap.anisotropy = maxAniso;
                  if (std.roughnessMap) std.roughnessMap.anisotropy = maxAniso;
                  if (std.metalnessMap) std.metalnessMap.anisotropy = maxAniso;
                }
              }
            });

            // Normalize model size & ground bottom-center at y = 0
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            const maxDim = Math.max(size.x, size.y, size.z) || 1;
            const targetHeight = 2.25;
            const scale = targetHeight / maxDim;

            model.scale.setScalar(scale);
            model.position.set(
              -center.x * scale,
              -box.min.y * scale,
              -center.z * scale
            );

            // Adjust target to vertical middle of scaled model
            const scaledBox = new THREE.Box3().setFromObject(model);
            const scaledCenter = scaledBox.getCenter(new THREE.Vector3());
            defaultTarget.set(0, scaledCenter.y, 0);
            controls.target.copy(defaultTarget);
            controls.update();

            loadedModel = model;
            scene.add(model);

            if (!isSoftwareGl) {
              renderer.compile(scene, camera);
            }

            setIsLoading(false);
            requestRender();
          },
          (xhr) => {
            if (xhr.total > 0) {
              setLoadProgress(Math.min(100, Math.round((xhr.loaded / xhr.total) * 100)));
            }
          },
          () => {
            if (!disposed) {
              setHasError(true);
              setIsLoading(false);
            }
          }
        );
      })
      .catch(() => {
        if (!disposed) {
          setHasError(true);
          setIsLoading(false);
        }
      });

    // ResizeObserver for responsive container
    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const entry = entries[0];
      if (!entry) return;
      width = Math.max(entry.contentRect.width, 280);
      height = Math.max(entry.contentRect.height, 340);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      requestRender();
    });
    resizeObserver.observe(container);

    // Initial render
    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlsStart);
      controls.removeEventListener('change', handleControlsChange);
      controls.dispose();
      if (loadedModel) {
        scene.remove(loadedModel);
        disposeObject3D(loadedModel);
      }
      shadowPlane.geometry.dispose();
      (shadowPlane.material as THREE.Material).dispose();
      shadowTex.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      envRT.dispose();
      scene.environment = null;
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleToggleAutoRotate = () => {
    if (isSoftwareGlRef.current) return;
    const next = !isAutoRotate;
    autoRotateRef.current = next;
    setIsAutoRotate(next);
    if (next) {
      requestRenderFnRef.current?.();
    }
  };

  const handleResetView = () => {
    resetViewFnRef.current?.();
  };

  if (hasError) {
    return (
      <div className="h-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E6E2D8] bg-[#F3EFEA] relative">
        <img
          src={HERO_IMAGE_URL}
          alt="햇살이 비치는 우드 데스크 위에 놓인 소미 플라워 텀블러"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className="h-full min-h-[400px] lg:min-h-[480px] rounded-2xl overflow-hidden border border-[#E6E2D8] bg-[#F3EFEA] relative select-none">
      {/* Dedicated WebGL mount container */}
      <div ref={mountRef} className="w-full h-full min-h-[400px] lg:min-h-[480px] cursor-grab active:cursor-grabbing" />

      {/* Top-Left Spec Label (Solid surface, no backdrop-blur over WebGL, no pulsating dots) */}
      <div className="absolute top-4 left-4 pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FAF8F5]/95 border border-[#E6E2D8] text-[11px] font-medium text-[#1E1D1A]">
        <Move3d className="w-3.5 h-3.5 text-[#D96B43]" />
        <span className="whitespace-nowrap">3D 플로럴 에디션 · 360° 돌려보기</span>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#F3EFEA] z-10 px-6 text-center">
          <div className="w-8 h-8 border-2 border-[#E6E2D8] border-t-[#D96B43] rounded-full animate-spin mb-3" />
          <p className="text-xs font-medium text-[#1E1D1A]">
            3D 텀블러 모델 불러오는 중{loadProgress > 0 ? ` (${loadProgress}%)` : '...'}
          </p>
          <p className="text-[11px] text-[#6E6A63] mt-1">
            잠시 후 직접 회전하고 확대해 볼 수 있어요
          </p>
        </div>
      )}

      {/* Minimal Bottom Control Dock (Zero Center Occlusion) */}
      {!isLoading && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#FAF8F5]/95 border border-[#E6E2D8] shadow-xs max-w-[92%]">
          <span className="hidden sm:inline text-[11px] text-[#6E6A63] whitespace-nowrap pr-1">
            드래그 회전 · 휠 확대
          </span>
          <span className="hidden sm:inline text-[#E6E2D8]" aria-hidden="true">
            |
          </span>
          {!isSoftwareGlRef.current && (
            <button
              type="button"
              onClick={handleToggleAutoRotate}
              className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[#1E1D1A] hover:bg-[#F3EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isAutoRotate ? (
                <>
                  <Pause className="w-3 h-3 text-[#D96B43]" />
                  <span>회전 멈춤</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-[#D96B43]" />
                  <span>자동 회전</span>
                </>
              )}
            </button>
          )}
          <button
            type="button"
            onClick={handleResetView}
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-[#1E1D1A] hover:bg-[#F3EFEA] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3 text-[#6E6A63]" />
            <span>정면 보기</span>
          </button>
        </div>
      )}
    </div>
  );
};
