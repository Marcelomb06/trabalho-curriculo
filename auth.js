// ── HELPERS ───────────────────────────────────────────────────────────────

function getUsuarios() {
  return JSON.parse(localStorage.getItem('cia_usuarios') || '[]');
}

function salvarUsuarios(lista) {
  localStorage.setItem('cia_usuarios', JSON.stringify(lista));
}

function getSessao() {
  return JSON.parse(sessionStorage.getItem('cia_sessao') || 'null');
}

function setSessao(usuario) {
  sessionStorage.setItem('cia_sessao', JSON.stringify(usuario));
}

function getCurriculosUsuario(email) {
  return JSON.parse(localStorage.getItem('cia_curriculos_' + email) || '[]');
}

function salvarCurriculosUsuario(email, lista) {
  localStorage.setItem('cia_curriculos_' + email, JSON.stringify(lista));
}

function getNext() {
  return new URLSearchParams(window.location.search).get('next') || 'dashboard.html';
}

// ── CADASTRO ───────────────────────────────────────────────────────────────

function cadastrar(e) {
  e.preventDefault();
  const nome = document.getElementById('cad-nome').value.trim();
  const email = document.getElementById('cad-email').value.trim().toLowerCase();
  const senha = document.getElementById('cad-senha').value;
  const confirma = document.getElementById('cad-confirma').value;
  const erro = document.getElementById('cad-erro');

  if (senha.length < 6) { mostrarErro(erro, 'A senha deve ter pelo menos 6 caracteres.'); return; }
  if (senha !== confirma) { mostrarErro(erro, 'As senhas não coincidem.'); return; }

  const usuarios = getUsuarios();
  if (usuarios.find(u => u.email === email)) {
    mostrarErro(erro, 'Este e-mail já está cadastrado.');
    return;
  }

  const novoUsuario = { nome, email, senha };
  usuarios.push(novoUsuario);
  salvarUsuarios(usuarios);
  setSessao({ nome, email });
  window.location.href = getNext();
}

// ── LOGIN ──────────────────────────────────────────────────────────────────

function login(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value.trim().toLowerCase();
  const senha = document.getElementById('login-senha').value;
  const erro = document.getElementById('login-erro');

  const usuario = getUsuarios().find(u => u.email === email && u.senha === senha);
  if (!usuario) { mostrarErro(erro, 'E-mail ou senha incorretos.'); return; }

  setSessao({ nome: usuario.nome, email: usuario.email });
  window.location.href = getNext();
}

// ── LOGOUT ─────────────────────────────────────────────────────────────────

function logout() {
  sessionStorage.removeItem('cia_sessao');
  window.location.href = 'index.html';
}

// ── PROTEÇÃO DE ROTA ───────────────────────────────────────────────────────

function exigirLogin() {
  const s = getSessao();
  if (!s) {
    window.location.href = 'login.html';
    return null;
  }
  return s;
}

// ── UI HELPERS ─────────────────────────────────────────────────────────────

function mostrarErro(el, msg) {
  el.textContent = msg;
  el.style.display = 'block';
}

function toggleSenha(id, btn) {
  const input = document.getElementById(id);
  if (input.type === 'password') {
    input.type = 'text';
    btn.style.opacity = '1';
  } else {
    input.type = 'password';
    btn.style.opacity = '0.5';
  }
}
