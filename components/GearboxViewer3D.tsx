"use client";

import { useEffect, useRef, useState } from "react";
import type * as THREEType from "three";

// Tooth counts measured from the CAD mesh. Both stages share one 73-tooth ring,
// and 17 + 2*28 = 73, so the sun/planet/ring geometry is consistent.
const Z_SUN = 17;
const Z_PLANET = 28;
const Z_RING = 73;
const STAGE_RATIO = 1 + Z_RING / Z_SUN; // 90/17 ≈ 5.294 per stage (ring fixed, sun in, carrier out)
const TOTAL_RATIO = STAGE_RATIO * STAGE_RATIO; // 8100/289 ≈ 28.03
const INPUT_REV_PER_SEC = 0.5; // motor speed in the animation (30 rpm)
const EDGE_THRESHOLD_DEG = 30; // faces meeting at a sharper angle than this get an edge line

type Role =
  | "motor"
  | "motorBolt"
  | "nut"
  | "housingBolt"
  | "ring"
  | "clamp"
  | "outBearing"
  | "sun1"
  | "planet1"
  | "bearing1"
  | "carrier1" // stage-1 carrier with the stage-2 sun on top (SUNGEAR2)
  | "planet2"
  | "bearing2"
  | "carrier2" // output
  | "outScrew"
  | "static";

// Housing parts stay put and can be made see-through.
const HOUSING: Role[] = ["ring", "clamp", "outBearing", "nut", "housingBolt"];

// Exploded-view offset along the gearbox axis (metres), at explode = 1.
const EXPLODE: Record<Role, number> = {
  motor: -0.03,
  motorBolt: -0.03,
  nut: -0.012,
  ring: 0,
  static: 0,
  sun1: 0.032,
  planet1: 0.032,
  bearing1: 0.032,
  carrier1: 0.043,
  planet2: 0.059,
  bearing2: 0.059,
  carrier2: 0.07,
  outScrew: 0.07,
  outBearing: 0.082,
  clamp: 0.095,
  housingBolt: 0.134,
};

function roleFromName(name: string): Role | "bearing" | "screw" | null {
  if (/NEMA/i.test(name)) return "motor";
  if (/RINGBASE/i.test(name)) return "ring";
  if (/CLAMP/i.test(name)) return "clamp";
  if (/6810/i.test(name)) return "outBearing";
  if (/SUNGEAR1/i.test(name)) return "sun1";
  if (/SUNGEAR2/i.test(name)) return "carrier1";
  if (/PLANETCARRIER/i.test(name)) return "carrier2";
  if (/PLANETGEAR1/i.test(name)) return "planet1";
  if (/PLANETGEAR2/i.test(name)) return "planet2";
  if (/625/i.test(name)) return "bearing";
  if (/nut/i.test(name)) return "nut";
  if (/screw/i.test(name)) return "screw";
  return null;
}

type Api = { setGhost: (on: boolean) => void };

export default function GearboxViewer3D({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const inRef = useRef<HTMLSpanElement>(null);
  const outRef = useRef<HTMLSpanElement>(null);
  const apiRef = useRef<Api | null>(null);

  const playingRef = useRef(true);
  const explodeRef = useRef(0);
  const dirtyRef = useRef(true);

  const [near, setNear] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">("idle");
  const [playing, setPlaying] = useState(true);
  const [ghost, setGhost] = useState(true);
  const [explode, setExplode] = useState(0);
  const [interacted, setInteracted] = useState(false);

  // Only download three.js and the model once the viewer is close to the screen.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near) return;
    const mount = mountRef.current;
    const wrap = wrapRef.current;
    if (!mount || !wrap) return;

    let disposed = false;
    let raf = 0;
    let cleanup = () => {};
    setStatus("loading");

    (async () => {
      const [THREE, { GLTFLoader }, { OrbitControls }, { MeshoptDecoder }, { RoomEnvironment }] =
        await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/controls/OrbitControls.js"),
          import("three/examples/jsm/libs/meshopt_decoder.module.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);
      if (disposed) return;

      let renderer: THREEType.WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        setStatus("error");
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setClearColor(0x000000, 0);
      // Neutral (Khronos PBR) tone mapping keeps the CAD colours true; ACES shifts orange to yellow.
      renderer.toneMapping = THREE.NeutralToneMapping;
      renderer.toneMappingExposure = 1;
      renderer.domElement.style.display = "block";
      renderer.domElement.style.width = "100%";
      renderer.domElement.style.height = "100%";
      renderer.domElement.setAttribute("aria-label", alt);
      renderer.domElement.setAttribute("role", "img");
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      const key = new THREE.DirectionalLight(0xffffff, 1.2);
      key.position.set(1, 2, 1.5);
      scene.add(key);

      const camera = new THREE.PerspectiveCamera(30, 16 / 9, 0.001, 10);

      let gltf;
      try {
        const loader = new GLTFLoader();
        loader.setMeshoptDecoder(MeshoptDecoder);
        gltf = await loader.loadAsync(src);
      } catch (err) {
        console.error("Gearbox model failed to load", err);
        if (!disposed) setStatus("error");
        renderer.dispose();
        renderer.domElement.remove();
        return;
      }
      if (disposed) {
        renderer.dispose();
        return;
      }

      const model = gltf.scene;
      const cams: THREEType.Object3D[] = [];
      model.traverse((o) => {
        if ((o as THREEType.Camera).isCamera) cams.push(o);
      });
      cams.forEach((c) => c.removeFromParent());

      // Lay the gearbox on its side so the exploded stack runs across the wide tile:
      // the model's axis (+Y) becomes screen-right, motor on the left, output on the right.
      const root = new THREE.Group();
      root.rotation.z = -Math.PI / 2;
      root.add(model);
      scene.add(root);

      // --- Identify parts ------------------------------------------------------------
      const json = gltf.parser.json as { nodes: { name?: string; mesh?: number }[] };
      const meshRole = new Map<number, ReturnType<typeof roleFromName>>();
      json.nodes.forEach((n) => {
        if (n.mesh !== undefined && n.name && !meshRole.has(n.mesh)) meshRole.set(n.mesh, roleFromName(n.name));
      });

      type Part = {
        obj: THREEType.Object3D;
        role: Role;
        p0: THREEType.Vector3;
        q0: THREEType.Quaternion;
        follow?: Part; // bearings ride inside a planet
      };
      const parts: Part[] = [];
      const pending: Part[] = [];
      for (const obj of [...model.children]) {
        const idx = gltf.parser.associations.get(obj)?.nodes;
        const def = idx !== undefined ? json.nodes[idx] : undefined;
        let r = def?.mesh !== undefined ? meshRole.get(def.mesh) ?? null : null;
        const p = obj.position;
        if (r === "screw") {
          const radial = Math.hypot(p.x, p.z);
          r = radial < 0.022 && p.y > 0.03 ? "outScrew" : p.y < 0 ? "motorBolt" : "housingBolt";
        }
        const part: Part = {
          obj,
          role: r && r !== "bearing" ? (r as Role) : "static",
          p0: obj.position.clone(),
          q0: obj.quaternion.clone(),
        };
        if (r === "bearing") pending.push(part);
        parts.push(part);
      }
      // Each 625 bearing follows the planet it sits in.
      const planets = parts.filter((p) => p.role === "planet1" || p.role === "planet2");
      for (const b of pending) {
        let best: Part | undefined;
        let bestD = Infinity;
        for (const pl of planets) {
          const d = pl.p0.distanceTo(b.p0);
          if (d < bestD) {
            bestD = d;
            best = pl;
          }
        }
        if (best) {
          b.role = best.role === "planet1" ? "bearing1" : "bearing2";
          b.follow = best;
        }
      }

      // --- Recolour SUNGEAR2 to the gear orange ----------------------------------------
      // The model uses one palette texture, so a part's colour is set by where its UVs point.
      // Point every UV of SUNGEAR2 (the carrier1 part) at the same palette spot as sun gear 1.
      const firstMesh = (o?: THREEType.Object3D) => {
        let found: THREEType.Mesh | undefined;
        o?.traverse((c) => {
          if (!found && (c as THREEType.Mesh).isMesh) found = c as THREEType.Mesh;
        });
        return found;
      };
      const refMesh =
        firstMesh(parts.find((p) => p.role === "sun1")?.obj) ??
        firstMesh(parts.find((p) => p.role === "planet1")?.obj);
      const refUv = refMesh?.geometry.getAttribute("uv");
      if (refUv) {
        const u = refUv.getX(0);
        const v = refUv.getY(0);
        parts
          .filter((p) => p.role === "carrier1")
          .forEach((p) =>
            p.obj.traverse((c) => {
              const mesh = c as THREEType.Mesh;
              if (!mesh.isMesh) return;
              const n = mesh.geometry.getAttribute("position").count;
              const uv = new Float32Array(n * 2);
              for (let i = 0; i < n; i++) {
                uv[i * 2] = u;
                uv[i * 2 + 1] = v;
              }
              mesh.geometry = mesh.geometry.clone();
              mesh.geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
            })
          );
      }

      // --- Materials and edge lines ----------------------------------------------------
      const edgeCache = new Map<THREEType.BufferGeometry, THREEType.EdgesGeometry>();
      const solidLine = new THREE.LineBasicMaterial({ color: 0x0b0b0d, transparent: true, opacity: 0.85 });
      const housingLine = new THREE.LineBasicMaterial({ color: 0x0b0b0d, transparent: true, opacity: 0.85 });
      const ghostMats: THREEType.MeshStandardMaterial[] = [];
      const ownedMats = new Set<THREEType.Material>();

      for (const part of parts) {
        const isHousing = HOUSING.includes(part.role);
        part.obj.traverse((o) => {
          const mesh = o as THREEType.Mesh;
          if (!mesh.isMesh) return;
          let mat = mesh.material as THREEType.MeshStandardMaterial;
          if (isHousing) {
            mat = mat.clone();
            ghostMats.push(mat);
            mesh.material = mat;
          }
          // Push faces back slightly so the edge lines don't z-fight with them.
          mat.polygonOffset = true;
          mat.polygonOffsetFactor = 1;
          mat.polygonOffsetUnits = 1;
          ownedMats.add(mat);

          let edges = edgeCache.get(mesh.geometry);
          if (!edges) {
            edges = new THREE.EdgesGeometry(mesh.geometry, EDGE_THRESHOLD_DEG);
            edgeCache.set(mesh.geometry, edges);
          }
          const lines = new THREE.LineSegments(edges, isHousing ? housingLine : solidLine);
          lines.raycast = () => {};
          mesh.add(lines);
        });
      }

      const setGhostMode = (on: boolean) => {
        for (const m of ghostMats) {
          m.transparent = on;
          m.opacity = on ? 0.14 : 1;
          m.depthWrite = !on;
          m.needsUpdate = true;
        }
        housingLine.color.set(on ? 0x4a4a50 : 0x0b0b0d);
        housingLine.opacity = on ? 0.35 : 0.85;
        dirtyRef.current = true;
      };
      apiRef.current = { setGhost: setGhostMode };
      setGhostMode(ghost);

      // --- Kinematics ------------------------------------------------------------------
      const Y = new THREE.Vector3(0, 1, 0);
      const qTmp = new THREE.Quaternion();
      let theta = 0; // input (motor / sun 1) angle, radians
      let t = explodeRef.current;

      const pose = () => {
        const c1 = theta / STAGE_RATIO; // stage-1 carrier = stage-2 sun
        const c2 = c1 / STAGE_RATIO; // output carrier
        // Planet spin (absolute) from the sun-planet mesh: ω_p = ω_c − (ω_s − ω_c)·Zs/Zp
        const p1 = c1 - (theta - c1) * (Z_SUN / Z_PLANET);
        const p2 = c2 - (c1 - c2) * (Z_SUN / Z_PLANET);
        for (const part of parts) {
          const kin = part.follow ?? part;
          let orbit = 0;
          let spin = 0;
          switch (kin.role) {
            case "sun1":
              orbit = spin = theta;
              break;
            case "carrier1":
              orbit = spin = c1;
              break;
            case "carrier2":
            case "outScrew":
              orbit = spin = c2;
              break;
            case "planet1":
              orbit = c1;
              spin = p1;
              break;
            case "planet2":
              orbit = c2;
              spin = p2;
              break;
          }
          part.obj.position.copy(part.p0).applyAxisAngle(Y, orbit);
          part.obj.position.y += EXPLODE[part.role] * t;
          part.obj.quaternion.copy(qTmp.setFromAxisAngle(Y, spin)).multiply(part.q0);
        }
      };

      // --- Framing ---------------------------------------------------------------------
      const box = new THREE.Box3();
      const boxAt = (tt: number) => {
        const keep = t;
        t = tt;
        pose();
        root.updateMatrixWorld(true);
        box.setFromObject(root);
        t = keep;
        return box.clone();
      };
      const b0 = boxAt(0);
      const b1 = boxAt(1);
      pose();

      const fitDistance = (b: THREEType.Box3, aspect: number) => {
        const s = b.getSize(new THREE.Vector3());
        const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
        return Math.max(s.y / 2 / tan, s.x / 2 / (tan * aspect)) * 1.12 + s.z / 2;
      };
      const c0 = b0.getCenter(new THREE.Vector3());
      const c1v = b1.getCenter(new THREE.Vector3());
      let d0 = 1;
      let d1 = 1;
      const frameAt = (tt: number) => ({
        dist: THREE.MathUtils.lerp(d0, d1, tt),
        center: c0.clone().lerp(c1v, tt),
      });

      const controls = new OrbitControls(camera, renderer.domElement);
      controls.enableDamping = true;
      controls.dampingFactor = 0.08;
      controls.screenSpacePanning = true;
      controls.enableZoom = true;
      // Let vertical swipes keep scrolling the page on phones.
      renderer.domElement.style.touchAction = "pan-y";
      controls.addEventListener("start", () => setInteracted(true));

      const resize = () => {
        const w = mount.clientWidth || 1;
        const h = mount.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        dirtyRef.current = true;
      };
      resize();
      d0 = fitDistance(b0, camera.aspect);
      d1 = fitDistance(b1, camera.aspect);
      controls.minDistance = d0 * 0.25;
      controls.maxDistance = d1 * 3;

      const start = frameAt(t);
      const viewDir = new THREE.Vector3(0.45, 0.4, 1).normalize();
      controls.target.copy(start.center);
      camera.position.copy(start.center).addScaledVector(viewDir, start.dist);
      controls.update();

      const ro = new ResizeObserver(resize);
      ro.observe(mount);

      let visible = true;
      const vis = new IntersectionObserver((e) => {
        visible = e.some((x) => x.isIntersecting);
      });
      vis.observe(wrap);

      // --- Loop ------------------------------------------------------------------------
      const clock = new THREE.Clock();
      let lastReadout = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        const dt = Math.min(clock.getDelta(), 0.1);
        if (!visible) return;

        let dirty = controls.update() || dirtyRef.current;
        dirtyRef.current = false;

        if (playingRef.current) {
          theta += dt * Math.PI * 2 * INPUT_REV_PER_SEC;
          dirty = true;
        }

        const goal = explodeRef.current;
        if (Math.abs(goal - t) > 1e-4) {
          const next = Math.abs(goal - t) < 0.002 ? goal : t + (goal - t) * Math.min(1, dt * 7);
          // Keep the user's orbit angle and zoom, but widen/shift the view with the explode.
          const a = frameAt(t);
          const b = frameAt(next);
          const offset = camera.position.clone().sub(controls.target).multiplyScalar(b.dist / a.dist);
          controls.target.add(b.center.clone().sub(a.center));
          camera.position.copy(controls.target).add(offset);
          t = next;
          dirty = true;
        }

        if (dirty) {
          pose();
          renderer.render(scene, camera);
        }

        const now = performance.now();
        if (now - lastReadout > 120) {
          lastReadout = now;
          const inRev = theta / (Math.PI * 2);
          if (inRef.current) inRef.current.textContent = inRev.toFixed(1);
          if (outRef.current) outRef.current.textContent = (inRev / TOTAL_RATIO).toFixed(2);
        }
      };
      tick();
      setStatus("ready");

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        vis.disconnect();
        controls.dispose();
        edgeCache.forEach((g) => g.dispose());
        solidLine.dispose();
        housingLine.dispose();
        ownedMats.forEach((m) => m.dispose());
        model.traverse((o) => {
          const mesh = o as THREEType.Mesh;
          if (mesh.isMesh) mesh.geometry.dispose();
        });
        envTex.dispose();
        pmrem.dispose();
        renderer.dispose();
        renderer.domElement.remove();
        apiRef.current = null;
      };
    })().catch((err) => {
      console.error("Gearbox viewer failed", err);
      if (!disposed) setStatus("error");
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      cleanup();
    };
    // `ghost` is read once for the initial state; later changes go through apiRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [near, src, alt]);

  useEffect(() => {
    apiRef.current?.setGhost(ghost);
  }, [ghost]);

  const pill =
    "pointer-events-auto rounded-full border bg-black/60 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] backdrop-blur-sm transition-colors";
  const off = "border-white/10 text-ink-muted hover:text-ink";
  const on = "border-accent/50 text-accent";

  return (
    <div ref={wrapRef} className="absolute inset-0">
      <div ref={mountRef} className="absolute inset-0" />

      {status !== "ready" ? (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-[0.18em] text-ink-subtle">
          {status === "error" ? "Couldn't load the 3D model" : "Loading 3D model…"}
        </div>
      ) : null}

      {status === "ready" ? (
        <>
          <div className="pointer-events-none absolute right-3 top-3 rounded-lg border border-white/10 bg-black/60 px-3 py-1.5 text-right font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted backdrop-blur-sm">
            <div className="text-accent">{TOTAL_RATIO.toFixed(2)} : 1</div>
            <div className="hidden sm:block">
              In <span ref={inRef}>0.0</span> rev · Out <span ref={outRef}>0.00</span> rev
            </div>
          </div>

          {!interacted ? (
            <div className="pointer-events-none absolute bottom-12 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-black/55 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted backdrop-blur-sm sm:block">
              Drag to rotate · Scroll to zoom · Right-drag to pan
            </div>
          ) : null}

          <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              aria-pressed={playing}
              className={`${pill} ${playing ? on : off}`}
              onClick={() => {
                playingRef.current = !playing;
                setPlaying(!playing);
                setInteracted(true);
              }}
            >
              {playing ? "❚❚ Gears" : "▶ Gears"}
            </button>
            <button
              type="button"
              aria-pressed={ghost}
              className={`${pill} ${ghost ? on : off}`}
              onClick={() => {
                setGhost(!ghost);
                setInteracted(true);
              }}
            >
              {ghost ? "Housing: see-through" : "Housing: solid"}
            </button>
            <label className={`${pill} ${off} flex items-center gap-2`}>
              <span>Explode</span>
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(explode * 100)}
                onChange={(e) => {
                  const v = Number(e.target.value) / 100;
                  explodeRef.current = v;
                  setExplode(v);
                  setInteracted(true);
                }}
                aria-label="Explode the gearbox"
                className="h-1 w-20 cursor-pointer accent-accent sm:w-32"
              />
            </label>
          </div>
        </>
      ) : null}
    </div>
  );
}
