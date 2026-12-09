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

// ---------- three.js wireframe skyline ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buildSkyline(canvasId, buildingCount, color, opacity, depth) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
  camera.position.set(18, 10, 70);
  camera.lookAt(0, 0, 0);

  const group = new THREE.Group();
  for (let i = 0; i < buildingCount; i++) {
    const w = 2 + Math.random() * 3;
    const h = 6 + Math.random() * 26;
    const d = 2 + Math.random() * 3;
    const geo = new THREE.BoxGeometry(w, h, d);
    const edges = new THREE.EdgesGeometry(geo);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: opacity * (0.5 + Math.random() * 0.5) });
    const building = new THREE.LineSegments(edges, mat);
    building.position.set(
      (Math.random() - 0.5) * 70,
      h / 2 - 12,
      (Math.random() - 0.5) * depth - depth / 2
    );
    group.add(building);
  }
  scene.add(group);

  // floating particles as ambient light specks
  const particleGeo = new THREE.BufferGeometry();
  const pCount = 160;
  const pPos = new Float32Array(pCount * 3);
  for (let i = 0; i < pCount; i++) {
    pPos[i*3] = (Math.random() - 0.5) * 90;
    pPos[i*3+1] = (Math.random() - 0.5) * 50;
    pPos[i*3+2] = (Math.random() - 0.5) * depth;
  }
  particleGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  const particleMat = new THREE.PointsMaterial({ color: 0xe3c377, size: 0.35, transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false });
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
    group.rotation.y = Math.sin(t * 0.05) * 0.1 + mouseX * 0.12;
    particles.rotation.y = -t * 0.02;
    camera.position.x += ((18 + mouseX * 6) - camera.position.x) * 0.02;
    camera.position.y += ((10 - mouseY * 4) - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  if (!reduceMotion) animate(); else renderer.render(scene, camera);
}

buildSkyline('heroCanvas', 40, 0xc9a24b, 0.55, 60);
buildSkyline('ctaCanvas', 24, 0xe3c377, 0.4, 40);
