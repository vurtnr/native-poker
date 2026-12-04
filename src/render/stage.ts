import {
  ACESFilmicToneMapping, DirectionalLight, HemisphereLight, Mesh, MeshStandardMaterial,
  OrthographicCamera, PCFShadowMap, PlaneGeometry, PointLight, Scene, Vector3, WebGLRenderer,
} from 'three';
import type { SimContext } from '../world/context';

export function createStage(host: HTMLElement, lights: SimContext['lights']) {
  const scene = new Scene();
  const renderer = new WebGLRenderer({ antialias: true, alpha: false });
  renderer.setClearColor(0x1b121a);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', '扑克俱乐部三维场景');
  host.append(renderer.domElement);

  const camera = new OrthographicCamera(-380, 380, 214, -214, 1, 1800);
  camera.position.set(520, 570, 900);
  camera.lookAt(320, 19, 171);
  camera.updateMatrixWorld();

  const ground = new Mesh(new PlaneGeometry(2800, 2800), new MeshStandardMaterial({ color: 0x251a24 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(320, -19, 180);
  ground.receiveShadow = true;
  scene.add(ground, new HemisphereLight(0xffe9d0, 0x7a435d, 1.35));

  const key = new DirectionalLight(0xffe1bd, 2.25);
  key.position.set(410, 520, 420);
  key.target.position.set(320, 0, 180);
  key.castShadow = true;
  key.shadow.mapSize.set(1536, 1536);
  Object.assign(key.shadow.camera, { left: -375, right: 375, top: 255, bottom: -255, near: 1, far: 900 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.normalBias = 0.32;
  key.shadow.bias = -0.0002;
  key.shadow.radius = 2;
  scene.add(key, key.target);

  const localLights = lights.entities.map(({ id, transform, light }) => {
    const power = light.radius ** 2 * (light.flicker === 'neon' ? 0.14 : 0.24);
    const point = new PointLight(light.color, 0, light.radius * 1.6);
    point.position.set(transform.pos.x, id === 'table-spot' ? 72 : 42, transform.pos.y);
    scene.add(point);
    return { point, light, power };
  });

  const projected = new Vector3();
  return {
    scene,
    placeLabel(label: HTMLElement, x: number, y: number, z: number) {
      projected.set(x, y, z).project(camera);
      label.style.left = `${((projected.x + 1) * 50).toFixed(2)}%`;
      label.style.top = `${((1 - projected.y) * 50).toFixed(2)}%`;
    },
    resize() {
      const width = host.clientWidth;
      const height = host.clientHeight;
      if (!width || !height) return;
      const halfHeight = Math.max(214, 380 * height / width);
      camera.top = halfHeight;
      camera.bottom = -halfHeight;
      camera.left = -halfHeight * width / height;
      camera.right = -camera.left;
      camera.updateProjectionMatrix();
      renderer.setDrawingBufferSize(width, height, Math.min(devicePixelRatio, 1.75));
    },
    render() {
      for (const { point, light, power } of localLights) point.intensity = light.intensity * power;
      renderer.render(scene, camera);
    },
  };
}
