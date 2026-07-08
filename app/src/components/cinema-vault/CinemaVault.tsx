import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";

const vertexShader = `
#define PI 3.14159265359

varying vec2 vUv;

uniform float uScrollSpeed;
uniform float uCurveStrength;
uniform float uCurveFrequency;

mat4 rotationMatrix(vec3 axis, float angle) {
  axis = normalize(axis);
  float s = sin(angle);
  float c = cos(angle);
  float oc = 1.0 - c;
  return mat4(
    oc * axis.x * axis.x + c,           oc * axis.x * axis.y - axis.z * s,  oc * axis.z * axis.x + axis.y * s,  0.0,
    oc * axis.x * axis.y + axis.z * s,  oc * axis.y * axis.y + c,           oc * axis.y * axis.z - axis.x * s,  0.0,
    oc * axis.z * axis.x - axis.y * s,  oc * axis.y * axis.z + axis.x * s,  oc * axis.z * axis.z + c,           0.0,
    0.0,                                 0.0,                                 0.0,                                 1.0
  );
}

vec3 rotate(vec3 v, vec3 axis, float angle) {
  mat4 m = rotationMatrix(axis, angle);
  return (m * vec4(v, 1.0)).xyz;
}

void main() {
  vec3 pos = position;

  vec3 worldPosition = (modelMatrix * vec4(position, 1.0)).xyz;

  float yDisplacement = uCurveStrength * cos(worldPosition.x * uCurveFrequency);
  pos.y += yDisplacement;
  pos.y -= uCurveStrength;

  float xDisplacement = -sin(uv.y * PI) * uScrollSpeed;
  pos.x += xDisplacement;

  float yDistortion = -sin(uv.x * PI) * uScrollSpeed;
  pos.y += yDistortion;

  vec3 rotactedPos = rotate(pos, vec3(0.0, 0.0, 1.0), xDisplacement * worldPosition.x);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(rotactedPos, 1.0);
  vUv = uv;
}
`;

const fragmentShader = `
varying vec2 vUv;

uniform sampler2D uTexture;
uniform vec2 uResolution;
uniform vec2 uImageResolution;

void main() {
  vec2 ratio = vec2(
    min((uResolution.x / uResolution.y) / (uImageResolution.x / uImageResolution.y), 1.0),
    min((uResolution.y / uResolution.x) / (uImageResolution.y / uImageResolution.x), 1.0)
  );

  vec2 uv = vec2(
    vUv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    vUv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );

  gl_FragColor = texture2D(uTexture, uv);
}
`;

interface CinemaVaultProps {
  videoSrc: string;
}

export default function CinemaVault({ videoSrc }: CinemaVaultProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const meshRef = useRef<THREE.Mesh | null>(null);
  const materialRef = useRef<THREE.ShaderMaterial | null>(null);
  const scrollSpeedRef = useRef({ current: 0, target: 0 });
  const rafRef = useRef<number>(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      70,
      container.offsetWidth / container.offsetHeight,
      300,
      1000
    );
    camera.position.z = 400;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    renderer.setSize(container.offsetWidth, container.offsetHeight);
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Video setup
    const video = document.createElement("video");
    video.src = videoSrc;
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.autoplay = true;
    videoRef.current = video;

    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.colorSpace = THREE.SRGBColorSpace;

    video.play().catch(() => {
      // Autoplay blocked, will try on interaction
    });

    // Material
    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexture: { value: texture },
        uResolution: { value: new THREE.Vector2(container.offsetWidth, container.offsetHeight) },
        uImageResolution: { value: new THREE.Vector2(1920, 1080) },
        uScrollSpeed: { value: 0 },
        uCurveStrength: { value: 0 },
        uCurveFrequency: { value: 0 },
      },
      transparent: true,
    });
    materialRef.current = material;

    // Mesh
    const geometry = new THREE.PlaneGeometry(1, 1, 80, 80);
    const mesh = new THREE.Mesh(geometry, material);
    meshRef.current = mesh;
    scene.add(mesh);

    // Scale mesh to fill viewport
    const fov = camera.fov * (Math.PI / 180);
    const height = 2 * Math.tan(fov / 2) * camera.position.z;
    const width = height * camera.aspect;
    mesh.scale.set(width / 1.8, height / 1.8, 1);

    // Scroll handler
    const handleWheel = (e: WheelEvent) => {
      const delta = e.deltaY * 0.001;
      scrollSpeedRef.current.target += delta;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });

    // Resize handler
    const handleResize = () => {
      if (!container || !renderer || !mesh) return;
      const w = container.offsetWidth;
      const h = container.offsetHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      material.uniforms.uResolution.value.set(w, h);

      const newFov = camera.fov * (Math.PI / 180);
      const newHeight = 2 * Math.tan(newFov / 2) * camera.position.z;
      const newWidth = newHeight * camera.aspect;
      mesh.scale.set(newWidth / 1.8, newHeight / 1.8, 1);
    };

    window.addEventListener("resize", handleResize);

    // Render loop
    const animate = () => {
      rafRef.current = requestAnimationFrame(animate);

      // Dampen scroll speed
      scrollSpeedRef.current.current = gsap.utils.interpolate(
        scrollSpeedRef.current.current,
        scrollSpeedRef.current.target,
        0.08
      );
      scrollSpeedRef.current.target *= 0.95;

      if (materialRef.current) {
        materialRef.current.uniforms.uScrollSpeed.value = scrollSpeedRef.current.current;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("resize", handleResize);
      video.pause();
      video.src = "";
      texture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [videoSrc]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "absolute",
        inset: 0,
        background: "#050505",
        cursor: "none",
      }}
    />
  );
}
