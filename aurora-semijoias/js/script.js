// ===== Aurora Semijoias — three.js floating gems hero =====

function buildGemField(canvasId, gemCount, colors, xOffset, avoidY) {
  xOffset = xOffset || 0;
  avoidY = avoidY || 0;
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
  camera.position.set(0, 0, 46);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);

  const sceneGroup = new THREE.Group();
  sceneGroup.position.x = xOffset;
  scene.add(sceneGroup);

  // Lighting — warm gold key light + soft fill, since gems need light to "shimmer"
  const keyLight = new THREE.DirectionalLight(0xffdca8, 1.6);
  keyLight.position.set(12, 18, 20);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xd9b65f, 0.6);
  fillLight.position.set(-14, -8, 10);
  scene.add(fillLight);

  const ambient = new THREE.AmbientLight(0x3a2f1a, 0.8);
  scene.add(ambient);

  const gems = [];
  const geoPool = [
    new THREE.OctahedronGeometry(1, 0),
    new THREE.IcosahedronGeometry(1, 0),
    new THREE.TetrahedronGeometry(1, 0),
  ];

  for (let i = 0; i < gemCount; i++) {
    const geo = geoPool[Math.floor(Math.random() * geoPool.length)];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const material = new THREE.MeshPhongMaterial({
      color: color,
      flatShading: true,
      shininess: 120,
      specular: 0xfff2d0,
      transparent: true,
      opacity: 0.88,
    });
    const mesh = new THREE.Mesh(geo, material);
    const scale = 1.2 + Math.random() * 2.6;
    mesh.scale.setScalar(scale);

    const radius = 10 + Math.random() * 20;
    const theta = Math.random() * Math.PI * 2;
    let y = (Math.random() - 0.5) * 24;
    if (avoidY > 0) {
      // Push gems away from the vertical center band so they clear single-line centered text
      const sign = y >= 0 ? 1 : -1;
      y = sign * (avoidY + Math.abs(y));
    }
    mesh.position.set(Math.cos(theta) * radius, y, Math.sin(theta) * radius - 6);
    mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);

    mesh.userData = {
      floatSpeed: 0.2 + Math.random() * 0.35,
      floatOffset: Math.random() * Math.PI * 2,
      rotSpeedX: (Math.random() - 0.5) * 0.004,
      rotSpeedY: (Math.random() - 0.5) * 0.004,
      baseY: y,
    };

    sceneGroup.add(mesh);
    gems.push(mesh);
  }

  // Fine gold dust particles for ambience
  const dustCount = 240;
  const dustGeo = new THREE.BufferGeometry();
  const dustPositions = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPositions[i * 3] = (Math.random() - 0.5) * 70;
    dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
    dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 10;
  }
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPositions, 3));
  const dustMat = new THREE.PointsMaterial({
    color: 0xe8cf8e,
    size: 0.28,
    transparent: true,
    opacity: 0.55,
  });
  const dust = new THREE.Points(dustGeo, dustMat);
  sceneGroup.add(dust);

  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = (e.clientY / window.innerHeight) * 2 - 1;
  });

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    gems.forEach((mesh) => {
      const d = mesh.userData;
      mesh.position.y = d.baseY + Math.sin(t * d.floatSpeed + d.floatOffset) * 2.2;
      mesh.rotation.x += d.rotSpeedX * 16;
      mesh.rotation.y += d.rotSpeedY * 16;
    });

    dust.rotation.y = t * 0.02;

    sceneGroup.rotation.y += (mouseX * 0.3 - sceneGroup.rotation.y) * 0.02;
    sceneGroup.rotation.x += (mouseY * 0.15 - sceneGroup.rotation.x) * 0.02;

    renderer.render(scene, camera);
  }
  animate();

  function handleResize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', handleResize);
}

document.addEventListener('DOMContentLoaded', () => {
  buildGemField('heroCanvas', 22, [0xd9b65f, 0xb8923f, 0xf4e2b8, 0xffffff], 16, 0);
  buildGemField('ctaCanvas', 16, [0xd9b65f, 0xb8923f, 0xf4e2b8], 0, 7);

  gsap.registerPlugin(ScrollTrigger);

  // Hero entrance — set initial state BEFORE building the timeline to avoid ordering bugs
  gsap.set('.hero .eyebrow, .hero-title, .hero-sub, .hero-actions, .scroll-cue', { opacity: 0, y: 24 });

  gsap.timeline()
    .to('.hero .eyebrow', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' })
    .to('.hero-title', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, '-=.5')
    .to('.hero-sub', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=.5')
    .to('.hero-actions', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=.5')
    .to('.scroll-cue', { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }, '-=.4');

  // Generic scroll reveal for everything else tagged .reveal (outside the hero, handled above)
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.closest('.hero')) return; // hero elements already handled by the timeline above
    gsap.set(el, { opacity: 0, y: 28 });
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.9,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 88%',
        toggleActions: 'play none none reverse',
      },
    });
  });

  // Count-up stats
  document.querySelectorAll('.stat strong').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = String(target).includes('.');
    const counter = { val: 0 };
    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () => {
        gsap.to(counter, {
          val: target,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = isDecimal ? counter.val.toFixed(1) : Math.round(counter.val);
          },
        });
      },
    });
  });

  // Sticky header shrink/shadow on scroll
  const header = document.getElementById('header');
  ScrollTrigger.create({
    start: 'top -60',
    end: 99999,
    onUpdate: (self) => {
      if (self.direction === 1 && window.scrollY > 60) {
        header.style.boxShadow = '0 8px 24px rgba(43,36,32,0.08)';
      } else if (window.scrollY <= 60) {
        header.style.boxShadow = 'none';
      }
    },
  });
});
