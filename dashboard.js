// ── INIT ───────────────────────────────────────────────────────────────────

const sessao = exigirLogin();
if (sessao) {
  document.getElementById('nav-nome-usuario').textContent = sessao.nome;
  document.getElementById('dash-saudacao').textContent = 'Olá, ' + sessao.nome.split(' ')[0] + '!';
  renderCurriculos();
}

// ── RENDER ─────────────────────────────────────────────────────────────────

function renderCurriculos() {
  const lista = getCurriculosUsuario(sessao.email);
  const grid = document.getElementById('curriculos-lista');
  const vazio = document.getElementById('curriculos-vazio');

  if (lista.length === 0) {
    grid.style.display = 'none';
    vazio.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  vazio.style.display = 'none';

  grid.innerHTML = lista.map((cv, i) => `
    <div class="curriculo-card">
      <div class="card-nome">${cv.nome}</div>
      <div class="card-cargo">${cv.cargo || cv.area || 'Profissional'}</div>
      <div class="card-meta">
        <span>📅 Criado em ${cv.dataCriacao}</span>
        <span>🏢 ${cv.experiencias?.length || 0} experiência(s)</span>
        ${cv.area ? `<span>📌 ${cv.area}</span>` : ''}
      </div>
      <div class="card-acoes">
        <button class="card-btn card-btn-ver" onclick="verCurriculo(${i})">👁 Visualizar</button>
        <button class="card-btn card-btn-del" onclick="excluirCurriculo(${i})">🗑 Excluir</button>
      </div>
    </div>
  `).join('');
}

// ── VER CURRÍCULO ──────────────────────────────────────────────────────────

function verCurriculo(index) {
  const lista = getCurriculosUsuario(sessao.email);
  const cv = lista[index];

  document.getElementById('modal-titulo-text').textContent = cv.nome + ' — ' + (cv.cargo || cv.area);
  document.getElementById('modal-curriculo-content').innerHTML = cv.htmlGerado;
  document.getElementById('modal-curriculo').style.display = 'flex';
}

function fecharModal(e) {
  if (e.target.id === 'modal-curriculo') {
    document.getElementById('modal-curriculo').style.display = 'none';
  }
}

function imprimirModal() {
  window.print();
}

// ── EXCLUIR ────────────────────────────────────────────────────────────────

function excluirCurriculo(index) {
  if (!confirm('Tem certeza que deseja excluir este currículo?')) return;
  const lista = getCurriculosUsuario(sessao.email);
  lista.splice(index, 1);
  salvarCurriculosUsuario(sessao.email, lista);
  renderCurriculos();
}
