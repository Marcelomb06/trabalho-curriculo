// ── NAV DINÂMICO ───────────────────────────────────────────────────────────
(function() {
  const s = JSON.parse(sessionStorage.getItem('cia_sessao') || 'null');
  const area = document.getElementById('nav-auth-area');
  if (!area) return;

  if (s) {
    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:12px">
        <span style="font-size:14px;color:var(--muted)">${s.nome.split(' ')[0]}</span>
        <a href="dashboard.html" class="nav-cta" style="text-decoration:none">Meus currículos</a>
        <button class="nav-cta-outline" onclick="logoutIndex()">Sair</button>
      </div>`;
  } else {
    area.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px">
        <a href="login.html" class="nav-cta-outline">Entrar</a>
        <a href="cadastro.html" class="nav-cta" style="text-decoration:none">Cadastrar</a>
      </div>`;
  }
})();

function logoutIndex() {
  sessionStorage.removeItem('cia_sessao');
  window.location.reload();
}

// ── BOTÕES HERO / CTA — exige login ────────────────────────────────────────
function irParaApp() {
  const s = JSON.parse(sessionStorage.getItem('cia_sessao') || 'null');
  window.location.href = s ? 'formulario.html' : 'login.html?next=formulario.html';
}

function irParaFormulario() {
  const s = JSON.parse(sessionStorage.getItem('cia_sessao') || 'null');
  if (!s) { window.location.href = 'login.html?next=formulario.html'; return; }
  const email = document.getElementById('cta-email').value.trim();
  window.location.href = email
    ? `formulario.html?email=${encodeURIComponent(email)}`
    : 'formulario.html';
}

// ── FAQ TOGGLE ─────────────────────────────────────────────────────────────
function toggleFaq(el) {
  const item = el.parentElement;
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ── SCROLL REVEAL ──────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.querySelectorAll('.problem-card, .step, .tech-card, .testi-card').forEach(el => {
  observer.observe(el);
});

// ── NAV SCROLL EFFECT ──────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.querySelector('nav');
  nav.style.borderBottomColor = window.scrollY > 40
    ? 'rgba(255,255,255,0.1)'
    : 'rgba(255,255,255,0.07)';
});
