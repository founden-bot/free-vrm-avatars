import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { VRMLoaderPlugin, VRMUtils } from "@pixiv/three-vrm";

// The HTML contains all five sets of downloads, even without scripts, a GPU or a CDN.
const files = [...document.querySelectorAll("#files [data-id]")];
const faces = [...document.querySelectorAll("#face button")];
const chooser = document.getElementById("who");
const preview = document.getElementById("preview");
const stage = document.getElementById("stage"), say = document.getElementById("say");
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
stage.prepend(renderer.domElement);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
const controls = new OrbitControls(camera, renderer.domElement);
controls.enablePan = false; controls.enableZoom = false;
const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(1, 2, 3);
scene.add(sun, new THREE.AmbientLight(0xffffff, 1.6));

const loader = new GLTFLoader();
loader.register((parser) => new VRMLoaderPlugin(parser));
let vrm = null, turn = 0, face = "neutral";

function discard() {
  delete stage.dataset.shown;
  renderer.domElement.hidden = true;
  if (vrm) {
    scene.remove(vrm.scene);
    VRMUtils.deepDispose(vrm.scene);
    vrm = null;
  }
}

async function show(row) {
  const mine = ++turn;
  discard();
  const id = row.dataset.id;
  for (const other of files) other.hidden = other !== row;
  for (const b of chooser.children) b.setAttribute("aria-pressed", b.dataset.id === id);
  for (const b of faces) b.disabled = true;
  const name = row.querySelector("strong").textContent;
  renderer.domElement.setAttribute("aria-label", name);
  renderer.domElement.setAttribute("role", "img");
  say.textContent = name + " · " + stage.dataset.loading;
  stage.classList.remove("failed");
  try {
    const url = row.querySelector('a[href$=".vrm"]').href;
    const gltf = await loader.loadAsync(url);
    const next = gltf.userData.vrm;
    if (mine !== turn) { VRMUtils.deepDispose(next.scene); return; }
    vrm = next;
    VRMUtils.rotateVRM0(vrm);
    vrm.scene.traverse((o) => { o.frustumCulled = false; });
    const bone = (n) => vrm.humanoid.getNormalizedBoneNode(n);
    bone("leftUpperArm").rotation.z = -1.15 * side(); bone("rightUpperArm").rotation.z = 1.15 * side();
    // The physics took their start from before the turn and the pose: without this a skirt first swings through the legs.
    vrm.humanoid.update(); vrm.scene.updateMatrixWorld(true); vrm.springBoneManager?.reset();
    scene.add(vrm.scene);
    const h = new THREE.Box3().setFromObject(vrm.scene).max.y;
    controls.target.set(0, h * 0.5, 0);
    camera.position.set(0.5, h * 0.6, h * 2.35);

    controls.update();
    renderer.render(scene, camera);
    stage.dataset.shown = id;
    renderer.domElement.hidden = false;
    for (const b of faces) b.disabled = false;
    say.textContent = "";
  } catch {
    if (mine !== turn) return;
    discard();
    stage.classList.add("failed");
    say.textContent = name + " · " + stage.dataset.failure;
  }
}

const side = () => (vrm.meta.metaVersion === "0" ? -1 : 1);
for (const row of files) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.id = row.dataset.id;
  button.textContent = row.querySelector("strong").textContent;
  button.onclick = () => show(row);
  chooser.append(button);
}
for (const b of faces) b.onclick = () => {
  face = b.dataset.id;
  for (const choice of faces) choice.setAttribute("aria-pressed", choice === b);
};
faces[0].setAttribute("aria-pressed", "true");
renderer.domElement.addEventListener("webglcontextlost", () => {
  ++turn;
  renderer.setAnimationLoop(null);
  discard();
  preview.hidden = true;
  for (const row of files) row.hidden = false;
});
preview.hidden = false;
const size = () => {
  const { clientWidth: w, clientHeight: h } = stage;
  if (!w || !h) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
};
new ResizeObserver(size).observe(stage);
size();
let visible = true;
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(stage);
}
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
let last = performance.now();
renderer.setAnimationLoop((now) => {
  const dt = Math.min((now - last) / 1000, 0.1); last = now;
  if (!vrm || !visible) return;
  const t = now / 1000, m = vrm.expressionManager;
  if (!still) {
    vrm.humanoid.getNormalizedBoneNode("spine").rotation.y = Math.sin(t * 0.8) * 0.06;
    vrm.humanoid.getNormalizedBoneNode("head").rotation.y = Math.sin(t * 0.55) * 0.14;
    m.setValue("blink", t % 4 < 0.14 ? 1 : 0);
  }
  for (const { dataset: { id } } of faces) if (id !== "neutral") m.setValue(id, id === face ? 1 : 0);
  vrm.update(dt);
  controls.update();
  renderer.render(scene, camera);
});
show(files[0]);
