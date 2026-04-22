let expCount = 1;
let formCount = 1;

// Pre-preenche email se veio da landing page e exibe nome no nav
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const email = params.get('email');
  if (email) document.getElementById('email').value = email;

  const s = getSessao();
  if (s) {
    document.getElementById('email').value = s.email;
    const navNome = document.getElementById('nav-nome-form');
    if (navNome) navNome.textContent = s.nome.split(' ')[0];
  }
});

// ── NAVEGAÇÃO ENTRE STEPS ──────────────────────────────────────────────────

function nextStep(current) {
  if (!validateStep(current)) return;
  goToStep(current + 1);
}

function prevStep(current) {
  goToStep(current - 1);
}

function goToStep(target) {
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('active'));
  document.getElementById('step-' + target).classList.add('active');

  document.querySelectorAll('.step-dot').forEach((dot, i) => {
    const n = i / 2 + 1; // dots are at even indexes (lines in between)
    dot.classList.remove('active', 'done');
  });

  // update indicator dots
  document.querySelectorAll('.step-dot').forEach(dot => {
    const n = parseInt(dot.dataset.step);
    dot.classList.remove('active', 'done');
    if (n === target) dot.classList.add('active');
    if (n < target) dot.classList.add('done');
  });

  // update lines
  document.querySelectorAll('.step-line').forEach((line, i) => {
    line.classList.toggle('done', i < target - 1);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ── VALIDAÇÃO ──────────────────────────────────────────────────────────────

function validateStep(step) {
  if (step === 1) {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    if (!nome) { alert('Por favor, informe seu nome completo.'); return false; }
    if (!email || !email.includes('@')) { alert('Por favor, informe um e-mail válido.'); return false; }
  }
  if (step === 4) {
    const area = document.getElementById('area').value;
    if (!area) { alert('Por favor, selecione a área de atuação.'); return false; }
  }
  return true;
}

// ── ADICIONAR / REMOVER BLOCOS ─────────────────────────────────────────────

function addExp() {
  expCount++;
  const container = document.getElementById('experiencias-container');
  const block = document.createElement('div');
  block.className = 'exp-block';
  block.dataset.index = expCount;
  block.innerHTML = `
    <div class="block-header">
      <span class="block-num">Experiência ${expCount}</span>
      <button type="button" class="btn-remove" onclick="removeBlock(this,'exp')">✕</button>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Empresa *</label>
        <input type="text" name="empresa" placeholder="Nome da empresa">
      </div>
      <div class="form-group">
        <label>Cargo *</label>
        <input type="text" name="cargo_exp" placeholder="Seu cargo">
      </div>
      <div class="form-group">
        <label>Período *</label>
        <input type="text" name="periodo" placeholder="Jan/2022 – Dez/2023">
      </div>
      <div class="form-group">
        <label>Modalidade</label>
        <select name="modalidade">
          <option>Presencial</option>
          <option>Remoto</option>
          <option>Híbrido</option>
        </select>
      </div>
      <div class="form-group full">
        <label>Atividades e conquistas *</label>
        <textarea name="atividades" rows="4" placeholder="Descreva o que você fazia e quais resultados alcançou..."></textarea>
      </div>
    </div>`;
  container.appendChild(block);
}

function addForm() {
  formCount++;
  const container = document.getElementById('formacoes-container');
  const block = document.createElement('div');
  block.className = 'form-block';
  block.dataset.index = formCount;
  block.innerHTML = `
    <div class="block-header">
      <span class="block-num">Formação ${formCount}</span>
      <button type="button" class="btn-remove" onclick="removeBlock(this,'form')">✕</button>
    </div>
    <div class="form-grid">
      <div class="form-group">
        <label>Instituição *</label>
        <input type="text" name="instituicao" placeholder="Nome da faculdade/escola">
      </div>
      <div class="form-group">
        <label>Curso *</label>
        <input type="text" name="curso" placeholder="Ex: Ciência da Computação">
      </div>
      <div class="form-group">
        <label>Nível</label>
        <select name="nivel">
          <option>Ensino Médio</option>
          <option>Técnico</option>
          <option>Graduação</option>
          <option>Pós-graduação</option>
          <option>MBA</option>
          <option>Mestrado</option>
          <option>Doutorado</option>
        </select>
      </div>
      <div class="form-group">
        <label>Período</label>
        <input type="text" name="periodo_form" placeholder="2018 – 2022">
      </div>
    </div>`;
  container.appendChild(block);
}

function removeBlock(btn, type) {
  const container = type === 'exp'
    ? document.getElementById('experiencias-container')
    : document.getElementById('formacoes-container');
  const blocks = container.querySelectorAll(type === 'exp' ? '.exp-block' : '.form-block');
  if (blocks.length <= 1) { alert('Mantenha ao menos um bloco.'); return; }
  btn.closest(type === 'exp' ? '.exp-block' : '.form-block').remove();
  renumberBlocks(type);
}

function renumberBlocks(type) {
  const selector = type === 'exp' ? '.exp-block' : '.form-block';
  const label = type === 'exp' ? 'Experiência' : 'Formação';
  document.querySelectorAll(selector).forEach((b, i) => {
    b.querySelector('.block-num').textContent = `${label} ${i + 1}`;
  });
}

// ── COLETAR DADOS ──────────────────────────────────────────────────────────

function coletarDados() {
  const dados = {
    nome: document.getElementById('nome').value.trim(),
    cargo: document.getElementById('cargo').value.trim(),
    email: document.getElementById('email').value.trim(),
    telefone: document.getElementById('telefone').value.trim(),
    cidade: document.getElementById('cidade').value.trim(),
    linkedin: document.getElementById('linkedin').value.trim(),
    resumo: document.getElementById('resumo').value.trim(),
    habilidadesTec: document.getElementById('habilidades-tec').value.trim(),
    habilidadesComp: document.getElementById('habilidades-comp').value.trim(),
    idiomas: document.getElementById('idiomas').value.trim(),
    area: document.getElementById('area').value,
    vagaDesc: document.getElementById('descricao-vaga').value.trim(),
    experiencias: [],
    formacoes: [],
  };

  document.querySelectorAll('.exp-block').forEach(block => {
    const empresa = block.querySelector('[name="empresa"]').value.trim();
    const cargo = block.querySelector('[name="cargo_exp"]').value.trim();
    if (!empresa && !cargo) return;
    dados.experiencias.push({
      empresa,
      cargo,
      periodo: block.querySelector('[name="periodo"]').value.trim(),
      modalidade: block.querySelector('[name="modalidade"]').value,
      atividades: block.querySelector('[name="atividades"]').value.trim(),
    });
  });

  document.querySelectorAll('.form-block').forEach(block => {
    const inst = block.querySelector('[name="instituicao"]').value.trim();
    const curso = block.querySelector('[name="curso"]').value.trim();
    if (!inst && !curso) return;
    dados.formacoes.push({
      instituicao: inst,
      curso,
      nivel: block.querySelector('[name="nivel"]').value,
      periodo: block.querySelector('[name="periodo_form"]').value.trim(),
    });
  });

  return dados;
}

// ── GERAR CURRÍCULO ────────────────────────────────────────────────────────

function gerarCurriculo() {
  if (!validateStep(4)) return;

  const btnText = document.getElementById('btn-gerar-text');
  const btnLoading = document.getElementById('btn-gerar-loading');
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline';

  setTimeout(() => {
    const dados = coletarDados();
    const html = montarCurriculo(dados);

    document.getElementById('curriculo-output').innerHTML = html;
    document.getElementById('form-section').style.display = 'none';
    document.getElementById('resultado-section').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });

    btnText.style.display = 'inline';
    btnLoading.style.display = 'none';

    salvarCurriculoSeLogado(dados, html);
  }, 900);
}

function montarCurriculo(d) {
  // Resumo automático
  let resumoFinal = d.resumo;
  if (!resumoFinal && d.experiencias.length > 0) {
    const primeiraExp = d.experiencias[0];
    resumoFinal = `Profissional da área de ${d.area || 'atuação'} com experiência como ${primeiraExp.cargo} na ${primeiraExp.empresa}. Busca contribuir com resultados sólidos e crescimento contínuo.`;
  }

  // Experiências
  let expHtml = '';
  d.experiencias.forEach(exp => {
    const bullets = exp.atividades
      ? '<ul>' + exp.atividades.split('\n').filter(l => l.trim()).map(l => `<li>${l.trim()}</li>`).join('') + '</ul>'
      : '';
    expHtml += `
      <div class="cv-exp-item">
        <div class="cv-exp-header">
          <span class="cv-exp-cargo">${exp.cargo}</span>
          <span class="cv-exp-periodo">${exp.periodo}${exp.modalidade ? ' · ' + exp.modalidade : ''}</span>
        </div>
        <div class="cv-exp-empresa">${exp.empresa}</div>
        <div class="cv-exp-desc">${bullets || exp.atividades}</div>
      </div>`;
  });

  // Formações
  let formHtml = '';
  d.formacoes.forEach(f => {
    formHtml += `
      <div class="cv-form-item">
        <div class="cv-form-curso">${f.nivel} em ${f.curso}</div>
        <div class="cv-form-inst">${f.instituicao}</div>
        ${f.periodo ? `<div class="cv-form-periodo">${f.periodo}</div>` : ''}
      </div>`;
  });

  // Habilidades (sidebar)
  const toTags = str => str
    ? str.split(',').map(s => s.trim()).filter(Boolean).map(s => `<span class="cv-skill-tag">${s}</span>`).join('')
    : '';

  const tecTags = toTags(d.habilidadesTec);
  const compTags = toTags(d.habilidadesComp);
  const idiomasTags = toTags(d.idiomas);

  let sidebarSkills = '';
  if (tecTags) sidebarSkills += `<div class="cv-sidebar-group"><div class="cv-sidebar-label">Técnicas</div><div class="cv-skills-col">${tecTags}</div></div>`;
  if (compTags) sidebarSkills += `<div class="cv-sidebar-group"><div class="cv-sidebar-label">Comportamentais</div><div class="cv-skills-col">${compTags}</div></div>`;
  if (idiomasTags) sidebarSkills += `<div class="cv-sidebar-group"><div class="cv-sidebar-label">Idiomas</div><div class="cv-skills-col">${idiomasTags}</div></div>`;

  // Keywords ATS (sidebar)
  let keywordsSidebar = '';
  if (d.vagaDesc) {
    const palavrasChave = extrairKeywords(d.vagaDesc);
    if (palavrasChave.length > 0) {
      keywordsSidebar = `<div class="cv-sidebar-group"><div class="cv-sidebar-label">Palavras-chave ATS</div><div class="cv-skills-col">${palavrasChave.map(k => `<span class="cv-skill-tag">${k}</span>`).join('')}</div></div>`;
    }
  }

  // Contatos (sidebar)
  let contatosSidebar = '';
  if (d.email) contatosSidebar += `<div class="cv-contact-item"><span class="cv-contact-icon">✉</span>${d.email}</div>`;
  if (d.telefone) contatosSidebar += `<div class="cv-contact-item"><span class="cv-contact-icon">📞</span>${d.telefone}</div>`;
  if (d.cidade) contatosSidebar += `<div class="cv-contact-item"><span class="cv-contact-icon">📍</span>${d.cidade}</div>`;
  if (d.linkedin) contatosSidebar += `<div class="cv-contact-item"><span class="cv-contact-icon">🔗</span>${d.linkedin}</div>`;

  return `
    <div class="cv-top-bar">
      <div class="cv-name">${d.nome}</div>
      <div class="cv-title">${d.cargo || d.area}</div>
      <div class="cv-ats-badge">✦ Otimizado para ATS · CurrículoIA</div>
    </div>
    <div class="cv-body">
      <aside class="cv-sidebar">
        ${contatosSidebar ? `<div class="cv-sidebar-section"><div class="cv-sidebar-title">Contato</div>${contatosSidebar}</div>` : ''}
        ${sidebarSkills ? `<div class="cv-sidebar-section"><div class="cv-sidebar-title">Habilidades</div>${sidebarSkills}</div>` : ''}
        ${keywordsSidebar ? `<div class="cv-sidebar-section"><div class="cv-sidebar-title">ATS</div>${keywordsSidebar}</div>` : ''}
      </aside>
      <main class="cv-main">
        ${resumoFinal ? `<div class="cv-section"><div class="cv-section-title">Perfil Profissional</div><div class="cv-resumo">${resumoFinal}</div></div>` : ''}
        ${expHtml ? `<div class="cv-section"><div class="cv-section-title">Experiência Profissional</div>${expHtml}</div>` : ''}
        ${formHtml ? `<div class="cv-section"><div class="cv-section-title">Formação Acadêmica</div>${formHtml}</div>` : ''}
      </main>
    </div>
  `;
}

function extrairKeywords(texto) {
  const stopwords = new Set(['de','da','do','em','para','com','que','uma','um','os','as','se','por','ao','na','no','e','a','o','é','são','foi','ser','ter','mais','como','mas','ou','já','não','também','sobre','entre','após','antes','durante','cada','todo','toda','todos','todas','seu','sua','seus','suas','este','esta','estes','estas','esse','essa','esses','essas','isso','aqui','lá','quando','onde','quem','qual','quais','muito','pouco','bem','mal','ainda','sempre','nunca','talvez','pode','deve','vai','vem','tem','há','fazer','feito','feita','trabalhar','trabalho','área','vaga','empresa','cargo','função','atividade','responsabilidade','requisito','diferencial','benefício','salário','regime','contrato','clt','pj']);

  const palavras = texto.toLowerCase()
    .replace(/[^a-záéíóúâêîôûãõàèìòùç\s]/g, ' ')
    .split(/\s+/)
    .filter(p => p.length > 3 && !stopwords.has(p));

  const freq = {};
  palavras.forEach(p => { freq[p] = (freq[p] || 0) + 1; });

  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([word]) => word.charAt(0).toUpperCase() + word.slice(1));
}

// ── AÇÕES DO RESULTADO ─────────────────────────────────────────────────────

function salvarCurriculoSeLogado(dados, html) {
  const sessao = getSessao();
  if (!sessao) return;
  const lista = getCurriculosUsuario(sessao.email);
  const agora = new Date();
  const data = agora.toLocaleDateString('pt-BR') + ' ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  lista.unshift({ ...dados, htmlGerado: html, dataCriacao: data });
  salvarCurriculosUsuario(sessao.email, lista);

  const aviso = document.getElementById('aviso-salvo');
  if (aviso) aviso.style.display = 'flex';
}

function voltarForm() {
  document.getElementById('resultado-section').style.display = 'none';
  document.getElementById('form-section').style.display = 'block';
  goToStep(1);
}

function imprimirCurriculo() {
  window.print();
}
