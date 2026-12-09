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
        onUpdate: function () { el.textContent = Math.floor(el.innerText); }
      });
    }
  });
});

// ---------- three.js elegant wireframe columns ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buildColumns(canvasId, columnCount, color, opacity, spread, xOffset) {
  xOffset = xOffset || 0;
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
  camera.position.set(0, 4, 62);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  for (let i = 0; i < columnCount; i++) {
    const radius = 1.1 + Math.random() * 0.6;
    const height = 26 + Math.random() * 10;
    const geo = new THREE.CylinderGeometry(radius, radius * 1.15, height, 14, 4, true);
    const edges = new THREE.EdgesGeometry(geo);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: opacity * (0.45 + Math.random() * 0.55) });
    const column = new THREE.LineSegments(edges, mat);
    // spread columns across a half-circle facing the camera, kept to the right of center
    const angle = -Math.PI / 2 + (i / Math.max(columnCount - 1, 1)) * Math.PI;
    const r = spread * (0.5 + Math.random() * 0.6);
    column.position.set(xOffset + Math.cos(angle) * r * 0.55, 0, Math.sin(angle) * r - spread * 0.3);
    group.add(column);
  }
  scene.add(group);

  const particleGeo = new THREE.BufferGeometry();
  const pCount = 150;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i*3] = (Math.random() - 0.5) * spread * 2.2;
    pPos[i*3+1] = (Math.random() - 0.5) * 40;
    pPos[i*3+2] = (Math.random() - 0.5) * spread * 1.6;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0xd9bf7e, size: 0.3, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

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
    group.rotation.y = t * 0.035 + mouseX * 0.1;
    particles.rotation.y = -t * 0.015;
    camera.position.x += (mouseX * 5 - camera.position.x) * 0.02;
    camera.position.y += (4 - mouseY * 3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  if (!reduceMotion) animate(); else renderer.render(scene, camera);
}

buildColumns('heroCanvas', 9, 0xbfa05a, 0.6, 32, 16);
buildColumns('ctaCanvas', 7, 0xd9bf7e, 0.4, 24, 0);
