// ---------- Header scroll state ----------
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

// ---------- GSAP reveals ----------
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.reveal').forEach((el) => {
  gsap.to(el, {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      toggleActions: 'play none none reverse'
    }
  });
});

// hero content plays immediately (not scroll-triggered)
gsap.set('.hero-title .line, .hero .eyebrow, .hero-sub, .hero-actions, .scroll-cue', { opacity: 0, y: 24 });

gsap.timeline()
  .to('.hero .eyebrow', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' })
  .to('.hero-title .line', { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: .12 }, '-=.5')
  .to('.hero-sub', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, '-=.5')
  .to('.hero-actions', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, '-=.5')
  .to('.scroll-cue', { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }, '-=.4');

// ---------- Count-up stats ----------
document.querySelectorAll('.stat strong').forEach((el) => {
  const target = +el.dataset.count;
  ScrollTrigger.create({
    trigger: el,
    start: 'top 90%',
    once: true,
    onEnter: () => {
      gsap.to(el, {
        innerText: target,
        duration: 1.6,
        ease: 'power2.out',
        snap: { innerText: 1 },
        onUpdate: function () { el.textContent = Math.floor(el.innerText) + (target >= 100 ? '+' : ''); }
      });
    }
  });
});

// ---------- three.js energy particle field (hero) ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function buildParticleField(canvasId, particleCount, color, opacity) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return null;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 1000);
  camera.position.set(0, 0, 60);

  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const speeds = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 140;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 80;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;
    speeds[i] = 0.2 + Math.random() * 0.6;
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color,
    size: 0.9,
    transparent: true,
    opacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  // subtle connecting lines for a "network" energy feel
  const lineGeo = new THREE.BufferGeometry();
  const lineCount = Math.floor(particleCount / 6);
  const linePositions = new Float32Array(lineCount * 6);
  for (let i = 0; i < lineCount; i++) {
    const a = Math.floor(Math.random() * particleCount);
    const b = Math.floor(Math.random() * particleCount);
    linePositions.set([positions[a*3], positions[a*3+1], positions[a*3+2], positions[b*3], positions[b*3+1], positions[b*3+2]], i * 6);
  }
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: opacity * 0.35 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(lines);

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

  let raf;
  const clock = new THREE.Clock();
  function animate() {
    raf = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    points.rotation.y = t * 0.03 + mouseX * 0.15;
    points.rotation.x = mouseY * 0.1;
    lines.rotation.y = points.rotation.y;
    lines.rotation.x = points.rotation.x;

    const posAttr = geometry.attributes.position;
    for (let i = 0; i < particleCount; i++) {
      posAttr.array[i * 3 + 1] += Math.sin(t * speeds[i] + i) * 0.01;
    }
    posAttr.needsUpdate = true;

    renderer.render(scene, camera);
  }

  if (!reduceMotion) {
    animate();
  } else {
    renderer.render(scene, camera);
  }

  return { stop: () => cancelAnimationFrame(raf) };
}

buildParticleField('heroCanvas', 900, 0xff2d3a, 0.85);
buildParticleField('ctaCanvas', 400, 0xff5b63, 0.6);
