/* Astral · cálculos (mapa astral, saju, lua e trânsitos). Usa astronomy-engine (MIT, Don Cross). */
(function (root) {
  'use strict';
  const A = root.Astronomy;
  const D2R = Math.PI / 180, R2D = 180 / Math.PI;
  const norm = x => ((x % 360) + 360) % 360;
  const diff = (a, b) => { let d = norm(a - b); return d > 180 ? d - 360 : d; }; // a-b em (-180,180]
  const sind = x => Math.sin(x * D2R), cosd = x => Math.cos(x * D2R), tand = x => Math.tan(x * D2R);
  const DAY = 86400000;

  // ---------- Signos, planetas, casas ----------
  const SIGNS = [
    { n: 'Áries', g: '♈', el: 'Fogo', mod: 'Cardinal', k: 'direto, corajoso, impulsivo e pioneiro' },
    { n: 'Touro', g: '♉', el: 'Terra', mod: 'Fixo', k: 'estável, sensorial, paciente e apegado ao que é concreto' },
    { n: 'Gêmeos', g: '♊', el: 'Ar', mod: 'Mutável', k: 'curioso, falante, versátil e inquieto' },
    { n: 'Câncer', g: '♋', el: 'Água', mod: 'Cardinal', k: 'acolhedor, protetor, sensível e ligado às raízes' },
    { n: 'Leão', g: '♌', el: 'Fogo', mod: 'Fixo', k: 'caloroso, criativo, orgulhoso e generoso' },
    { n: 'Virgem', g: '♍', el: 'Terra', mod: 'Mutável', k: 'analítico, prestativo, detalhista e prático' },
    { n: 'Libra', g: '♎', el: 'Ar', mod: 'Cardinal', k: 'diplomático, estético, justo e voltado ao outro' },
    { n: 'Escorpião', g: '♏', el: 'Água', mod: 'Fixo', k: 'intenso, profundo, reservado e transformador' },
    { n: 'Sagitário', g: '♐', el: 'Fogo', mod: 'Mutável', k: 'otimista, aventureiro, franco e em busca de sentido' },
    { n: 'Capricórnio', g: '♑', el: 'Terra', mod: 'Cardinal', k: 'ambicioso, responsável, persistente e estratégico' },
    { n: 'Aquário', g: '♒', el: 'Ar', mod: 'Fixo', k: 'original, independente, coletivo e questionador' },
    { n: 'Peixes', g: '♓', el: 'Água', mod: 'Mutável', k: 'intuitivo, empático, sonhador e fluido' }
  ];
  const PLANETS = [
    { id: 'Sun', n: 'Sol', g: '☉', t: 'identidade, vitalidade e propósito', tr: 'foco, energia e visibilidade' },
    { id: 'Moon', f: 1, n: 'Lua', g: '☽', t: 'emoções, necessidades e memória afetiva', tr: 'humor e sensibilidade do momento' },
    { id: 'Mercury', n: 'Mercúrio', g: '☿', t: 'pensamento, fala e aprendizado', tr: 'conversas, decisões, estudos e papéis' },
    { id: 'Venus', f: 1, n: 'Vênus', g: '♀', t: 'afeto, prazer, beleza e valores', tr: 'amor, encontros, estética e dinheiro' },
    { id: 'Mars', n: 'Marte', g: '♂', t: 'ação, desejo e coragem', tr: 'iniciativa, pressa, disputas e energia física' },
    { id: 'Jupiter', n: 'Júpiter', g: '♃', t: 'expansão, fé e oportunidades', tr: 'crescimento, sorte, abertura e excesso' },
    { id: 'Saturn', n: 'Saturno', g: '♄', t: 'estrutura, limites e maturidade', tr: 'responsabilidade, testes, cobrança e consolidação' },
    { id: 'Uranus', n: 'Urano', g: '♅', t: 'liberdade, mudança e originalidade', tr: 'surpresas, rupturas e libertação' },
    { id: 'Neptune', n: 'Netuno', g: '♆', t: 'sonho, espiritualidade e imaginação', tr: 'inspiração, confusão e sensibilidade' },
    { id: 'Pluto', n: 'Plutão', g: '♇', t: 'poder, profundidade e transformação', tr: 'crises que transformam e renascimentos' },
    { id: 'Node', n: 'Nodo Norte', g: '☊', t: 'direção de crescimento e destino', tr: 'encontros e chamados de destino' }
  ];
  const POINTS = {
    ASC: { id: 'ASC', n: 'Ascendente', g: 'AC', t: 'jeito de chegar, corpo e primeira impressão' },
    MC: { id: 'MC', n: 'Meio do Céu', g: 'MC', t: 'carreira, vocação e imagem pública' }
  };
  const HOUSES = [
    'eu, corpo e aparência', 'dinheiro, recursos e autoestima', 'comunicação, irmãos e estudos curtos', 'lar, família e raízes',
    'criatividade, romance, prazer e filhos', 'rotina, trabalho diário e saúde', 'relacionamentos, casamento e sociedades', 'intimidade, crises, heranças e recursos compartilhados',
    'viagens, estudos superiores, fé e visão de mundo', 'carreira, reputação e metas', 'amizades, grupos e projetos de futuro', 'retiro, inconsciente, espiritualidade e descanso'
  ];
  const ASPECTS = [
    { a: 0, n: 'conjunção', g: '☌', orb: 8, tone: 'intenso', v: 'funde e intensifica' },
    { a: 60, n: 'sextil', g: '⚹', orb: 5, tone: 'favorável', v: 'abre oportunidades suaves para' },
    { a: 90, n: 'quadratura', g: '□', orb: 7, tone: 'desafiador', v: 'tensiona e pede ajustes em' },
    { a: 120, n: 'trígono', g: '△', orb: 7, tone: 'favorável', v: 'flui com facilidade e favorece' },
    { a: 180, n: 'oposição', g: '☍', orb: 8, tone: 'desafiador', v: 'polariza e pede equilíbrio em' }
  ];
  const signOf = lon => Math.floor(norm(lon) / 30);
  const degIn = lon => { const d = norm(lon) % 30; let deg = Math.floor(d), min = Math.round((d - deg) * 60); if (min === 60) { deg++; min = 0; } return deg + '°' + String(min).padStart(2, '0') + '′'; };
  const fmtPos = lon => degIn(lon) + ' ' + SIGNS[signOf(lon)].n;

  // ---------- Tempo e fuso ----------
  function tzOffsetMin(utcMs, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' });
    const p = {}; f.formatToParts(new Date(utcMs)).forEach(x => p[x.type] = x.value);
    const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second);
    return Math.round((asUtc - utcMs) / 60000);
  }
  function localToUtc(dateStr, timeStr, tz) {
    const [y, m, d] = dateStr.split('-').map(Number), [h, mi] = (timeStr || '12:00').split(':').map(Number);
    const naive = Date.UTC(y, m - 1, d, h, mi);
    let t = naive - tzOffsetMin(naive, tz) * 60000;
    t = naive - tzOffsetMin(t, tz) * 60000;
    return new Date(t);
  }
  function localParts(date, tz) {
    const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
    const p = {}; f.formatToParts(date).forEach(x => p[x.type] = x.value);
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour % 24, mi: +p.minute, ymd: p.year + '-' + p.month + '-' + p.day };
  }

  // ---------- Posições ----------
  function bodyLon(id, date) {
    if (id === 'Moon') return norm(A.EclipticGeoMoon(date).lon);
    if (id === 'Sun') return norm(A.SunPosition(date).elon);
    if (id === 'Node') { const T = (A.MakeTime(date).tt) / 36525; return norm(125.04452 - 1934.136261 * T + 0.0020708 * T * T); }
    return norm(A.Ecliptic(A.GeoVector(A.Body[id], date, true)).elon);
  }
  function positions(date) {
    const out = {};
    for (const p of PLANETS) {
      const l = bodyLon(p.id, date);
      let retro = false;
      if (!['Sun', 'Moon', 'Node'].includes(p.id)) retro = diff(bodyLon(p.id, new Date(date.getTime() + DAY / 4)), l) < 0;
      out[p.id] = { lon: l, retro };
    }
    return out;
  }
  function obliquity(date) { return A.e_tilt(A.MakeTime(date)).tobl; }
  function angles(date, lat, lon) {
    const eps = obliquity(date);
    const ramc = norm(A.SiderealTime(date) * 15 + lon);
    const mc = norm(Math.atan2(sind(ramc), cosd(ramc) * cosd(eps)) * R2D);
    const asc = norm(Math.atan2(cosd(ramc), -(sind(ramc) * cosd(eps) + tand(lat) * sind(eps))) * R2D);
    return { ramc, mc, asc, eps };
  }
  function placidus(date, lat, lon) {
    const { ramc, mc, asc, eps } = angles(date, lat, lon);
    const lonFromRA = ra => norm(Math.atan2(sind(ra), cosd(ra) * cosd(eps)) * R2D);
    const cusp = (fn) => {
      let l = norm(ramc + 45);
      for (let i = 0; i < 60; i++) {
        const dec = Math.asin(sind(eps) * sind(l)) * R2D;
        const x = -tand(lat) * tand(dec);
        if (Math.abs(x) > 1) return null;
        const sda = Math.acos(x) * R2D;
        const nl = lonFromRA(fn(sda, 180 - sda));
        if (Math.abs(diff(nl, l)) < 1e-7) { l = nl; break; }
        l = nl;
      }
      return l;
    };
    const c11 = cusp((s) => ramc + s / 3), c12 = cusp((s) => ramc + 2 * s / 3);
    const c2 = cusp((s, n) => ramc + 180 - 2 * n / 3), c3 = cusp((s, n) => ramc + 180 - n / 3);
    let h;
    if ([c11, c12, c2, c3].some(x => x === null)) { // latitudes extremas: Porfírio
      const ic = norm(mc + 180), a1 = norm(ic - asc);
      h = [asc, asc + a1 / 3, asc + 2 * a1 / 3, ic, ic + (180 - a1) / 3, ic + 2 * (180 - a1) / 3].map(norm);
    } else h = [asc, c2, c3, norm(mc + 180), norm(c11 + 180), norm(c12 + 180)];
    const cusps = [...h, ...h.map(x => norm(x + 180))];
    return { cusps, asc, mc, system: [c11, c12, c2, c3].some(x => x === null) ? 'Porfírio' : 'Placidus' };
  }
  function houseOf(lon, cusps) {
    for (let i = 0; i < 12; i++) {
      const a = cusps[i], b = cusps[(i + 1) % 12];
      const span = norm(b - a), off = norm(lon - a);
      if (off < span) return i + 1;
    }
    return 1;
  }

  // ---------- Mapa natal ----------
  function natal(profile) {
    const known = !profile.timeUnknown;
    const date = localToUtc(profile.date, known ? profile.time : '12:00', profile.place.tz);
    const pos = positions(date);
    let houses = null;
    if (known) houses = placidus(date, profile.place.lat, profile.place.lon);
    const bodies = PLANETS.map(p => ({ ...p, lon: pos[p.id].lon, retro: pos[p.id].retro, sign: signOf(pos[p.id].lon), house: houses ? houseOf(pos[p.id].lon, houses.cusps) : null }));
    if (houses) {
      bodies.push({ ...POINTS.ASC, lon: houses.asc, sign: signOf(houses.asc), house: 1 });
      bodies.push({ ...POINTS.MC, lon: houses.mc, sign: signOf(houses.mc), house: 10 });
    }
    const asps = [];
    const list = bodies.filter(b => b.id !== 'Node');
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      if ((a.id === 'ASC' || a.id === 'MC') && (b.id === 'ASC' || b.id === 'MC')) continue;
      const sep = Math.abs(diff(a.lon, b.lon));
      for (const as of ASPECTS) {
        const lights = ['Sun', 'Moon'].includes(a.id) || ['Sun', 'Moon'].includes(b.id);
        const orb = as.orb + (lights ? 2 : 0) - ((a.id === 'ASC' || a.id === 'MC' || b.id === 'ASC' || b.id === 'MC') ? 3 : 0);
        if (Math.abs(sep - as.a) <= orb) { asps.push({ a, b, asp: as, orb: Math.abs(sep - as.a) }); break; }
      }
    }
    asps.sort((x, y) => x.orb - y.orb);
    const bal = { el: { Fogo: 0, Terra: 0, Ar: 0, 'Água': 0 }, mod: { Cardinal: 0, Fixo: 0, 'Mutável': 0 } };
    bodies.filter(b => ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune', 'Pluto', 'ASC'].includes(b.id)).forEach(b => {
      const w = ['Sun', 'Moon', 'ASC'].includes(b.id) ? 2 : 1;
      bal.el[SIGNS[b.sign].el] += w; bal.mod[SIGNS[b.sign].mod] += w;
    });
    return { date, bodies, houses, aspects: asps, balance: bal, known };
  }
  function signText(b) {
    const s = SIGNS[b.sign];
    let t = `${b.n} em ${s.n}: ${b.t} com um jeito ${s.k}.`;
    if (b.house) t += ` Na casa ${b.house}, isso aparece em ${HOUSES[b.house - 1]}.`;
    if (b.retro) t += ' Retrógrado no nascimento: essa energia é vivida de forma mais interna e reflexiva.';
    return t;
  }
  function aspectText(x) {
    return `${x.a.n} ${x.asp.n} ${x.b.n}: ${x.a.t.split(',')[0]} ${x.asp.v} ${x.b.t}.`;
  }

  // ---------- Saju (Quatro Pilares) ----------
  const STEMS = [
    { h: '甲', k: 'Gap', el: 'Madeira', yang: true }, { h: '乙', k: 'Eul', el: 'Madeira', yang: false },
    { h: '丙', k: 'Byeong', el: 'Fogo', yang: true }, { h: '丁', k: 'Jeong', el: 'Fogo', yang: false },
    { h: '戊', k: 'Mu', el: 'Terra', yang: true }, { h: '己', k: 'Gi', el: 'Terra', yang: false },
    { h: '庚', k: 'Gyeong', el: 'Metal', yang: true }, { h: '辛', k: 'Sin', el: 'Metal', yang: false },
    { h: '壬', k: 'Im', el: 'Água', yang: true }, { h: '癸', k: 'Gye', el: 'Água', yang: false }
  ];
  const BRANCHES = [
    { h: '子', k: 'Ja', a: 'Rato', el: 'Água', hid: 9 }, { h: '丑', k: 'Chuk', a: 'Boi', el: 'Terra', hid: 5 },
    { h: '寅', k: 'In', a: 'Tigre', el: 'Madeira', hid: 0 }, { h: '卯', k: 'Myo', a: 'Coelho', el: 'Madeira', hid: 1 },
    { h: '辰', k: 'Jin', a: 'Dragão', el: 'Terra', hid: 4 }, { h: '巳', k: 'Sa', a: 'Serpente', el: 'Fogo', hid: 2 },
    { h: '午', k: 'O', a: 'Cavalo', el: 'Fogo', hid: 3 }, { h: '未', k: 'Mi', a: 'Cabra', el: 'Terra', hid: 5 },
    { h: '申', k: 'Sin', a: 'Macaco', el: 'Metal', hid: 6 }, { h: '酉', k: 'Yu', a: 'Galo', el: 'Metal', hid: 7 },
    { h: '戌', k: 'Sul', a: 'Cão', el: 'Terra', hid: 4 }, { h: '亥', k: 'Hae', a: 'Porco', el: 'Água', hid: 8 }
  ];
  const ELS = ['Madeira', 'Fogo', 'Terra', 'Metal', 'Água'];
  const EL_TXT = {
    Madeira: 'crescimento, planejamento e iniciativa', Fogo: 'expressão, calor e visibilidade', Terra: 'estabilidade, cuidado e confiança',
    Metal: 'clareza, disciplina e decisão', 'Água': 'sabedoria, adaptação e intuição'
  };
  const GODS = {
    bigyeon: { k: '비견 Bigyeon', n: 'Companheiro', t: 'autonomia, amizades e parcerias entre iguais; também competição' },
    geopjae: { k: '겁재 Geopjae', n: 'Rival', t: 'ousadia e força de vontade; cuidado com gastos e disputas' },
    siksin: { k: '식신 Siksin', n: 'Expressão', t: 'produção, prazer, talento e conforto; bom para criar e cuidar de si' },
    sanggwan: { k: '상관 Sanggwan', n: 'Talento rebelde', t: 'criatividade afiada, fala e quebra de regras; atenção ao tom' },
    pyeonjae: { k: '편재 Pyeonjae', n: 'Riqueza indireta', t: 'oportunidades, negócios e movimento de dinheiro; vida social ativa' },
    jeongjae: { k: '정재 Jeongjae', n: 'Riqueza direta', t: 'renda estável, organização financeira e compromisso' },
    pyeongwan: { k: '편관 Pyeongwan', n: 'Pressão', t: 'desafios, cobranças e coragem; disciplina transforma pressão em conquista' },
    jeonggwan: { k: '정관 Jeonggwan', n: 'Autoridade', t: 'reconhecimento, cargos, regras e reputação; para mulheres, também parceria' },
    pyeonin: { k: '편인 Pyeonin', n: 'Recurso indireto', t: 'intuição, estudos não convencionais e introspecção' },
    jeongin: { k: '정인 Jeongin', n: 'Recurso direto', t: 'apoio, estudo, diplomas, mãe e mentores' }
  };
  function tenGod(dm, stemIdx) {
    const a = STEMS[dm], b = STEMS[stemIdx];
    const ea = ELS.indexOf(a.el), eb = ELS.indexOf(b.el), same = a.yang === b.yang;
    const r = (eb - ea + 5) % 5; // 0 mesmo, 1 eu gero, 2 eu controlo, 3 me controla, 4 me gera
    return GODS[[['bigyeon', 'geopjae'], ['siksin', 'sanggwan'], ['pyeonjae', 'jeongjae'], ['pyeongwan', 'jeonggwan'], ['pyeonin', 'jeongin']][r][same ? 0 : 1]];
  }
  function jdn(y, m, d) { const a = Math.floor((14 - m) / 12), yy = y + 4800 - a, mm = m + 12 * a - 3; return d + Math.floor((153 * mm + 2) / 5) + 365 * yy + Math.floor(yy / 4) - Math.floor(yy / 100) + Math.floor(yy / 400) - 32045; }
  function dayPillar(y, m, d) { const i = (jdn(y, m, d) + 49) % 60; return { s: i % 10, b: i % 12 }; }
  function yearPillarFor(y) { return { s: ((y - 4) % 10 + 10) % 10, b: ((y - 4) % 12 + 12) % 12 }; }
  function sajuYearMonth(date) {
    const sun = norm(A.SunPosition(date).elon);
    const y = new Date(date).getUTCFullYear();
    const lichun = A.SearchSunLongitude(315, new Date(Date.UTC(y, 0, 20)), 40).date;
    const sy = date < lichun ? y - 1 : y;
    const yp = yearPillarFor(sy);
    const idx = Math.floor(norm(sun - 315) / 30); // 0 = 寅
    const mb = (2 + idx) % 12;
    const ms = (((yp.s % 5) * 2 + 2) + idx) % 10;
    return { year: yp, month: { s: ms, b: mb }, sajuYear: sy };
  }
  function solarParts(dateUtc, lon) { // hora solar média local
    const t = new Date(dateUtc.getTime() + lon / 15 * 3600000);
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: t.getUTCHours(), mi: t.getUTCMinutes() };
  }
  function saju(profile) {
    const known = !profile.timeUnknown;
    const date = localToUtc(profile.date, known ? profile.time : '12:00', profile.place.tz);
    const ym = sajuYearMonth(date);
    const sp = known ? solarParts(date, profile.place.lon) : (() => { const [y, m, d] = profile.date.split('-').map(Number); return { y, m, d, h: 12, mi: 0 }; })();
    const dp = dayPillar(sp.y, sp.m, sp.d);
    let hp = null;
    if (known) { const hb = Math.floor((sp.h + 1) / 2) % 12; hp = { s: ((dp.s % 5) * 2 + hb) % 10, b: hb }; }
    const pillars = [
      { n: 'Hora', ...(hp || {}), missing: !hp }, { n: 'Dia', ...dp }, { n: 'Mês', ...ym.month }, { n: 'Ano', ...ym.year }
    ];
    const dm = dp.s;
    const count = { Madeira: 0, Fogo: 0, Terra: 0, Metal: 0, 'Água': 0 };
    pillars.forEach(p => { if (p.missing) return; count[STEMS[p.s].el]++; count[BRANCHES[p.b].el]++; });
    // Grandes ciclos (대운)
    const female = profile.sex !== 'M';
    const yangYear = STEMS[ym.year.s].yang;
    const forward = (yangYear && !female) || (!yangYear && female);
    const sun = norm(A.SunPosition(date).elon);
    let target = 315 + Math.floor(norm(sun - 315) / 30) * 30; // início do mês atual
    let termDate;
    if (forward) termDate = A.SearchSunLongitude(norm(target + 30), date, 40).date;
    else termDate = A.SearchSunLongitude(norm(target), new Date(date.getTime() - 40 * DAY), 40).date;
    const days = Math.abs(termDate - date) / DAY;
    const startAge = Math.max(1, Math.round(days / 3));
    const luck = [];
    for (let i = 1; i <= 9; i++) {
      const k = forward ? i : -i;
      const s = ((ym.month.s + k) % 10 + 10) % 10, b = ((ym.month.b + k) % 12 + 12) % 12;
      luck.push({ age: startAge + (i - 1) * 10, s, b, god: tenGod(dm, s) });
    }
    return {
      pillars: pillars.map(p => p.missing ? p : { ...p, stem: STEMS[p.s], branch: BRANCHES[p.b], godStem: p.n === 'Dia' ? null : tenGod(dm, p.s), godBranch: tenGod(dm, BRANCHES[p.b].hid) }),
      dm, dayMaster: STEMS[dm], count, luck, forward, startAge, sajuYear: ym.sajuYear
    };
  }
  const CLASH = (a, b) => Math.abs(a - b) === 6;
  const HARM = { 0: 1, 1: 0, 2: 11, 11: 2, 3: 10, 10: 3, 4: 9, 9: 4, 5: 8, 8: 5, 6: 7, 7: 6 }; // 육합
  const OF = { Hora: 'da hora', Dia: 'do dia', 'Mês': 'do mês', Ano: 'do ano' };
  function sajuPeriod(sj, s, b) {
    const god = tenGod(sj.dm, s), godB = tenGod(sj.dm, BRANCHES[b].hid);
    const notes = [];
    sj.pillars.forEach(p => {
      if (p.missing) return;
      if (CLASH(p.b, b)) notes.push(`choque (충) com o ramo ${OF[p.n]} (${BRANCHES[p.b].a}): mudanças e movimento nessa área`);
      else if (HARM[p.b] === b) notes.push(`combinação (합) com o ramo ${OF[p.n]} (${BRANCHES[p.b].a}): união e acordos`);
    });
    return { s, b, stem: STEMS[s], branch: BRANCHES[b], god, godB, notes };
  }
  function sajuYear(sj, y) { const p = yearPillarFor(y); return sajuPeriod(sj, p.s, p.b); }
  function sajuMonths(sj, y) { // meses solares do ano saju y (começa em 立春)
    const out = []; let t = A.SearchSunLongitude(315, new Date(Date.UTC(y, 0, 20)), 40).date;
    const yp = yearPillarFor(y);
    for (let i = 0; i < 12; i++) {
      const next = A.SearchSunLongitude(norm(315 + (i + 1) * 30), new Date(t.getTime() + 20 * DAY), 20).date;
      const s = (((yp.s % 5) * 2 + 2) + i) % 10, b = (2 + i) % 12;
      out.push({ start: t, end: next, ...sajuPeriod(sj, s, b) });
      t = next;
    }
    return out;
  }
  function sajuDay(sj, ymd) { const [y, m, d] = ymd.split('-').map(Number); const p = dayPillar(y, m, d); return sajuPeriod(sj, p.s, p.b); }

  // ---------- Lua ----------
  const PHASES = ['Lua Nova', 'Lua Crescente', 'Quarto Crescente', 'Crescente Gibosa', 'Lua Cheia', 'Minguante Gibosa', 'Quarto Minguante', 'Lua Minguante'];
  const PHASE_TXT = [
    'Começos e intenções. Bom para plantar ideias e definir o que você quer.', 'Coragem para dar os primeiros passos e reunir recursos.',
    'Hora de agir e decidir; obstáculos pedem ajuste.', 'Refinar, ajustar detalhes e persistir.',
    'Culminação e clareza. Emoções à flor da pele; colheita e revelações.', 'Compartilhar o que aprendeu, agradecer e distribuir.',
    'Revisar, soltar o que não serve e reorganizar.', 'Descanso, encerramento e silêncio antes do novo ciclo.'
  ];
  const PHASE_ICON = ['🌑', '🌒', '🌓', '🌔', '🌕', '🌖', '🌗', '🌘'];
  function moonInfo(date) {
    const ph = A.MoonPhase(date);
    const idx = Math.floor(norm(ph + 22.5) / 45) % 8;
    const ill = A.Illumination(A.Body.Moon, date).phase_fraction;
    const lon = bodyLon('Moon', date);
    return { phase: ph, idx, name: PHASES[idx], icon: PHASE_ICON[idx], text: PHASE_TXT[idx], ill, lon, sign: signOf(lon) };
  }
  const QNAMES = ['Lua Nova', 'Quarto Crescente', 'Lua Cheia', 'Quarto Minguante'];
  function moonQuarters(from, to) {
    const out = []; let q = A.SearchMoonQuarter(from);
    while (q.time.date < to) { out.push({ q: q.quarter, n: QNAMES[q.quarter], icon: PHASE_ICON[q.quarter * 2], date: q.time.date, lon: bodyLon('Moon', q.time.date) }); q = A.NextMoonQuarter(q); }
    return out;
  }
  function eclipses(from, to) {
    const out = []; const KIND = { penumbral: 'penumbral', partial: 'parcial', total: 'total', annular: 'anular', hybrid: 'híbrido' };
    let l = A.SearchLunarEclipse(from);
    while (l.peak.date < to) { out.push({ type: 'Lunar', kind: KIND[l.kind] || l.kind, date: l.peak.date, lon: bodyLon('Moon', l.peak.date) }); l = A.NextLunarEclipse(l.peak); }
    let s = A.SearchGlobalSolarEclipse(from);
    while (s.peak.date < to) { out.push({ type: 'Solar', kind: KIND[s.kind] || s.kind, date: s.peak.date, lon: bodyLon('Sun', s.peak.date) }); s = A.NextGlobalSolarEclipse(s.peak); }
    return out.sort((a, b) => a.date - b.date);
  }

  // ---------- Trânsitos e previsões ----------
  const TRANSIT_RULES = {
    Sun: [0, 180], Mercury: [0], Venus: [0], Mars: [0, 90, 180],
    Jupiter: [0, 60, 90, 120, 180], Saturn: [0, 60, 90, 120, 180], Uranus: [0, 90, 120, 180], Neptune: [0, 90, 120, 180], Pluto: [0, 90, 120, 180]
  };
  const NATAL_TARGETS = ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'ASC', 'MC'];
  const WEIGHT = { Sun: 1, Mercury: 1, Venus: 1, Mars: 2, Jupiter: 3, Saturn: 3, Uranus: 3, Neptune: 3, Pluto: 3 };
  function series(id, from, to, step) {
    const ts = [], ls = [];
    for (let t = from.getTime() - step; t <= to.getTime() + step; t += step) { ts.push(t); ls.push(bodyLon(id, new Date(t))); }
    return { id, ts, ls };
  }
  function findHits(se, target, from, to) {
    const hits = [], { id, ts, ls } = se;
    for (let i = 1; i < ts.length; i++) {
      const f0 = diff(ls[i - 1], target), f1 = diff(ls[i], target);
      if (Math.sign(f0) !== Math.sign(f1) && Math.abs(f0 - f1) < 90) {
        let a = ts[i - 1], b = ts[i], fa = f0;
        for (let k = 0; k < 24; k++) { const m = (a + b) / 2, fm = diff(bodyLon(id, new Date(m)), target); if (Math.sign(fm) === Math.sign(fa)) { a = m; fa = fm; } else b = m; }
        const hit = new Date((a + b) / 2);
        if (hit >= from && hit < to) hits.push(hit);
      }
    }
    return hits;
  }
  function transitText(tp, asp, np) {
    const tone = { 'favorável': 'Período fluido: aproveite.', 'desafiador': 'Pede paciência e ajuste, mas traz crescimento.', 'intenso': 'Tema em evidência: tudo se intensifica.' }[asp.tone];
    const area = np.house && !['ASC', 'MC'].includes(np.id) ? ` Área tocada: ${HOUSES[np.house - 1]}.` : '';
    return `${tp.n} (${tp.tr}) ${asp.v} ${np.f ? 'sua' : 'seu'} ${np.n} natal (${np.t}).${area} ${tone}`;
  }
  function yearForecast(nat, year) {
    const from = new Date(Date.UTC(year, 0, 1, 3)), to = new Date(Date.UTC(year + 1, 0, 1, 3));
    const ev = [];
    const targets = nat.bodies.filter(b => NATAL_TARGETS.includes(b.id));
    const SE = {};
    for (const id of Object.keys(TRANSIT_RULES)) SE[id] = series(id, from, to, ['Uranus', 'Neptune', 'Pluto', 'Saturn', 'Jupiter'].includes(id) ? 2 * DAY : DAY);
    for (const [tid, asps] of Object.entries(TRANSIT_RULES)) {
      const tp = PLANETS.find(p => p.id === tid);
      for (const nb of targets) for (const a of asps) {
        const angs = a === 0 || a === 180 ? [a] : [a, -a];
        for (const ang of angs) for (const hit of findHits(SE[tid], norm(nb.lon + ang), from, to)) {
          const asp = ASPECTS.find(x => x.a === a);
          let title = `${tp.n} ${asp.n} ${nb.n}`;
          if (tid === 'Sun' && nb.id === 'Sun' && a === 0) title = 'Retorno Solar (seu aniversário astrológico)';
          if (tid === 'Saturn' && nb.id === 'Saturn' && a === 0) title = 'Retorno de Saturno';
          if (tid === 'Jupiter' && nb.id === 'Jupiter' && a === 0) title = 'Retorno de Júpiter';
          const win = transitWindow(tid, norm(nb.lon + ang), hit, ORB[tid]);
          const bad = asp.tone === 'desafiador' || (a === 0 && CONJ_SCORE[tid] < 0);
          ev.push({ kind: 'transit', date: hit, from: win.from, until: win.until, tip: bad ? TIPS[tid] : null, title, glyph: tp.g + asp.g + nb.g, tone: asp.tone, weight: WEIGHT[tid] + (['Sun', 'Moon', 'ASC', 'MC'].includes(nb.id) ? 1 : 0), text: transitText(tp, asp, nb), t: tid, n: nb.id, a });
        }
      }
    }
    // Lunações e eclipses nas suas casas
    moonQuarters(from, to).filter(q => q.q === 0 || q.q === 2).forEach(q => {
      const h = nat.houses ? houseOf(q.lon, nat.houses.cusps) : null;
      ev.push({ kind: 'moon', date: q.date, title: `${q.n} em ${SIGNS[signOf(q.lon)].n}`, glyph: q.icon, tone: 'lua', weight: 1, text: (q.q === 0 ? 'Bom momento para intenções' : 'Momento de colheita e clareza') + (h ? ` sobre ${HOUSES[h - 1]} (casa ${h}).` : '.') });
    });
    eclipses(from, to).forEach(e => {
      const h = nat.houses ? houseOf(e.lon, nat.houses.cusps) : null;
      ev.push({ kind: 'eclipse', date: e.date, title: `Eclipse ${e.type} ${e.kind} em ${SIGNS[signOf(e.lon)].n}`, glyph: e.type === 'Solar' ? '🌑' : '🌕', tone: 'intenso', weight: 3, text: 'Eclipses aceleram viradas e encerramentos' + (h ? `, aqui em ${HOUSES[h - 1]} (casa ${h}).` : '.') });
    });
    // Retrogradações e mudanças de signo/casa dos planetas lentos e pessoais
    for (const id of ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn']) {
      const tp = PLANETS.find(p => p.id === id);
      let prevR = null, prevS = null, prevH = null;
      const se = SE[id], stp = se.ts[1] - se.ts[0];
      for (let i = 1; i < se.ts.length - 1; i++) {
        const t = se.ts[i]; if (t < from.getTime() || t >= to.getTime()) continue;
        const d = new Date(t), l = se.ls[i], r = diff(se.ls[i + 1], l) < 0, s = signOf(l); void stp;
        const h = nat.houses ? houseOf(l, nat.houses.cusps) : null;
        if (prevR !== null && r !== prevR) ev.push({ kind: 'station', date: d, until: r ? retroUntil(id, d) : null, tip: r ? ({ Mercury: 'Ótimo momento para revisar, reorganizar e retomar contatos antigos.', Venus: 'Reflita sobre o que você realmente valoriza antes de grandes compras ou decisões no amor.', Mars: 'Ajuste a estratégia em vez de forçar: prepare o próximo grande passo.', Jupiter: 'Hora de crescer por dentro: estudo, fé e revisão de planos.', Saturn: 'Revise compromissos e estruturas; refaça com calma o que estava frágil.' })[id] : null, title: `${tp.n} ${r ? 'fica retrógrado' : 'volta a andar direto'} em ${SIGNS[s].n}`, glyph: tp.g + (r ? '℞' : 'D'), tone: r ? 'desafiador' : 'favorável', weight: id === 'Mercury' || id === 'Venus' || id === 'Mars' ? 2 : 1, text: r ? `Revisão de ${tp.tr}. Evite pressa; retome o que ficou pendente${h ? ', especialmente em ' + HOUSES[h - 1] : ''}.` : `Os assuntos de ${tp.tr} voltam a fluir.` });
        if (prevS !== null && s !== prevS && ['Jupiter', 'Saturn'].includes(id)) ev.push({ kind: 'ingress', date: d, title: `${tp.n} entra em ${SIGNS[s].n}`, glyph: tp.g + SIGNS[s].g, tone: 'intenso', weight: 2, text: `${tp.n} muda de signo: novo clima para ${tp.tr}.` });
        if (prevH !== null && h !== prevH && ['Jupiter', 'Saturn'].includes(id)) ev.push({ kind: 'ingress', date: d, title: `${tp.n} entra na sua casa ${h}`, glyph: tp.g + ' ' + h, tone: id === 'Jupiter' ? 'favorável' : 'desafiador', weight: 2, text: `${id === 'Jupiter' ? 'Expansão e oportunidades' : 'Responsabilidade e amadurecimento'} em ${HOUSES[h - 1]}.` });
        prevR = r; prevS = s; prevH = h;
      }
    }
    return ev.sort((a, b) => a.date - b.date);
  }
  function activeTransits(nat, date) {
    const out = [], targets = nat.bodies.filter(b => NATAL_TARGETS.includes(b.id));
    for (const [tid, asps] of Object.entries(TRANSIT_RULES)) {
      if (tid === 'Sun') continue;
      const tp = PLANETS.find(p => p.id === tid), l = bodyLon(tid, date);
      const orbMax = { Mercury: 1.5, Venus: 1.5, Mars: 2, Jupiter: 2, Saturn: 2, Uranus: 1.5, Neptune: 1.5, Pluto: 1.5 }[tid];
      for (const nb of targets) for (const a of asps) {
        const sep = Math.abs(diff(l, nb.lon)), orb = Math.abs(sep - a);
        if (orb <= orbMax) { const asp = ASPECTS.find(x => x.a === a); out.push({ title: `${tp.n} ${asp.n} ${nb.n}`, glyph: tp.g + asp.g + nb.g, tone: asp.tone, orb, weight: WEIGHT[tid], text: transitText(tp, asp, nb), tid, nid: nb.id, a }); }
      }
    }
    // Lua do dia com pontos natais
    const ml = bodyLon('Moon', date);
    for (const nb of targets) for (const asp of ASPECTS) {
      if (asp.a === 60) continue;
      const orb = Math.abs(Math.abs(diff(ml, nb.lon)) - asp.a);
      if (orb <= 5) out.push({ title: `Lua ${asp.n} ${nb.n}`, glyph: '☽' + asp.g + nb.g, tone: asp.tone, orb, weight: 0, tid: 'Moon', nid: nb.id, a: asp.a, text: `Hoje as emoções tocam ${nb.f ? 'sua' : 'seu'} ${nb.n} (${nb.t}). Efeito passageiro, de horas.` });
    }
    return out.sort((a, b) => b.weight - a.weight || a.orb - b.orb);
  }
  function profection(nat, profile, date) {
    const [y, m, d] = profile.date.split('-').map(Number);
    let age = date.getFullYear() - y; if (date.getMonth() + 1 < m || (date.getMonth() + 1 === m && date.getDate() < d)) age--;
    const house = age % 12 + 1;
    const ascSign = nat.houses ? signOf(nat.houses.asc) : null;
    const sign = ascSign === null ? null : (ascSign + age) % 12;
    const RULER = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter'];
    return { age, house, sign, lord: sign === null ? null : PLANETS.find(p => p.id === RULER[sign]) };
  }
  function transitPositions(date, nat) {
    const pos = positions(date);
    return PLANETS.map(p => ({ ...p, lon: pos[p.id].lon, retro: pos[p.id].retro, sign: signOf(pos[p.id].lon), house: nat && nat.houses ? houseOf(pos[p.id].lon, nat.houses.cusps) : null }));
  }


  // ---------- Dia por áreas da vida ----------
  const AREAS = [
    { k: 'pessoal', n: 'Pessoal', em: 'a vida pessoal', i: '🌱', t: ['Sua energia está a favor: invista em você, no seu corpo e no que te dá alegria.', 'Dia estável. Pequenos cuidados com você (água, sono, uma pausa) fazem diferença.', 'Dia mais pesado por dentro. Seja gentil com você: diminua o ritmo, descanse e lembre que fases difíceis também fortalecem.'] },
    { k: 'profissional', n: 'Profissional', em: 'o trabalho', i: '💼', t: ['Bom dia para se mostrar: apresente ideias, peça o que precisa e avance nos projetos.', 'Trabalho no ritmo normal: foque no que está em andamento e feche pendências.', 'Pode haver cobrança ou atrito. Responda com calma, revise antes de enviar e mostre firmeza com elegância: é assim que se constrói respeito.'] },
    { k: 'dinheiro', n: 'Dinheiro', em: 'o dinheiro', i: '💰', t: ['Favorável para negociar, receber e planejar: dê um passo concreto rumo às suas metas.', 'Sem grandes movimentos: bom dia para acompanhar gastos e manter o controle.', 'Segure compras por impulso e acordos apressados. Olhe as contas com carinho: clareza hoje é tranquilidade amanhã.'] },
    { k: 'social', n: 'Social e amor', em: 'a vida social e o amor', i: '🤝', t: ['Conversas e encontros fluem: aproxime-se de quem você gosta e deixe o carinho aparecer.', 'Convívio tranquilo: um gesto simples de atenção já aquece as relações.', 'Sensibilidade em alta nos contatos. Escute antes de responder e escolha palavras gentis: relações maduras crescem com cuidado.'] }
  ];
  const HOUSE_AREA = [null, 'pessoal', 'dinheiro', 'social', 'pessoal', 'social', 'profissional', 'social', 'dinheiro', 'pessoal', 'profissional', 'social', 'pessoal'];
  const POINT_AREA = { Sun: ['pessoal'], Moon: ['pessoal'], ASC: ['pessoal'], MC: ['profissional'], Mercury: ['profissional', 'social'], Venus: ['social', 'dinheiro'], Mars: ['pessoal', 'profissional'], Jupiter: ['dinheiro'], Saturn: ['profissional'] };
  const CONJ_SCORE = { Venus: 1, Jupiter: 1, Moon: 0.3, Mercury: 0.3, Sun: 0.3, Neptune: 0, Mars: -0.5, Saturn: -0.7, Uranus: -0.5, Pluto: -0.5 };
  const TW = { Moon: 0.6, Mercury: 1, Venus: 1, Mars: 1.2, Jupiter: 1.5, Saturn: 1.5, Uranus: 1, Neptune: 1, Pluto: 1 };
  const TIPS = {
    Saturn: 'Encare como treino de maturidade: um passo firme por dia e limites claros constroem algo que dura.',
    Mars: 'Canalize a energia em movimento físico ou numa tarefa difícil, e respire antes de responder.',
    Pluto: 'É tempo de soltar o que já não cabe. O que sai abre espaço para uma versão mais forte de você.',
    Uranus: 'Deixe espaço para o imprevisto e experimente algo novo: flexibilidade é o seu superpoder agora.',
    Neptune: 'Confirme os fatos antes de decidir e use a sensibilidade para criar, meditar ou ajudar alguém.',
    Moon: 'É passageiro: acolha o que sentir, sem tomar decisões grandes no impulso.',
    Mercury: 'Releia, confirme e escute mais do que fala. Clareza hoje evita retrabalho amanhã.',
    Venus: 'Escolha o prazer com consciência: o que realmente te faz bem, sem excessos.',
    Jupiter: 'Mire alto, mas com os pés no chão: cuidado com promessas e gastos grandes demais.',
    Sun: 'Cuide da sua energia: descanse e não queira provar nada a ninguém.'
  };
  const ORB = { Sun: 1, Moon: 5, Mercury: 1.5, Venus: 1.5, Mars: 2, Jupiter: 2, Saturn: 2, Uranus: 1.5, Neptune: 1.5, Pluto: 1.5 };
  const STEP = { Moon: 3600000, Sun: DAY / 4, Mercury: DAY / 4, Venus: DAY / 4, Mars: DAY / 2, Jupiter: DAY, Saturn: DAY, Uranus: DAY, Neptune: DAY, Pluto: DAY };
  function transitWindow(id, target, date, orb) {
    const st = STEP[id], inOrb = t => Math.abs(diff(bodyLon(id, new Date(t)), target)) <= orb;
    let a = date.getTime(), b = a;
    for (let i = 0; i < 900 && inOrb(a - st); i++) a -= st;
    for (let i = 0; i < 900 && inOrb(b + st); i++) b += st;
    return { from: new Date(a), until: new Date(b) };
  }
  function houseUntil(id, date, cusps) {
    const st = { Moon: 3600000, Sun: DAY / 2, Mercury: DAY / 2, Venus: DAY / 2, Mars: DAY, Jupiter: 2 * DAY }[id];
    const h0 = houseOf(bodyLon(id, date), cusps); let t = date.getTime();
    for (let i = 0; i < 500; i++) { t += st; if (houseOf(bodyLon(id, new Date(t)), cusps) !== h0) return new Date(t - st); }
    return null;
  }
  function retroUntil(id, date) {
    let t = date.getTime();
    for (let i = 0; i < 400; i++) { t += DAY / 2; if (diff(bodyLon(id, new Date(t + DAY / 4)), bodyLon(id, new Date(t))) >= 0) return new Date(t); }
    return null;
  }
  function phaseUntil(date) {
    const q = A.SearchMoonQuarter(date);
    return { date: q.time.date, name: QNAMES[q.quarter] };
  }
  const SAJU_AREA = {
    bigyeon: { social: [0.6, 'amigos, parcerias e gente parecida com você'], dinheiro: [-0.3, 'dinheiro tende a ser dividido', 'Combine valores antes: dividir pode ser parceria, não perda.'] },
    geopjae: { dinheiro: [-1, 'risco de gastos impulsivos e disputas por recursos', 'Antes de comprar, espere 24 horas. Use essa garra numa meta sua, não para competir.'], pessoal: [0.5, 'força de vontade em alta'], social: [-0.3, 'clima de competição', 'Troque a comparação por colaboração: o sucesso de alguém não diminui o seu.'] },
    siksin: { pessoal: [1, 'prazer, conforto e boa disposição'], profissional: [0.5, 'produtividade e talento fluindo'] },
    sanggwan: { profissional: [-0.7, 'tendência a bater de frente com regras e chefias', 'Transforme a vontade de discordar numa proposta concreta: criatividade com bom tom abre portas.'], pessoal: [0.3, 'criatividade afiada'], social: [-0.3, 'fala afiada', 'Diga o que pensa, mas com leveza: a sua verdade chega mais longe quando é gentil.'] },
    pyeonjae: { dinheiro: [1, 'oportunidades e movimento de dinheiro'], social: [0.7, 'vida social ativa'] },
    jeongjae: { dinheiro: [1, 'renda estável e organização financeira'], profissional: [0.3, 'trabalho constante rende'] },
    pyeongwan: { profissional: [-0.7, 'pressão e cobranças', 'A pressão é treino: priorize o essencial e reconheça o quanto você já dá conta.'], pessoal: [-0.5, 'cansaço', 'Dose o esforço e guarde um tempo só seu para recarregar.'] },
    jeonggwan: { profissional: [1, 'reconhecimento, cargos e boa reputação'], social: [0.3, 'parcerias formais favorecidas'] },
    pyeonin: { pessoal: [0.5, 'intuição e introspecção'], social: [-0.3, 'vontade de se recolher', 'Tudo bem se recolher: uma mensagem carinhosa já mantém o laço, sem obrigação de estar presente.'] },
    jeongin: { pessoal: [0.7, 'apoio e acolhimento'], profissional: [0.5, 'bom para estudar e aprender'] }
  };
  const PILLAR_AREA = { Hora: 'pessoal', Dia: 'pessoal', 'Mês': 'profissional', Ano: 'social' };
  const godKey = g => Object.keys(GODS).find(k => GODS[k] === g);
  function dayAreas(nat, sj, ymd, date) {
    const why = { pessoal: [], profissional: [], dinheiro: [], social: [] };
    const endOfDay = (() => { const d = new Date(date); d.setHours(23, 59, 0, 0); return d; })();
    const add = (areas, src, text, sc, w, extra) => [...new Set(areas)].forEach(a => a && why[a] && why[a].push({ src, text, s: sc * w, ...extra }));
    const P = id => PLANETS.find(p => p.id === id);
    const houses = nat.houses;
    // Lua do dia
    const mi = moonInfo(date);
    if (houses) { const h = houseOf(mi.lon, houses.cusps); add([HOUSE_AREA[h]], 'Lua', `A Lua passa pela sua casa ${h} (${HOUSES[h - 1]}) e põe o foco aí.`, 0.4, 1, { until: houseUntil('Moon', date, houses.cusps) }); }
    // Trânsitos ativos (planetas e Lua)
    activeTransits(nat, date).forEach(x => {
      const nb = nat.bodies.find(b => b.id === x.nid); if (!nb) return;
      const sc = x.a === 0 ? CONJ_SCORE[x.tid] : (x.tone === 'favorável' ? 1 : -1);
      const tp = P(x.tid), asp = ASPECTS.find(a => a.a === x.a);
      const verb = sc > 0.2 ? 'favorece' : sc < -0.2 ? 'tensiona' : 'mexe com';
      const base = `${tp.n} em ${asp.n} com ${nb.f ? 'sua' : 'seu'} ${nb.n} natal ${verb} ${nb.t}.`;
      const l = bodyLon(x.tid, date), target = [nb.lon + x.a, nb.lon - x.a].map(norm).sort((p, q) => Math.abs(diff(l, p)) - Math.abs(diff(l, q)))[0];
      const win = transitWindow(x.tid, target, date, x.tid === 'Moon' ? 5 : ORB[x.tid]);
      const extra = { until: win.until, from: win.from, tip: sc < -0.2 ? TIPS[x.tid] : null };
      const direct = POINT_AREA[x.nid] || [];
      add(direct, tp.n, base, sc, TW[x.tid], extra);
      const ha = nb.house && !['ASC', 'MC'].includes(nb.id) ? HOUSE_AREA[nb.house] : null;
      if (ha && !direct.includes(ha)) add([ha], tp.n, `${base} No seu mapa, ${nb.f ? 'sua' : 'seu'} ${nb.n} fica na casa ${nb.house} (${HOUSES[nb.house - 1]}), por isso afeta essa área.`, sc, TW[x.tid], extra);
    });
    // Planetas pessoais nas suas casas
    if (houses) {
      const tps = transitPositions(date, nat);
      const PH = { Sun: [0.3, 'ilumina'], Mercury: [0.2, 'movimenta conversas e papéis em'], Venus: [0.6, 'traz leveza e prazer para'], Mars: [0, 'acelera e esquenta'], Jupiter: [0.5, 'expande'] };
      tps.filter(p => PH[p.id]).forEach(p => add([HOUSE_AREA[p.house]], p.n, `${p.n} está na sua casa ${p.house} e ${PH[p.id][1]} ${HOUSES[p.house - 1]}.`, PH[p.id][0], 0.6, { until: houseUntil(p.id, date, houses.cusps), tip: p.id === 'Mars' ? 'Use essa energia a seu favor: comece aquilo que você vem adiando nessa área.' : null }));
      const RET = { Mercury: [['profissional', 'social'], 'Mercúrio retrógrado: comunicação e combinados ficam mais confusos.', 'Ótimo momento para revisar, reorganizar e retomar contatos antigos. Releia antes de assinar.'], Venus: [['dinheiro', 'social'], 'Vênus retrógrada: valores e afetos em revisão.', 'Em vez de grandes compras ou decisões no amor, reflita sobre o que você realmente valoriza.'], Mars: [['pessoal', 'profissional'], 'Marte retrógrado: energia mais baixa e projetos mais lentos.', 'Ajuste a estratégia em vez de forçar: este é o tempo de preparar o próximo grande passo.'] };
      tps.filter(p => p.retro && RET[p.id]).forEach(p => add(RET[p.id][0], p.n, RET[p.id][1], -0.5, 1, { until: retroUntil(p.id, date), tip: RET[p.id][2] }));
    }
    // Saju do dia e do mês
    const sd = sajuDay(sj, ymd);
    const ms = sajuMonths(sj, date < A.SearchSunLongitude(315, new Date(Date.UTC(date.getFullYear(), 0, 20)), 40).date ? date.getFullYear() - 1 : date.getFullYear()).find(m => date >= m.start && date < m.end);
    const addGod = (g, label, w, until, today) => { const m = SAJU_AREA[godKey(g)]; Object.entries(m).forEach(([a, [sc, t, tip]]) => add([a], 'Saju', `${label} de ${g.n} (${g.k.split(' ')[0]}): ${t}.`, sc, w, { until, today, tip: sc < 0 ? tip : null })); };
    addGod(sd.god, 'Dia', 1, endOfDay, true); if (sd.godB !== sd.god) addGod(sd.godB, 'Ramo do dia', 0.5, endOfDay, true);
    if (ms) addGod(ms.god, 'Mês solar', 0.4, ms.end);
    sj.pillars.forEach(p => {
      if (p.missing) return;
      if (CLASH(p.b, sd.b)) add([PILLAR_AREA[p.n]], 'Saju', `O ${sd.branch.a} do dia choca (충) com o ramo ${OF[p.n]} (${BRANCHES[p.b].a}): agitação e mudanças de plano.`, -1, 1, { until: endOfDay, today: true, tip: 'Deixe uma folga na agenda: uma mudança de plano pode abrir espaço para algo melhor.' });
      else if (HARM[p.b] === sd.b) add([PILLAR_AREA[p.n]], 'Saju', `O ${sd.branch.a} do dia combina (합) com o ramo ${OF[p.n]} (${BRANCHES[p.b].a}): acordos e aproximação.`, 0.7, 1, { until: endOfDay, today: true });
    });
    const areas = AREAS.map(ar => {
      const all = why[ar.k].sort((a, b) => Math.abs(b.s) - Math.abs(a.s)), list = all.slice(0, 6);
      const score = all.reduce((t, x) => t + x.s, 0);
      const lv = score >= 1 ? 0 : score <= -1 ? 2 : 1;
      return { ...ar, score, lv, label: ['favorável', 'neutro', 'atenção'][lv], text: ar.t[lv], why: list };
    });
    const best = areas.filter(a => a.lv === 0).sort((a, b) => b.score - a.score)[0];
    const worst = areas.filter(a => a.lv === 2).sort((a, b) => a.score - b.score)[0];
    let summary = `${mi.name} em ${SIGNS[mi.sign].n}: o clima do dia fica ${SIGNS[mi.sign].k}. No saju, é um dia de ${sd.god.n.toLowerCase()}.`;
    if (best && worst) summary += ` O melhor campo hoje é ${best.em}; já ${worst.em} pede mais cuidado, e isso é um convite para agir com calma e intenção.`;
    else if (best) summary += ` O destaque positivo é ${best.em}${areas.filter(a => a.lv === 0).length > 1 ? ', com outras áreas também a favor' : ''}. Aproveite!`;
    else if (worst) summary += ` Dia para ir com calma, principalmente com ${worst.em}. Desacelerar também é uma forma de avançar.`;
    else summary += ' Um dia equilibrado, sem grandes picos: bom para a rotina.';
    return { summary, areas, monthUntil: ms ? ms.end : null };
  }

  root.AstralCalc = {
    SIGNS, PLANETS, HOUSES, ASPECTS, STEMS, BRANCHES, ELS, EL_TXT, GODS, PHASES,
    norm, diff, signOf, degIn, fmtPos, localToUtc, localParts, tzOffsetMin, bodyLon, positions, placidus, houseOf,
    natal, signText, aspectText, saju, sajuYear, sajuMonths, sajuDay, tenGod, dayPillar, yearPillarFor,
    moonInfo, dayAreas, AREAS, phaseUntil, TIPS, moonQuarters, eclipses, yearForecast, activeTransits, profection, transitPositions
  };
})(typeof window !== 'undefined' ? window : globalThis);
