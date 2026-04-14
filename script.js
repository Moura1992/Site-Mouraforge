// ========== TEMA ==========
const body = document.body;
const themeBtn = document.getElementById('themeToggleBtn');
const themeIcon = themeBtn.querySelector('i');

function toggleTheme() {
  body.classList.toggle('light');
  const isLight = body.classList.contains('light');
  localStorage.setItem('mouraforge-theme', isLight ? 'light' : 'dark');
  themeIcon.className = isLight ? 'fas fa-sun' : 'fas fa-moon';
}

themeBtn.addEventListener('click', toggleTheme);

const savedTheme = localStorage.getItem('mouraforge-theme');
if (savedTheme === 'light') {
  body.classList.add('light');
  themeIcon.className = 'fas fa-sun';
} else {
  themeIcon.className = 'fas fa-moon';
}

// ========== FUNDO INTRIGANTE: partículas animadas ==========
const canvasBg = document.getElementById('webglCanvas');
let ctx = canvasBg.getContext('2d');
let width, height;
let particles = [];
let mouseX = 0, mouseY = 0;

function resizeCanvas() {
  width = window.innerWidth;
  height = window.innerHeight;
  canvasBg.width = width;
  canvasBg.height = height;
  initParticles(130);
}

function initParticles(count) {
  particles = [];
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2.3 + 0.7,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.3,
      color: `hsl(${28 + Math.random() * 18}, 90%, 60%)`
    });
  }
}

function drawParticles() {
  if (!ctx) return;
  ctx.clearRect(0, 0, width, height);
  
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, 'rgba(255, 80, 0, 0.08)');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);
  
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.shadowBlur = 6;
    ctx.shadowColor = '#ff6a00';
    ctx.fill();
    
    p.x += p.vx;
    p.y += p.vy;
    if (p.x < 0) p.x = width;
    if (p.x > width) p.x = 0;
    if (p.y < 0) p.y = height;
    if (p.y > height) p.y = 0;
    
    const dx = mouseX - p.x;
    const dy = mouseY - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 100) {
      const angle = Math.atan2(dy, dx);
      const force = (100 - dist) / 600;
      p.vx -= Math.cos(angle) * force;
      p.vy -= Math.sin(angle) * force;
      const maxSpeed = 1.0;
      p.vx = Math.min(maxSpeed, Math.max(-maxSpeed, p.vx));
      p.vy = Math.min(maxSpeed, Math.max(-maxSpeed, p.vy));
    }
  });
  ctx.shadowBlur = 0;
  requestAnimationFrame(drawParticles);
}

window.addEventListener('resize', () => resizeCanvas());
window.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

resizeCanvas();
drawParticles();

// ========== TECNOLOGIAS ==========
const techList = [
  { name: "HTML5 / CSS3", icon: "fab fa-html5" },
  { name: "JavaScript (ES2024+)", icon: "fab fa-js" },
  { name: "React / Next.js", icon: "fab fa-react" },
  { name: "Node.js (APIs)", icon: "fab fa-node-js" },
  { name: "TypeScript", icon: "fas fa-code" },
  { name: "Tailwind CSS / Styled", icon: "fas fa-palette" },
  { name: "PostgreSQL / MySQL", icon: "fas fa-database" },
  { name: "MongoDB / Firebase", icon: "fas fa-cloud" },
  { name: "GraphQL / REST", icon: "fas fa-plug" },
  { name: "Git & Github Actions", icon: "fab fa-github" }
];

const techContainer = document.getElementById('techContainer');
if (techContainer) {
  techList.forEach(tech => {
    const badge = document.createElement('div');
    badge.className = 'tech-badge';
    badge.innerHTML = `<i class="${tech.icon}"></i> ${tech.name}`;
    techContainer.appendChild(badge);
  });
}

// ========== SCROLL SUAVE ==========
document.querySelectorAll('nav a, #scrollToContact, #exploreTech').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    let targetId = '';
    if(this.id === 'scrollToContact') targetId = '#contato';
    else if(this.id === 'exploreTech') targetId = '#tecnologias';
    else targetId = this.getAttribute('href');
    if(targetId && targetId !== '#') {
      const element = document.querySelector(targetId);
      if(element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ========== FORMULÁRIO ==========
const form = document.getElementById('contactForm');
const feedbackDiv = document.getElementById('formFeedback');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('userName').value.trim();
  const email = document.getElementById('userEmail').value.trim();
  const desc = document.getElementById('projectDesc').value.trim();
  
  if(!name || !email || !desc) {
    feedbackDiv.innerHTML = '<span style="color: #ff6a00;"><i class="fas fa-exclamation-triangle"></i> Preencha nome, e-mail e descrição.</span>';
    return;
  }
  if(!email.includes('@') || !email.includes('.')) {
    feedbackDiv.innerHTML = '<span style="color: #ff6a00;"><i class="fas fa-envelope"></i> E-mail inválido.</span>';
    return;
  }
  
  feedbackDiv.innerHTML = '<span style="color: #6fcf97;"><i class="fas fa-check-circle"></i> Mensagem forjada com sucesso! Entraremos em contato em breve.</span>';
  form.reset();
  setTimeout(() => { feedbackDiv.innerHTML = ''; }, 5000);
});

// ========== REVEAL NA ROLAGEM ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('section, .glass-card, .hero').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.5s ease';
  observer.observe(el);
});

setTimeout(() => {
  document.querySelectorAll('section, .glass-card, .hero').forEach(el => {
    if(el.getBoundingClientRect().top < window.innerHeight) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
}, 150);