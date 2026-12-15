import {
  ACESFilmicToneMapping, AmbientLight, CanvasTexture, DirectionalLight,
  Group, HemisphereLight, MathUtils, Mesh, MeshBasicMaterial,
  OrthographicCamera, PlaneGeometry, Scene, Vector2, WebGLRenderer,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const stage = document.querySelector('.hero-art');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

function makeShadow() {
  const image = document.createElement('canvas');
  image.width = image.height = 128;
  const context = image.getContext('2d');
  const gradient = context.createRadialGradient(64, 64, 8, 64, 64, 63);
  gradient.addColorStop(0, 'rgba(38, 56, 34, .43)');
  gradient.addColorStop(.51, 'rgba(38, 56, 34, .28)');
  gradient.addColorStop(1, 'rgba(38, 56, 34, 0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 128, 128);
  const shadow = new Mesh(
    new PlaneGeometry(9.3, 8.5),
    new MeshBasicMaterial({ map: new CanvasTexture(image), transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.set(.5, -.06, .25);
  return shadow;
}

async function mountSculpture() {
  let renderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return;
  }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.domElement.addEventListener('webglcontextlost', () => stage.classList.remove('is-live'));

  let assembly;
  try {
    const modelURL = new URL('./threshold.glb', import.meta.url);
    assembly = (await new GLTFLoader().loadAsync(modelURL.href)).scene;
  } catch {
    renderer.dispose();
    return;
  }
  if (reducedMotion.matches) {
    renderer.dispose();
    return;
  }

  const scene = new Scene();
  scene.add(new AmbientLight(0xbec8aa, .39));
  scene.add(new HemisphereLight(0xfff5da, 0x465d39, 2.2));
  const key = new DirectionalLight(0xffedcf, 2.5);
  key.position.set(-3, 9, 7);
  scene.add(key);
  const fill = new DirectionalLight(0xe0f4da, .8);
  fill.position.set(7, 4, -6);
  scene.add(fill, makeShadow());

  const pivot = new Group();
  pivot.add(assembly);
  scene.add(pivot);
  const camera = new OrthographicCamera();
  camera.near = .1;
  camera.far = 85;
  camera.position.set(8.4, 7.5, 12.5);
  camera.lookAt(0, 2.55, 0);

  const archNames = ['First opening', 'Second opening', 'Third opening', 'Fourth opening', 'Fifth opening'];
  const archesByName = new Map();
  assembly.traverse((object) => {
    if (object.name.endsWith('opening')) {
      archesByName.set(object.name.replaceAll('_', ' '), object);
    }
  });
  const arches = archNames.map((name) => archesByName.get(name)).filter(Boolean)
    .map((object) => ({ object, height: object.position.y }));
  stage.append(renderer.domElement);
  const target = new Vector2();
  const position = new Vector2();
  const startTime = performance.now();
  const entranceDuration = 1870 + (arches.length - 1) * 110;
  let frame = 0;

  function draw(now) {
    frame = 0;
    const elapsed = now - startTime;
    if (reducedMotion.matches) {
      stage.classList.remove('is-live');
      return;
    }

    arches.forEach(({ object, height }, index) => {
      const fraction = MathUtils.clamp((elapsed - index * 110) / 1580, 0, 1);
      object.position.y = height + (1 - MathUtils.smootherstep(fraction, 0, 1)) * (.63 + .078 * index);
    });
    const entrance = MathUtils.smootherstep(elapsed, 0, entranceDuration);
    position.lerp(target, .14);
    pivot.rotation.y = -.30 * (1 - entrance) + .17 * position.x;
    camera.position.y = 7.5 + 1.1 * position.y;
    camera.lookAt(0, 2.55, 0);
    renderer.render(scene, camera);
    stage.classList.add('is-live');

    if (elapsed < entranceDuration || position.distanceTo(target) > .001) {
      schedule();
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  function resize() {
    const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
    const height = Math.max(8.5, 7.8 / aspect);
    camera.left = -height * aspect / 2;
    camera.right = height * aspect / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(stage.clientWidth, stage.clientHeight, false);
    schedule();
  }

  new ResizeObserver(resize).observe(stage);
  reducedMotion.addEventListener('change', schedule);
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    stage.addEventListener('pointermove', (event) => {
      const bounds = stage.getBoundingClientRect();
      target.set(
        (event.clientX - bounds.left) / bounds.width * 2 - 1,
        (event.clientY - bounds.top) / bounds.height * 2 - 1,
      );
      schedule();
    });
    stage.addEventListener('pointerleave', () => {
      target.set(0, 0);
      schedule();
    });
  }
}

if (stage && !reducedMotion.matches && !navigator.connection?.saveData) {
  mountSculpture();
}
