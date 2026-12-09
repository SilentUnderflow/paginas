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
  const isDecimal = target % 1 !== 0;
  ScrollTrigger.create({
    trigger: el, start: 'top 90%', once: true,
    onEnter: () => {
      gsap.to(el, {
        innerText: target, duration: 1.6, ease: 'power2.out',
        snap: isDecimal ? {} : { innerText: 1 },
        onUpdate: function () { el.textContent = isDecimal ? (+el.innerText).toFixed(1) : Math.floor(el.innerText); }
      });
    }
  });
});

// ---------- three.js floating paw clusters ----------
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function makePaw(scale, color) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.8 });
  const padGeo = new THREE.SphereGeometry(1, 16, 16);

  const pad = new THREE.Mesh(padGeo, mat);
  pad.scale.set(1.3, 1, 0.6);
  pad.position.set(0, -0.6, 0);
  group.add(pad);

  const toePositions = [[-1.3, 0.9], [-0.5, 1.4], [0.5, 1.4], [1.3, 0.9]];
  toePositions.forEach(([x, y]) => {
    const toe = new THREE.Mesh(padGeo, mat);
    toe.scale.set(0.55, 0.55, 0.45);
    toe.position.set(x, y, 0);
    group.add(toe);
  });

  group.scale.setScalar(scale);
  return group;
}

function buildPawField(canvasId, count, colors) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 1000);
  camera.position.set(0, 0, 46);

  const paws = [];
  for (let i = 0; i < count; i++) {
    const color = colors[i % colors.length];
    const scale = 1.4 + Math.random() * 2.4;
    const paw = makePaw(scale, color);
    paw.position.set((Math.random() - 0.5) * 70, (Math.random() - 0.5) * 50, (Math.random() - 0.5) * 30 - 10);
    paw.rotation.z = Math.random() * Math.PI * 2;
    paw.userData = { speed: 0.3 + Math.random() * 0.6, phase: Math.random() * Math.PI * 2, rotSpeed: (Math.random() - 0.5) * 0.15 };
    scene.add(paw);
    paws.push(paw);
  }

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
    paws.forEach((paw) => {
      paw.position.y += Math.sin(t * paw.userData.speed + paw.userData.phase) * 0.012;
      paw.rotation.z += paw.userData.rotSpeed * 0.01;
    });
    camera.position.x += (mouseX * 4 - camera.position.x) * 0.02;
    camera.position.y += (-mouseY * 3 - camera.position.y) * 0.02;
    camera.lookAt(0, 0, 0);
    renderer.render(scene, camera);
  }

  if (!reduceMotion) animate(); else renderer.render(scene, camera);
}

buildPawField('heroCanvas', 16, [0xff8a3d, 0x2bb0a7, 0xffc078]);
buildPawField('ctaCanvas', 10, [0xffffff, 0xffe0c2]);
