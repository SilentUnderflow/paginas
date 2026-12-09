const header = document.getElementById('header');
window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 40));

gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.reveal').forEach((el) => {
  gsap.to(el, {
    opacity: 1, y: 0, duration: 1, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' }
  });
});

document.querySelectorAll('.stat strong').forEach((el) => {
  const target = +el.dataset.count;
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => {
      gsap.to(el, {
        innerText: target, duration: 1.6, ease: 'power2.out', snap: { innerText: 1 },
        onUpdate: function () { el.textContent = Math.floor(el.innerText) + (target >= 100 && target < 1000 ? '%' : ''); }
      });
    }
  });
});

// ---------- three.js organic distorted sphere ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function simpleNoise(x, y, z, t) {
  return Math.sin(x * 1.6 + t) * Math.cos(y * 1.3 + t * .8) * Math.sin(z * 1.1 + t * .6);
}

function buildOrganicSphere(canvasId, radius, color, wireOpacity, xOffset) {
  xOffset = xOffset || 0;
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
  camera.position.set(0, 0, radius * 3.1);

  const geometry = new THREE.IcosahedronGeometry(radius, 5);
  const basePositions = geometry.attributes.position.array.slice();

  const material = new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity: wireOpacity });
  const mesh = new THREE.Mesh(geometry, material);
  const sceneGroup = new THREE.Group();
  sceneGroup.position.x = xOffset;
  sceneGroup.add(mesh);
  scene.add(sceneGroup);

  // soft glow particles around the sphere
  const particleGeo = new THREE.BufferGeometry();
  const pCount = 260;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    const r = radius * (1.4 + Math.random() * 0.9);
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    pPos[i*3] = r * Math.sin(phi) * Math.cos(theta);
    pPos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
    pPos[i*3+2] = r * Math.cos(phi);
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({ color, size: radius * 0.012, transparent: true, opacity: wireOpacity * 0.8, blending: THREE.AdditiveBlending, depthWrite: false });
  const particles = new THREE.Points(particleGeo, particleMat);
  sceneGroup.add(particles);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  function resize() {
    const w = canvas.clientWidth || canvas.parentElement.clientWidth;
    const h = canvas.clientHeight || canvas.parentElement.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);

  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const posAttr = geometry.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const ix = i * 3;
      const bx = basePositions[ix], by = basePositions[ix+1], bz = basePositions[ix+2];
      const n = simpleNoise(bx * 0.06, by * 0.06, bz * 0.06, t * 0.6);
      const scale = 1 + n * 0.09;
      posAttr.array[ix] = bx * scale;
      posAttr.array[ix+1] = by * scale;
      posAttr.array[ix+2] = bz * scale;
    }
    posAttr.needsUpdate = true;

    mesh.rotation.y = t * 0.08 + mouseX * 0.2;
    mesh.rotation.x = Math.sin(t * 0.15) * 0.1 + mouseY * 0.1;
    particles.rotation.y = -t * 0.04;
    particles.rotation.x = mesh.rotation.x;

    renderer.render(scene, camera);
  }

  if (!reduceMotion) animate(); else renderer.render(scene, camera);
}

buildOrganicSphere('heroCanvas', 12, 0x0f7c6c, 0.45, 15);
buildOrganicSphere('ctaCanvas', 14, 0xffffff, 0.35, 0);
