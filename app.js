'use strict';
/* Astral · textos de explicação (planetas, casas, aspectos) */
window.AstralTextos = {
  planet: {
    Sun: 'O Sol é o centro do mapa: sua essência, o que te dá energia e onde você veio brilhar. É o signo que as pessoas chamam de "meu signo".',
    Moon: 'A Lua fala das emoções, do que te faz sentir segura e de como você reage por instinto. Mostra também a relação com a mãe, com a casa e com o autocuidado.',
    Mercury: 'Mercúrio é a mente: como você pensa, aprende, fala e escreve. Rege conversas, estudos, contratos, pequenos deslocamentos e redes sociais.',
    Venus: 'Vênus é o amor e o prazer: como você ama, o que acha bonito e como lida com dinheiro e conforto. Mostra seu estilo nas relações e o que você valoriza.',
    Mars: 'Marte é a ação e o desejo: como você corre atrás do que quer, como lida com raiva e conflito e como usa sua energia física.',
    Jupiter: 'Júpiter é a expansão: onde você tem sorte, fé e vontade de crescer. Mostra como você busca sentido, estuda e viaja, e também onde pode exagerar.',
    Saturn: 'Saturno é o mestre exigente: mostra onde você sente limites, medo ou cobrança, mas também onde constrói algo sólido com tempo e disciplina.',
    Uranus: 'Urano é a liberdade e a mudança súbita. É um planeta lento, de geração; no seu mapa, a casa dele mostra onde você precisa ser original e onde a vida traz surpresas.',
    Neptune: 'Netuno é o sonho, a fé e a sensibilidade. Planeta de geração; pela casa, mostra onde você se inspira e se doa, e também onde pode se iludir.',
    Pluto: 'Plutão é a transformação profunda: crises, renascimentos e intensidade. Planeta de geração; pela casa, mostra onde a vida te pede para soltar e se reinventar.',
    Node: 'O Nodo Norte não é um planeta: é o ponto onde a órbita da Lua cruza o caminho do Sol. Indica a direção de crescimento, o que vale a pena desenvolver nesta vida, mesmo saindo da zona de conforto.',
    ASC: 'O Ascendente é o signo que nascia no horizonte leste na hora em que você nasceu. Mostra seu jeito espontâneo de chegar, a primeira impressão e o corpo. É a porta de entrada do mapa e o início da casa 1.',
    MC: 'O Meio do Céu é o ponto mais alto do céu na hora do nascimento. Fala de carreira, vocação, reputação e do que você quer construir no mundo. É o início da casa 10.'
  },
  house: [
    'Casa 1 (Ascendente): você mesma. Personalidade, aparência, vitalidade e o jeito de começar as coisas.',
    'Casa 2: o dinheiro que você ganha, seus bens, os talentos que geram renda e a autoestima. Mostra como você busca segurança material.',
    'Casa 3: comunicação, escrita, estudos básicos, irmãos, vizinhos, a cidade e os pequenos deslocamentos. É o dia a dia da mente.',
    'Casa 4 (Fundo do Céu): lar, família, raízes, infância e sua base emocional. Também fala de imóveis e de onde você se sente em casa.',
    'Casa 5: criatividade, prazer, romance, diversão, hobbies, filhos e tudo o que você faz por amor e expressão.',
    'Casa 6: rotina, trabalho do dia a dia, hábitos, saúde, organização e serviço. Mostra como você cuida das tarefas e do corpo.',
    'Casa 7 (Descendente): relacionamentos sérios, casamento, sócios e também rivais declarados. Mostra o que você busca e encontra no outro.',
    'Casa 8: intimidade, sexualidade, crises e transformações, heranças, dinheiro compartilhado, dívidas e investimentos.',
    'Casa 9: viagens longas, faculdade e pós, filosofia, religião, outras culturas e a busca de sentido.',
    'Casa 10 (Meio do Céu): carreira, status, reputação, metas e imagem pública. Também fala das figuras de autoridade.',
    'Casa 11: amigos, grupos, redes, causas coletivas e projetos de futuro. Mostra seus sonhos e com quem você os realiza.',
    'Casa 12: inconsciente, espiritualidade, descanso, retiro e intuição, tudo o que fica nos bastidores. Também fala de autossabotagem e de cura.'
  ],
  aspectIntro: 'Aspectos são ângulos entre dois pontos do mapa. Eles mostram como essas energias conversam: se ajudam, se tensionam ou se misturam. O orbe é a distância do ângulo exato; quanto menor, mais forte o aspecto.',
  aspect: {
    0: 'Conjunção (0°): os dois estão juntos e as energias se misturam e se intensificam. Pode ser ótima ou difícil, dependendo dos planetas envolvidos.',
    60: 'Sextil (60°): oportunidade e cooperação. Funciona bem, mas pede um pouco de iniciativa sua para render.',
    90: 'Quadratura (90°): tensão e atrito que geram movimento. É desafiadora, mas é onde mais crescemos e realizamos.',
    120: 'Trígono (120°): harmonia natural, um talento que flui sem esforço. O risco é se acomodar.',
    180: 'Oposição (180°): duas forças puxando para lados opostos. Pede equilíbrio e muitas vezes aparece através das pessoas ao seu redor.'
  },
  guide: [
    ['Planetas', 'são o QUÊ: as energias e necessidades (amar, pensar, agir…).'],
    ['Signos', 'são o COMO: o estilo com que cada planeta se expressa.'],
    ['Casas', 'são o ONDE: as áreas da vida em que essa energia aparece.'],
    ['Aspectos', 'são as CONVERSAS: como os planetas se ajudam ou se tensionam.']
  ],
  ruler: ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter']
};

const C = window.AstralCalc, T = window.AstralTextos;
const $ = x => document.getElementById(x);
const sb = window.supabase?.createClient('https://xnqhbicvmjzqxzqnatqp.supabase.co', 'sb_publishable_mVvI7bFqNltSEXdX_qjPGw_zyK8v6Q4', { auth: { storageKey: 'astral-auth-v1' } });
const esc = x => String(x ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymdOf = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => ymdOf(new Date());
const noonOf = ymd => { const [y, m, d] = ymd.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const addDays = (ymd, n) => { const d = noonOf(ymd); d.setDate(d.getDate() + n); return ymdOf(d); };
const fDay = d => d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'short' }).replace('.', '');
const fLong = d => d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const cap = x => x.charAt(0).toUpperCase() + x.slice(1);
const vs = x => String(x).replace(/([\u2600-\u26FF])/g, '$1\uFE0E');
const fTime = d => d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
const MONTHS = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const initial = () => ({ version: 1, profile: null, notes: {} });
const TABS = [['dia', 'Dia'], ['mapa', 'Mapa astral'], ['saju', 'Saju'], ['lua', 'Lua'], ['ano', 'Previsões'], ['perfil', 'Perfil']];

let state = initial(), user = null, revision = null, busy = false, tab = 'dia', day = today(), year = new Date().getFullYear() + (new Date().getMonth() === 11 ? 1 : 0), moonMonth = today().slice(0, 7), sajuY = null, filter = 'imp', cities = [], draftPlace = null;
let cacheKey = '', NAT = null, SJ = null; const FC = new Map();
const status = s => $('status').textContent = s;

// ---------- validação ----------
function validTz(tz) { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return true; } catch { return false; } }
function validProfile(p) {
  return p && typeof p === 'object' && typeof p.name === 'string' && p.name.length <= 80 && /^\d{4}-\d{2}-\d{2}$/.test(p.date) && !isNaN(noonOf(p.date)) &&
    (p.timeUnknown === true || /^\d{2}:\d{2}$/.test(p.time)) && (p.sex === 'F' || p.sex === 'M') && p.place && typeof p.place.name === 'string' &&
    Number.isFinite(p.place.lat) && Math.abs(p.place.lat) <= 90 && Number.isFinite(p.place.lon) && Math.abs(p.place.lon) <= 180 && typeof p.place.tz === 'string' && validTz(p.place.tz);
}
function valid(s) {
  return s && s.version === 1 && (s.profile === null || validProfile(s.profile)) && s.notes && typeof s.notes === 'object' && !Array.isArray(s.notes) &&
    Object.entries(s.notes).every(([k, v]) => /^\d{4}-\d{2}-\d{2}$/.test(k) && typeof v === 'string' && v.length <= 5000);
}

// ---------- nuvem ----------
async function load(u) {
  user = u; revision = null; state = initial(); $('login').hidden = true; $('app').hidden = true;
  const { data, error } = await sb.from('astral_state').select('data,updated_at').eq('user_id', u.id).maybeSingle();
  if (error) { $('login').hidden = false; $('loginmsg').textContent = 'Erro ao carregar: ' + error.message; return; }
  if (data) { if (!valid(data.data)) { $('login').hidden = false; $('loginmsg').textContent = 'Dados incompatíveis. Nenhum dado foi substituído.'; return; } state = data.data; revision = data.updated_at; }
  if (!state.profile) tab = 'perfil';
  $('app').hidden = false; status('✓ Dados carregados da nuvem'); render();
}
async function persist(next) {
  if (!user || busy) throw Error('Aguarde a operação anterior.');
  busy = true; status('Salvando…');
  try {
    const updated_at = new Date().toISOString();
    const q = revision ? sb.from('astral_state').update({ data: next, updated_at }).eq('user_id', user.id).eq('updated_at', revision) : sb.from('astral_state').insert({ user_id: user.id, data: next, updated_at });
    const { data, error } = await q.select('updated_at').maybeSingle();
    if (error) throw error;
    if (!data) throw Error('Os dados mudaram em outro aparelho. Recarregue antes de editar.');
    state = next; revision = data.updated_at; status('✓ Salvo na nuvem · ' + fTime(new Date())); render();
  } catch (e) { status('⚠ Alteração não salva: ' + e.message); throw e; } finally { busy = false; }
}
async function modify(fn) { const next = structuredClone(state); fn(next); await persist(next); }

$('loginform').onsubmit = async e => { e.preventDefault(); $('loginmsg').textContent = 'Entrando…'; try { const { data, error } = await sb.auth.signInWithPassword({ email: $('email').value, password: $('password').value }); if (error) throw error; await load(data.user); } catch (e) { $('loginmsg').textContent = e.message; } };
$('signup').onclick = async () => { try { const { data, error } = await sb.auth.signUp({ email: $('email').value, password: $('password').value, options: { emailRedirectTo: location.origin + location.pathname } }); if (error) throw error; if (data.session) await load(data.user); else $('loginmsg').textContent = 'Confira seu e-mail para confirmar a conta.'; } catch (e) { $('loginmsg').textContent = e.message; } };
$('google').onclick = async () => { try { const { error } = await sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname } }); if (error) throw error; } catch (e) { $('loginmsg').textContent = e.message; } };
$('logout').onclick = async () => { if (busy) return; const { error } = await sb.auth.signOut(); if (error) { status(error.message); return; } user = null; state = initial(); revision = null; cacheKey = ''; FC.clear(); $('app').hidden = true; $('login').hidden = false; $('password').value = ''; $('loginmsg').textContent = ''; };

// ---------- cálculos com cache ----------
function compute() {
  const p = state.profile; if (!p) { NAT = SJ = null; return false; }
  const k = JSON.stringify(p);
  if (k !== cacheKey) { cacheKey = k; FC.clear(); NAT = C.natal(p); SJ = C.saju(p); }
  return true;
}
function forecast(y) { if (!FC.has(y)) FC.set(y, C.yearForecast(NAT, y)); return FC.get(y); }
const sign = i => C.SIGNS[i];
const houseTxt = h => h ? ` · casa ${h}` : '';
const tag = t => `<span class="tag t-${esc(t)}">${esc(t)}</span>`;
const elTag = el => `<span class="tag el-${el}">${el}</span>`;
const needProfile = () => `<div class="card"><h2>Comece pelo seu perfil</h2><p class="lead">Preencha data, hora e cidade de nascimento para calcular seu mapa, seu saju e as previsões.</p><button class="primary" style="margin-top:12px" data-tab="perfil">Preencher perfil</button></div>`;

// ---------- render ----------
function render() {
  $('nav').innerHTML = TABS.map(([k, n]) => `<button data-tab="${k}" class="${tab === k ? 'on' : ''}">${n}</button>`).join('');
  const has = compute();
  let h = '';
  try {
    if (tab === 'perfil') h = viewPerfil();
    else if (!has) h = needProfile();
    else h = { dia: viewDia, mapa: viewMapa, saju: viewSaju, lua: viewLua, ano: viewAno }[tab]();
  } catch (e) { console.error(e); h = `<div class="card"><h2>Algo deu errado</h2><p class="muted">${esc(e.message)}</p></div>`; }
  $('view').innerHTML = h;
  bindView();
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tab]'); if (t) { tab = t.dataset.tab; render(); scrollTo(0, 0); return; }
  const g = e.target.closest('[data-day]'); if (g) { day = g.dataset.day; tab = 'dia'; render(); scrollTo(0, 0); }
});

// ----- Dia -----
function viewDia() {
  const d = noonOf(day), mi = C.moonInfo(d), mh = NAT.houses ? C.houseOf(mi.lon, NAT.houses.cusps) : null;
  const act = C.activeTransits(NAT, d);
  const slow = act.filter(a => a.weight > 0), moon = act.filter(a => a.weight === 0);
  const sd = C.sajuDay(SJ, day);
  const y = d.getFullYear(), ev = forecast(y);
  const from = new Date(d.getTime() - 12 * 3600000), to = new Date(d.getTime() + 14 * 86400000);
  let upcoming = ev.filter(e => e.date >= from && e.date < to && (e.weight >= 2 || e.kind === 'moon' || e.kind === 'eclipse'));
  if (to.getFullYear() > y) upcoming = upcoming.concat(forecast(y + 1).filter(e => e.date < to && (e.weight >= 2 || e.kind === 'moon' || e.kind === 'eclipse')));
  const note = state.notes[day] || '';
  const sunNow = C.transitPositions(d, NAT);
  return `
  <div class="card hero"><div class="row"><button id="prevDay" aria-label="Dia anterior">‹</button><input id="dayPick" type="date" value="${day}" style="max-width:180px"><button id="nextDay" aria-label="Próximo dia">›</button></div>
  <h2 style="margin-top:12px">${esc(cap(fLong(d)))}</h2>
  <p class="lead">${mi.icon} <b>${mi.name}</b> em ${sign(mi.sign).n}${mh ? `, na sua casa ${mh}` : ''} · ${Math.round(mi.ill * 100)}% iluminada</p>
  <p class="muted" style="margin-top:4px">⏳ Essa fase vai ${esc(fUntil(C.phaseUntil(d).date, d))}, quando chega a ${C.phaseUntil(d).name}.</p><p class="muted" style="margin-top:4px">${mi.text}${mh ? ` O foco emocional do dia passa por ${C.HOUSES[mh - 1]}.` : ''}</p>
  ${day !== today() ? `<button data-day="${today()}" style="margin-top:10px">Voltar para hoje</button>` : ''}</div>
  ${areasCard(C.dayAreas(NAT, SJ, day, d), d)}
  <div class="card"><h2>O céu para você</h2>${slow.length ? slow.map(a => `<div class="entry"><span class="glyph">${vs(a.glyph)}</span><div><b>${esc(a.title)}</b> ${tag(a.tone)}<p class="muted">${esc(a.text)} Orbe ${a.orb.toFixed(1)}°.</p></div></div>`).join('') : '<p class="muted">Nenhum trânsito forte de planetas sobre seu mapa neste dia. Dia mais neutro: siga o ritmo da Lua.</p>'}
  ${moon.length ? `<h3 style="margin-top:12px">Lua do dia</h3>` + moon.slice(0, 4).map(a => `<div class="entry"><span class="glyph">${vs(a.glyph)}</span><div><b>${esc(a.title)}</b> ${tag(a.tone)}<p class="muted">${esc(a.text)}</p></div></div>`).join('') : ''}</div>
  <div class="card"><h2>Saju do dia</h2><div class="row" style="justify-content:flex-start;gap:14px"><div style="text-align:center"><span class="han el-${sd.stem.el}">${sd.stem.h}</span><span class="han el-${sd.branch.el}">${sd.branch.h}</span></div>
  <div style="flex:1"><b>${sd.stem.k} ${sd.branch.k}</b> · dia do ${sd.branch.a} de ${sd.stem.el}<p class="lead"><b>${sd.god.n}</b> <span class="muted">${sd.god.k}</span>: ${sd.god.t}.</p>${sd.notes.map(n => `<p class="muted">• ${esc(n)}</p>`).join('')}</div></div></div>
  <div class="card"><h2>Próximos 14 dias</h2>${upcoming.length ? upcoming.map(evRow).join('') : '<p class="muted">Nada de grande destaque nos próximos dias.</p>'}</div>
  <div class="card"><h2>Planetas agora</h2><div class="grid">${sunNow.filter(p => p.id !== 'Node').map(p => `<div class="tile"><span class="muted">${vs(p.g)} ${p.n}${p.retro ? ' ℞' : ''}</span><strong>${vs(sign(p.sign).g)} ${sign(p.sign).n}</strong><span class="muted">${C.degIn(p.lon)}${houseTxt(p.house)}</span></div>`).join('')}</div></div>
  <div class="card"><h2>Anotações do dia</h2><textarea id="note" maxlength="5000" placeholder="Como foi o dia? O que você sentiu?">${esc(note)}</textarea><button class="primary" id="saveNote" style="margin-top:8px">Salvar anotação</button></div>`;
}
function fUntil(d, base, today) {
  if (today) return 'só hoje';
  if (!d) return '';
  const sameDay = ymdOf(d) === ymdOf(base), tomorrow = ymdOf(d) === addDays(ymdOf(base), 1);
  if (sameDay) return 'até ' + fTime(d) + ' de hoje';
  if (tomorrow) return 'até amanhã, ' + fTime(d);
  return 'até ' + fDay(d) + (d.getFullYear() !== base.getFullYear() ? ' de ' + d.getFullYear() : '');
}
function fRange(from, until, base) {
  if (!from || !until) return '';
  const y = x => x.getFullYear() !== base.getFullYear() ? ' de ' + x.getFullYear() : '';
  return 'de ' + fDay(from) + y(from) + ' a ' + fDay(until) + y(until);
}
function areasCard(r, base) {
  const col = { 'favorável': '#2d6a3e', 'neutro': '#6f6b7d', 'atenção': '#9a3b2c' };
  return `<div class="card"><h2>Seu dia</h2><p class="lead">${esc(r.summary)}</p>
  ${r.areas.map(a => `<div class="area"><div class="row"><h3>${a.i} ${a.n}</h3><span class="tag t-${a.lv === 0 ? 'favorável' : a.lv === 2 ? 'desafiador' : 'neutro'}">${a.label}</span></div>
  <p class="lead">${esc(a.text)}</p>
  ${a.why.length ? `<details class="whyd"><summary>Por quê <span class="muted">(${a.why.length})</span></summary><ul class="why">${a.why.map(w => `<li><span class="src">${esc(w.src)}</span><span class="pm" style="color:${w.s > 0.05 ? col['favorável'] : w.s < -0.05 ? col['atenção'] : col.neutro}">${w.s > 0.05 ? '▲' : w.s < -0.05 ? '▼' : '•'}</span><span>${esc(w.text)}${w.until || w.today ? `<span class="dur">⏳ ${w.from && (w.until - w.from) > 3 * 86400000 ? esc(fRange(w.from, w.until, base)) : esc(fUntil(w.until, base, w.today))}</span>` : ''}${w.tip ? `<span class="tip">💡 ${esc(w.tip)}</span>` : ''}</span></li>`).join('')}</ul></details>` : '<p class="muted">Nada mexendo com essa área hoje.</p>'}</div>`).join('')}</div>`;
}
function evRow(e) {
  const past = e.date < new Date();
  return `<div class="entry" style="${past ? 'opacity:.6' : ''}"><span class="glyph">${vs(e.glyph)}</span><div><b>${esc(e.title)}</b> ${tag(e.tone)}<p class="muted">${fDay(e.date)} · ${e.date.toLocaleDateString('pt-BR', { weekday: 'short' })}${e.kind === 'eclipse' || e.kind === 'moon' ? ' · ' + fTime(e.date) : ''}</p><p class="lead" style="font-size:14px">${esc(e.text)}</p>${e.from && e.until ? `<p class="dur">⏳ Em vigor ${esc(fRange(e.from, e.until, e.date))}</p>` : e.until ? `<p class="dur">⏳ ${esc(fUntil(e.until, e.date))}</p>` : ''}${e.tip ? `<p class="tip">💡 ${esc(e.tip)}</p>` : ''}</div></div>`;
}

// ----- Mapa -----
function wheel(nat) {
  const S = 520, c = S / 2, R = 245, r1 = 205, r2 = 160, r3 = 70;
  const asc = nat.houses ? nat.houses.asc : 0;
  const ang = lon => (180 + (lon - asc)) * Math.PI / 180;
  const P = (lon, r) => [c + r * Math.cos(ang(lon)), c - r * Math.sin(ang(lon))];
  const ELC = { Fogo: '#f6ddd3', Terra: '#efe5cc', Ar: '#e4e8f3', 'Água': '#d9e4f2' };
  let s = `<svg class="wheel" viewBox="0 0 ${S} ${S}" role="img" aria-label="Mapa astral">`;
  for (let i = 0; i < 12; i++) {
    const a0 = i * 30, a1 = a0 + 30, [x0, y0] = P(a0, R), [x1, y1] = P(a1, R), [x2, y2] = P(a1, r1), [x3, y3] = P(a0, r1);
    s += `<path d="M${x0} ${y0} A${R} ${R} 0 0 0 ${x1} ${y1} L${x2} ${y2} A${r1} ${r1} 0 0 1 ${x3} ${y3}Z" fill="${ELC[C.SIGNS[i].el]}" stroke="#bdb5a3" stroke-width="1"/>`;
    const [tx, ty] = P(a0 + 15, (R + r1) / 2);
    s += `<text x="${tx}" y="${ty}" font-size="20" text-anchor="middle" dominant-baseline="central" fill="#3d3a4d">${C.SIGNS[i].g}&#xFE0E;</text>`;
  }
  s += `<circle cx="${c}" cy="${c}" r="${r1}" fill="#fffdf8" stroke="#bdb5a3"/><circle cx="${c}" cy="${c}" r="${r3}" fill="#f8f4ea" stroke="#d8d0bf"/>`;
  if (nat.houses) nat.houses.cusps.forEach((cu, i) => {
    const [x0, y0] = P(cu, r1), [x1, y1] = P(cu, r3), main = i % 3 === 0;
    s += `<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${main ? '#2b2f4a' : '#cfc7b6'}" stroke-width="${main ? 2 : 1}"/>`;
    const mid = cu + C.norm(nat.houses.cusps[(i + 1) % 12] - cu) / 2, [hx, hy] = P(mid, r3 + 14);
    s += `<text x="${hx}" y="${hy}" font-size="11" text-anchor="middle" dominant-baseline="central" fill="#8b8597">${i + 1}</text>`;
  });
  // aspectos
  const pts = nat.bodies.filter(b => b.id !== 'Node');
  nat.aspects.forEach(x => {
    if (x.asp.a === 0) return; const [ax, ay] = P(x.a.lon, r3), [bx, by] = P(x.b.lon, r3);
    const col = x.asp.tone === 'favorável' ? '#4f8f62' : '#c0584a';
    s += `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${col}" stroke-width="1" opacity=".7"/>`;
  });
  // planetas com afastamento
  const items = nat.bodies.filter(b => b.id !== 'ASC' && b.id !== 'MC').map(b => ({ b, d: b.lon })).sort((a, b) => a.d - b.d);
  for (let k = 0; k < 4; k++) for (let i = 0; i < items.length; i++) { const a = items[i], b = items[(i + 1) % items.length]; const gap = C.norm(b.d - a.d); if (gap < 7 && items.length > 1) { const push = (7 - gap) / 2; a.d -= push; b.d += push; } }
  items.forEach(({ b, d }) => {
    const [px, py] = P(d, r2 + 18), [lx, ly] = P(b.lon, r1), [lx2, ly2] = P(b.lon, r1 - 8);
    s += `<line x1="${lx}" y1="${ly}" x2="${lx2}" y2="${ly2}" stroke="#2b2f4a"/><text x="${px}" y="${py}" font-size="19" text-anchor="middle" dominant-baseline="central" fill="#2b2f4a">${b.g}&#xFE0E;</text>`;
  });
  if (nat.houses) { const [ax, ay] = P(nat.houses.asc, R + 0), [mx, my] = P(nat.houses.mc, R); s += `<text x="${P(nat.houses.asc, r1 - 14)[0]}" y="${P(nat.houses.asc, r1 - 14)[1] - 9}" font-size="12" font-weight="700" text-anchor="middle" fill="#2b2f4a">AC</text><text x="${mx}" y="${my - 4}" font-size="12" font-weight="700" text-anchor="middle" fill="#2b2f4a">MC</text>`; }
  void pts;
  return s + '</svg>';
}
function viewMapa() {
  const p = state.profile, n = NAT, find = id => n.bodies.find(b => b.id === id);
  const big = [find('Sun'), find('Moon'), find('ASC')].filter(Boolean);
  const bal = n.balance, tot = Object.values(bal.el).reduce((a, b) => a + b, 0);
  const domEl = Object.entries(bal.el).sort((a, b) => b[1] - a[1])[0][0];
  const EL_DESC = { Fogo: 'entusiasmo, ação e inspiração', Terra: 'praticidade, constância e realismo', Ar: 'ideias, troca e sociabilidade', 'Água': 'emoção, intuição e empatia' };
  return `
  <div class="card"><h2>${esc(p.name || 'Seu mapa')}</h2><p class="muted">${esc(fLong(noonOf(p.date)))}${p.timeUnknown ? ' · hora desconhecida' : ' · ' + esc(p.time)} · ${esc(p.place.name)}${n.houses ? ' · casas ' + n.houses.system : ''}</p>
  ${wheel(n)}
  ${p.timeUnknown ? '<p class="muted">Sem a hora de nascimento, não dá para calcular Ascendente e casas; a Lua pode estar alguns graus diferente.</p>' : ''}</div>
  <div class="card"><h2>Seu trio principal</h2><div class="grid3">${big.map(b => `<div class="tile"><span class="muted">${vs(b.g)} ${b.n}</span><strong>${sign(b.sign).g}&#xFE0E; ${sign(b.sign).n}</strong><span class="muted">${C.degIn(b.lon)}</span></div>`).join('')}</div>
  ${big.map(b => `<p class="lead">${esc(C.signText(b))}</p>`).join('')}</div>
  <div class="card"><h2>Como ler seu mapa</h2>${T.guide.map(([k, v]) => `<p class="lead"><b>${k}</b> ${v}</p>`).join('')}</div>
  <div class="card"><h2>Planetas</h2><p class="muted">Toque em cada um para ver o que ele significa e como aparece no seu mapa.</p>${n.bodies.filter(b => b.id !== 'ASC').map(b => {
    const asp = n.aspects.filter(x => x.a.id === b.id || x.b.id === b.id);
    return `<details><summary>${vs(b.g)} ${b.n}${b.retro ? ' ℞' : ''} · ${C.fmtPos(b.lon)}${houseTxt(b.house)}</summary>
    <p><b>O que é:</b> ${esc(T.planet[b.id] || b.t)}</p><p><b>No seu mapa:</b> ${esc(C.signText(b))}</p>
    ${asp.length ? `<p><b>Conversa com:</b> ${asp.map(x => { const o = x.a.id === b.id ? x.b : x.a; return `${x.asp.n} com ${o.id === 'Moon' ? 'a Lua' : o.id === 'ASC' || o.id === 'MC' ? 'o ' + o.n : o.n} (${x.asp.tone})`; }).join('; ')}.</p>` : ''}</details>`; }).join('')}</div>
  <div class="card"><h2>Elementos e ritmos</h2>${Object.entries(bal.el).map(([k, v]) => `<div style="margin:8px 0"><div class="row"><span>${k}</span><span class="muted">${v}</span></div><div class="bar"><i style="width:${v / tot * 100}%;background:${{ Fogo: '#d9774f', Terra: '#b38b3d', Ar: '#7c8fc0', 'Água': '#4f7fb3' }[k]}"></i></div></div>`).join('')}
  <p class="lead">Predomina <b>${domEl}</b>: ${EL_DESC[domEl]}.</p><p class="muted" style="margin-top:6px">${Object.entries(bal.mod).map(([k, v]) => k + ' ' + v).join(' · ')}</p></div>
  ${n.houses ? `<div class="card"><h2>Casas</h2><p class="muted">As 12 casas são as áreas da vida. O signo no começo de cada casa (cúspide) mostra o estilo dessa área, e os planetas dentro dela trazem energia extra.</p>${n.houses.cusps.map((cu, i) => {
    const inside = n.bodies.filter(b => b.house === i + 1 && !['ASC', 'MC'].includes(b.id)), sg = C.SIGNS[C.signOf(cu)];
    const rl = n.bodies.find(b => b.id === T.ruler[C.signOf(cu)]);
    return `<details><summary><span style="display:inline-block;min-width:26px;font-weight:700">${i + 1}</span> ${vs(sg.g)} ${sg.n} · <span class="muted">${C.HOUSES[i]}</span></summary>
    <p><b>O que é:</b> ${T.house[i]}</p><p><b>No seu mapa:</b> começa em ${C.fmtPos(cu)}, então você vive essa área de um jeito ${sg.k}.</p>
    <p>${inside.length ? `<b>${inside.length > 1 ? 'Planetas' : 'Planeta'} aqui:</b> ${inside.map(b => b.n).join(', ')}. ${inside.length > 1 ? 'Eles colocam' : 'Ele coloca'} energia e destaque extra nessa área.` : `<b>Sem planetas aqui</b>, o que não significa área vazia: ela funciona pelo regente do signo, ${rl ? rl.n + (rl.house ? `, que está na sua casa ${rl.house}` : '') : ''}.`}</p></details>`; }).join('')}</div>` : ''}
  <div class="card"><h2>Aspectos</h2><p class="muted">${T.aspectIntro}</p>
  <details><summary>Os tipos de aspecto</summary>${Object.values(T.aspect).map(t => `<p>${t}</p>`).join('')}</details>
  ${n.aspects.map(x => `<details><summary>${vs(x.a.g)} ${x.asp.g} ${vs(x.b.g)} ${x.a.n} ${x.asp.n} ${x.b.n} <span class="muted">(${x.orb.toFixed(1)}°)</span> ${tag(x.asp.tone)}</summary><p><b>O que é:</b> ${T.aspect[x.asp.a]}</p><p><b>No seu mapa:</b> ${esc(C.aspectText(x))}</p><p class="muted">Orbe de ${x.orb.toFixed(1)}°: ${x.orb < 2 ? 'muito forte, você sente bastante' : x.orb < 5 ? 'forte' : 'mais suave'}.</p></details>`).join('')}</div>`;
}

// ----- Saju -----
function pillarCard(p, dm) {
  if (p.missing) return `<div class="pillar"><span class="muted">${p.n}</span><span class="han" style="color:#bbb">?</span><span class="han" style="color:#bbb">?</span><span class="muted">sem hora</span></div>`;
  return `<div class="pillar ${dm ? 'dm' : ''}"><span class="muted">${p.n}</span><span class="muted" style="display:block;font-size:11px">${dm ? 'Você (일간)' : esc(p.godStem.n)}</span>
  <span class="han el-${p.stem.el}">${p.stem.h}</span><span class="han el-${p.branch.el}">${p.branch.h}</span>
  <span class="muted" style="display:block">${p.stem.k} ${p.branch.k}</span><span class="muted" style="display:block;font-size:11px">${p.branch.a} · ${esc(p.godBranch.n)}</span></div>`;
}
function periodCard(title, x, extra) {
  return `<div class="entry"><div style="flex:0 0 auto;text-align:center"><span class="han el-${x.stem.el}" style="font-size:24px;width:40px">${x.stem.h}</span><span class="han el-${x.branch.el}" style="font-size:24px;width:40px">${x.branch.h}</span></div>
  <div><b>${title}</b> ${extra || ''}<p class="muted">${x.stem.k} ${x.branch.k} · ${x.branch.a} de ${x.stem.el}</p>
  <p class="lead" style="font-size:14px"><b>${x.god.n}</b>: ${x.god.t}. No ramo, <b>${x.godB.n}</b>: ${x.godB.t}.</p>${x.notes.map(n => `<p class="muted">• ${esc(n)}</p>`).join('')}</div></div>`;
}
function viewSaju() {
  const s = SJ, dm = s.dayMaster, now = new Date(), cy = now.getFullYear();
  const age = C.profection(NAT, state.profile, now).age;
  const curLuck = s.luck.filter(l => l.age <= age).pop();
  const tot = Object.values(s.count).reduce((a, b) => a + b, 0) || 1;
  const strongest = Object.entries(s.count).sort((a, b) => b[1] - a[1]), missing = strongest.filter(x => x[1] === 0).map(x => x[0]);
  const baseY = cy - (now < C.sajuMonths(s, cy)[0].start ? 1 : 0), shownY = sajuY ?? baseY;
  const months = C.sajuMonths(s, shownY), yp = C.sajuYear(s, shownY);
  const curM = months.find(m => now >= m.start && now < m.end);
  return `
  <div class="card"><h2>Seus quatro pilares (사주)</h2><p class="muted" style="margin-bottom:10px">Lidos da direita para a esquerda: ano, mês, dia e hora. O tronco do dia é você.</p>
  <div class="pillars">${s.pillars.map(p => pillarCard(p, p.n === 'Dia')).join('')}</div>
  <p class="muted" style="margin-top:10px">Calculado em hora solar local (pela longitude da cidade), com o dia virando à meia-noite e os meses pelos termos solares.</p></div>
  <div class="card hero"><span class="muted">Sua essência (일간)</span><h2>${dm.h} ${dm.k} · ${dm.el} ${dm.yang ? 'yang' : 'yin'}</h2>
  <p class="lead">${dayMasterText(dm)}</p></div>
  <div class="card"><h2>Cinco elementos</h2>${C.ELS.map(k => `<div style="margin:8px 0"><div class="row"><span>${elTag(k)} <span class="muted">${C.EL_TXT[k]}</span></span><b>${s.count[k]}</b></div><div class="bar"><i class="el-${k}" style="width:${s.count[k] / tot * 100}%;background:currentColor"></i></div></div>`).join('')}
  <p class="lead">Mais forte: <b>${strongest[0][0]}</b>.${missing.length ? ` Ausente: <b>${missing.join(', ')}</b>, um elemento que vale cultivar (cores, hábitos e ambientes ligados a ele).` : ''}</p></div>
  <div class="card"><h2>Ano e mês atuais</h2>${periodCard('Ano de ' + cy, C.sajuYear(s, cy))}${periodCard('Ano de ' + (cy + 1), C.sajuYear(s, cy + 1))}${curM ? periodCard('Mês solar atual', curM, `<span class="muted">até ${fDay(curM.end)}</span>`) : ''}</div>
  <div class="card"><h2>Grandes ciclos (대운)</h2><p class="muted">Ciclos de 10 anos, começando aos ${s.startAge} anos (sentido ${s.forward ? 'direto' : 'inverso'}).</p>
  ${s.luck.map(l => { const x = { stem: C.STEMS[l.s], branch: C.BRANCHES[l.b], god: l.god, godB: C.tenGod(s.dm, C.BRANCHES[l.b].hid), notes: [] }; return `<div style="${curLuck && l.age === curLuck.age ? 'background:#f6efdf;border-radius:12px;padding:0 8px' : ''}">${periodCard(`${l.age}–${l.age + 9} anos`, x, curLuck && l.age === curLuck.age ? '<span class="tag t-intenso">agora</span>' : '')}</div>`; }).join('')}</div>
  <div class="card"><div class="row"><button id="prevSY" aria-label="Ano anterior">‹</button><h2 style="margin:0">Meses solares de ${shownY}</h2><button id="nextSY" aria-label="Próximo ano">›</button></div>
  <p class="muted" style="margin:6px 0 4px">Ano saju ${yp.stem.h}${yp.branch.h} (${yp.branch.a} de ${yp.stem.el}): de ${fDay(months[0].start)} de ${shownY} a ${fDay(new Date(months[11].end.getTime() - 86400000))} de ${shownY + 1}. Cada mês começa num termo solar.</p>
  ${shownY !== baseY ? `<button id="todaySY" style="margin:4px 0">Voltar para ${baseY}</button>` : ''}${months.map(m => periodCard(`${fDay(m.start)} – ${fDay(m.end)}`, m, curM === m ? '<span class="tag t-intenso">agora</span>' : '')).join('')}</div>`;
}
function dayMasterText(dm) {
  return ({
    '甲': 'Grande árvore: reta, protetora e com vontade de crescer. Lidera pelo exemplo e precisa de espaço e de um rumo claro.',
    '乙': 'Flor e trepadeira: flexível, gentil e persistente. Encontra caminhos onde ninguém vê e cresce bem em boas companhias.',
    '丙': 'Sol: radiante, generoso e expansivo. Ilumina os outros e precisa de reconhecimento e de propósito.',
    '丁': 'Chama de vela: calor íntimo, foco e sensibilidade. Ilumina de perto, com cuidado e profundidade.',
    '戊': 'Montanha: estável, confiável e protetora. Segura o mundo ao redor, mas precisa cuidar da própria rigidez.',
    '己': 'Terra de jardim: nutridora, adaptável e prática. Faz as coisas crescerem com paciência e cuidado.',
    '庚': 'Espada e metal bruto: decidido, justo e direto. Corta o que não serve e se fortalece com desafios.',
    '辛': 'Joia: refinado, sensível e exigente. Brilha quando é bem lapidado e valoriza beleza e qualidade.',
    '壬': 'Oceano e rio: amplo, inteligente e livre. Pensa grande, se move muito e precisa de margens para não transbordar.',
    '癸': 'Chuva e orvalho: sutil, intuitivo e sábio. Nutre em silêncio, percebe o invisível e se adapta a tudo.'
  })[dm.h];
}

// ----- Lua -----
function viewLua() {
  const now = new Date(), mi = C.moonInfo(now);
  const [y, m] = moonMonth.split('-').map(Number), first = new Date(y, m - 1, 1), last = new Date(y, m, 0).getDate();
  const qs = C.moonQuarters(new Date(y, m - 1, 1), new Date(y, m, 1));
  const ecl = C.eclipses(new Date(y, 0, 1), new Date(y + 1, 0, 1));
  const nextQ = C.moonQuarters(now, new Date(now.getTime() + 32 * 86400000)).slice(0, 4);
  let cal = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(d => `<div class="h">${d}</div>`).join('') + '<div class="e"></div>'.repeat(first.getDay());
  for (let d = 1; d <= last; d++) {
    const ymd = y + '-' + pad(m) + '-' + pad(d), x = C.moonInfo(noonOf(ymd));
    const q = qs.find(q => ymdOf(q.date) === ymd);
    cal += `<div data-day="${ymd}" class="${ymd === today() ? 'today' : ''}" title="${x.name} em ${sign(x.sign).n}">${d}<b>${q ? q.icon : x.icon}</b><span style="font-size:13px">${sign(x.sign).g}&#xFE0E;</span></div>`;
  }
  const hs = lon => NAT.houses ? ` · sua casa ${C.houseOf(lon, NAT.houses.cusps)}` : '';
  return `
  <div class="card hero" style="text-align:center"><div style="font-size:64px;line-height:1">${mi.icon}</div><h2 style="margin-top:6px">${mi.name}</h2>
  <p>em ${sign(mi.sign).n} ${sign(mi.sign).g}&#xFE0E;${hs(mi.lon)} · ${Math.round(mi.ill * 100)}% iluminada</p><p class="muted" style="margin-top:6px">${mi.text}</p></div>
  <div class="card"><h2>Próximas fases</h2>${nextQ.map(q => `<div class="entry"><span class="glyph">${q.icon}</span><div><b>${q.n} em ${sign(C.signOf(q.lon)).n}</b><p class="muted">${esc(fLong(q.date))} · ${fTime(q.date)}${hs(q.lon)}</p></div></div>`).join('')}</div>
  <div class="card"><div class="row"><button id="prevM">‹</button><h2 style="margin:0;text-transform:capitalize">${MONTHS[m - 1]} ${y}</h2><button id="nextM">›</button></div>
  <div class="cal" style="margin-top:10px">${cal}</div><p class="muted" style="margin-top:8px">Toque num dia para ver as previsões dele. O símbolo de baixo é o signo da Lua ao meio-dia.</p>
  ${qs.map(q => `<div class="entry"><span class="glyph">${q.icon}</span><div><b>${q.n}</b> em ${sign(C.signOf(q.lon)).n}<p class="muted">${fDay(q.date)} · ${fTime(q.date)}${hs(q.lon)}</p></div></div>`).join('')}</div>
  <div class="card"><h2>Eclipses de ${y}</h2>${ecl.length ? ecl.map(e => `<div class="entry"><span class="glyph">${e.type === 'Solar' ? '🌑' : '🌕'}</span><div><b>Eclipse ${e.type.toLowerCase()} ${e.kind}</b> em ${sign(C.signOf(e.lon)).n}<p class="muted">${esc(fLong(e.date))}${hs(e.lon)}</p></div></div>`).join('') : '<p class="muted">Nenhum eclipse neste ano.</p>'}
  <p class="muted" style="margin-top:6px">Datas de eclipses valem para o planeta todo; a visibilidade depende do lugar.</p></div>`;
}

// ----- Previsões do ano -----
function viewAno() {
  const ev = forecast(year);
  const list = ev.filter(e => filter === 'all' ? true : filter === 'lua' ? (e.kind === 'moon' || e.kind === 'eclipse') : (e.weight >= 3 || e.kind === 'eclipse' || e.kind === 'ingress' || (e.kind === 'station' && e.weight >= 2)));
  const pr = C.profection(NAT, state.profile, new Date(year, 6, 1));
  const sy = C.sajuYear(SJ, year);
  const months = {};
  list.forEach(e => { const k = e.date.getMonth(); (months[k] = months[k] || []).push(e); });
  const fav = ev.filter(e => e.kind === 'transit' && e.weight >= 3 && e.tone === 'favorável').length, ch = ev.filter(e => e.kind === 'transit' && e.weight >= 3 && e.tone === 'desafiador').length;
  const nowM = new Date().getFullYear() === year ? new Date().getMonth() : -1;
  return `
  <div class="card hero"><div class="row"><button id="prevY">‹</button><h2 style="margin:0">Previsões de ${year}</h2><button id="nextY">›</button></div>
  <p class="lead" style="margin-top:10px">${fav} trânsitos favoráveis e ${ch} desafiadores dos planetas lentos sobre o seu mapa.</p></div>
  <div class="card"><h2>O tema do ano</h2>
  <p class="lead"><b>Ano saju ${sy.stem.h}${sy.branch.h} (${sy.branch.a} de ${sy.stem.el})</b>: para você é um ano de <b>${sy.god.n}</b>, ou seja, ${sy.god.t}.</p>${sy.notes.map(n => `<p class="muted">• ${esc(n)}</p>`).join('')}
  <p class="lead" style="margin-top:10px"><b>Ano pessoal na casa ${pr.house}</b> (perfecção, de aniversário a aniversário): foco em ${C.HOUSES[pr.house - 1]}.${pr.lord ? ` Regente do ano: <b>${pr.lord.n}</b>, então os trânsitos de ${pr.lord.n} pesam mais.` : ''}</p></div>
  <div class="card"><h2>Meses solares do saju</h2><p class="muted">O ano saju de ${year} vai de ${fDay(C.sajuMonths(SJ, year)[0].start)} de ${year} a ${fDay(new Date(C.sajuMonths(SJ, year)[11].end.getTime() - 86400000))} de ${year + 1}.</p>
  ${C.sajuMonths(SJ, year).map(m => { const now = new Date(); return periodCard(`${fDay(m.start)} – ${fDay(m.end)}`, m, now >= m.start && now < m.end ? '<span class="tag t-intenso">agora</span>' : ''); }).join('')}</div>
  <div class="card"><div class="chips">${[['imp', 'Principais'], ['all', 'Tudo'], ['lua', 'Lua e eclipses']].map(([k, n]) => `<button data-filter="${k}" class="${filter === k ? 'on' : ''}">${n}</button>`).join('')}</div>
  ${Object.keys(months).length ? Object.entries(months).map(([k, arr]) => `<div class="month-h" id="m${k}" style="text-transform:capitalize">${MONTHS[k]}${+k === nowM ? ' · agora' : ''}</div>${arr.map(e => `<div data-day="${ymdOf(e.date)}" style="cursor:pointer">${evRow(e)}</div>`).join('')}`).join('') : '<p class="muted" style="margin-top:10px">Nada neste filtro.</p>'}</div>
  <p class="muted">As previsões combinam os trânsitos dos planetas sobre os pontos do seu mapa com o ciclo do saju. Toque num evento para ver o dia completo.</p>`;
}

// ----- Perfil -----
function viewPerfil() {
  const p = state.profile || { name: '', date: '', time: '', timeUnknown: false, sex: 'F', place: null };
  const pl = draftPlace || p.place;
  return `
  <div class="card"><h2>Dados de nascimento</h2><p class="muted">Ficam só na sua conta. A hora exata deixa o Ascendente, as casas e o pilar da hora corretos.</p>
  <form id="pform">
  <label for="pname">Nome</label><input id="pname" maxlength="80" value="${esc(p.name)}" placeholder="Como quer ser chamada">
  <label for="pdate">Data de nascimento</label><input id="pdate" type="date" required value="${esc(p.date)}" min="1900-01-01" max="2100-12-31">
  <label for="ptime">Hora de nascimento</label><input id="ptime" type="time" value="${esc(p.time || '')}" ${p.timeUnknown ? 'disabled' : ''}>
  <label style="font-weight:400;display:flex;gap:8px;align-items:center"><input id="punk" type="checkbox" style="width:auto" ${p.timeUnknown ? 'checked' : ''}> Não sei a hora</label>
  <label for="psex">Para o saju (sentido dos grandes ciclos)</label><select id="psex"><option value="F" ${p.sex === 'F' ? 'selected' : ''}>Feminino</option><option value="M" ${p.sex === 'M' ? 'selected' : ''}>Masculino</option></select>
  <label for="pcity">Cidade de nascimento</label><div class="row" style="flex-wrap:nowrap"><input id="pcity" placeholder="Ex.: Salvador" value=""><button type="button" id="searchCity">Buscar</button></div>
  <div id="cities" class="cities">${cities.map((c, i) => `<button type="button" data-city="${i}">${esc(c.name)}<span class="muted"> · ${esc([c.admin1, c.country].filter(Boolean).join(', '))}</span></button>`).join('')}</div>
  <p class="muted" id="placeInfo" style="margin-top:8px">${pl ? `Escolhida: <b>${esc(pl.name)}</b> · ${pl.lat.toFixed(2)}, ${pl.lon.toFixed(2)} · ${esc(pl.tz)}` : 'Busque e toque na sua cidade.'}</p>
  <details><summary class="muted">Ajustar coordenadas manualmente</summary>
  <div class="grid3"><div><label for="plat">Latitude</label><input id="plat" type="number" step="0.0001" value="${pl ? pl.lat : ''}"></div><div><label for="plon">Longitude</label><input id="plon" type="number" step="0.0001" value="${pl ? pl.lon : ''}"></div><div><label for="ptz">Fuso</label><input id="ptz" value="${pl ? esc(pl.tz) : 'America/Sao_Paulo'}"></div></div></details>
  <button class="primary" type="submit" style="width:100%;margin-top:14px">Salvar e calcular</button><p id="pmsg" class="muted" style="margin-top:8px"></p>
  </form></div>
  <div class="card"><h2>Backup</h2><p class="muted">Baixe uma cópia dos seus dados ou restaure um backup.</p><div class="row" style="margin-top:10px;justify-content:flex-start"><button id="exp">Baixar backup</button><label class="tile" style="margin:0;font-weight:600;cursor:pointer">Restaurar<input id="imp" type="file" accept="application/json" hidden></label></div></div>`;
}

function bindView() {
  const on = (id, ev, fn) => { const el = $(id); if (el) el[ev] = fn; };
  on('prevDay', 'onclick', () => { day = addDays(day, -1); render(); });
  on('nextDay', 'onclick', () => { day = addDays(day, 1); render(); });
  on('dayPick', 'onchange', e => { if (e.target.value) { day = e.target.value; render(); } });
  on('saveNote', 'onclick', async () => { const v = $('note').value.trim(); try { await modify(s => { if (v) s.notes[day] = v; else delete s.notes[day]; }); } catch (e) { alertMsg(e.message); } });
  on('prevM', 'onclick', () => { const [y, m] = moonMonth.split('-').map(Number), d = new Date(y, m - 2, 1); moonMonth = d.getFullYear() + '-' + pad(d.getMonth() + 1); render(); });
  on('nextM', 'onclick', () => { const [y, m] = moonMonth.split('-').map(Number), d = new Date(y, m, 1); moonMonth = d.getFullYear() + '-' + pad(d.getMonth() + 1); render(); });
  on('prevSY', 'onclick', () => { sajuY = (sajuY ?? +$('prevSY').nextElementSibling.textContent.match(/\d{4}/)[0]) - 1; render(); });
  on('nextSY', 'onclick', () => { sajuY = (sajuY ?? +$('nextSY').previousElementSibling.textContent.match(/\d{4}/)[0]) + 1; render(); });
  on('todaySY', 'onclick', () => { sajuY = null; render(); });
  on('prevY', 'onclick', () => { if (year > 1950) { year--; render(); } });
  on('nextY', 'onclick', () => { if (year < 2100) { year++; render(); } });
  document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => { filter = b.dataset.filter; render(); });
  if (tab === 'ano' && year === new Date().getFullYear() && new Date().getMonth() > 0) { const el = $('m' + new Date().getMonth()); if (el && !bindView.scrolled) { bindView.scrolled = true; setTimeout(() => el.scrollIntoView({ block: 'start' }), 50); } }
  on('punk', 'onchange', e => { $('ptime').disabled = e.target.checked; });
  on('searchCity', 'onclick', searchCity);
  on('pcity', 'onkeydown', e => { if (e.key === 'Enter') { e.preventDefault(); searchCity(); } });
  document.querySelectorAll('[data-city]').forEach(b => b.onclick = () => {
    const c = cities[+b.dataset.city];
    draftPlace = { name: [c.name, c.admin1, c.country].filter(Boolean).join(', '), lat: c.latitude, lon: c.longitude, tz: c.timezone };
    $('plat').value = c.latitude; $('plon').value = c.longitude; $('ptz').value = c.timezone;
    $('placeInfo').innerHTML = `Escolhida: <b>${esc(draftPlace.name)}</b> · ${c.latitude.toFixed(2)}, ${c.longitude.toFixed(2)} · ${esc(c.timezone)}`;
    $('cities').innerHTML = '';
  });
  on('pform', 'onsubmit', async e => {
    e.preventDefault();
    const base = draftPlace || state.profile?.place;
    const lat = parseFloat($('plat').value), lon = parseFloat($('plon').value), tz = $('ptz').value.trim();
    const place = { name: base?.name || 'Local informado', lat, lon, tz };
    const unk = $('punk').checked;
    const prof = { name: $('pname').value.trim(), date: $('pdate').value, time: unk ? '' : $('ptime').value, timeUnknown: unk, sex: $('psex').value, place };
    if (!unk && !prof.time) { $('pmsg').textContent = 'Informe a hora ou marque "Não sei a hora".'; return; }
    if (!validProfile(prof)) { $('pmsg').textContent = 'Confira a data e escolha a cidade (ou preencha latitude, longitude e fuso válidos).'; return; }
    try { await modify(s => { s.profile = prof; }); draftPlace = null; cities = []; tab = 'mapa'; render(); scrollTo(0, 0); } catch (err) { $('pmsg').textContent = err.message; }
  });
  on('exp', 'onclick', () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })); a.download = 'astral-backup-' + today() + '.json'; a.click(); });
  on('imp', 'onchange', async e => {
    const f = e.target.files[0]; if (!f) return;
    try { const data = JSON.parse(await f.text()); if (!valid(data)) throw Error('Arquivo incompatível. Nada foi alterado.'); if (!confirm('Substituir seus dados pelos do backup?')) return; await persist(data); } catch (err) { alertMsg(err.message); }
    e.target.value = '';
  });
}
function alertMsg(m) { status('⚠ ' + m); }
async function searchCity() {
  const q = $('pcity').value.trim(); if (q.length < 2) return;
  $('cities').innerHTML = '<p class="muted">Buscando…</p>';
  try {
    const r = await fetch('https://geocoding-api.open-meteo.com/v1/search?count=8&language=pt&format=json&name=' + encodeURIComponent(q));
    const j = await r.json(); cities = (j.results || []).filter(c => Number.isFinite(c.latitude) && Number.isFinite(c.longitude) && c.timezone && validTz(c.timezone));
    $('cities').innerHTML = cities.length ? '' : '<p class="muted">Nenhuma cidade encontrada. Tente outro nome ou preencha as coordenadas.</p>';
    if (cities.length) { const keep = { name: $('pname').value, date: $('pdate').value, time: $('ptime').value, unk: $('punk').checked, sex: $('psex').value }; render(); $('pname').value = keep.name; $('pdate').value = keep.date; $('ptime').value = keep.time; $('punk').checked = keep.unk; $('ptime').disabled = keep.unk; $('psex').value = keep.sex; $('pcity').value = q; }
  } catch { $('cities').innerHTML = '<p class="muted">Sem conexão com a busca de cidades. Preencha as coordenadas manualmente.</p>'; }
}

// ---------- início ----------
(async () => {
  if (!sb) { $('login').hidden = false; $('loginmsg').textContent = 'Não foi possível carregar o login. Verifique a conexão.'; return; }
  const { data } = await sb.auth.getSession();
  if (data.session) await load(data.session.user); else $('login').hidden = false;
  sb.auth.onAuthStateChange((ev, session) => { if (ev === 'SIGNED_IN' && session && (!user || user.id !== session.user.id)) load(session.user); });
})();
