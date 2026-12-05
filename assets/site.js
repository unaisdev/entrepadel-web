/* Entrepadel · script común de la web.
   Todo lo que hay que rellenar está en CONFIG. Lo que esté vacío no se muestra. */
const CONFIG = {
  // ID del formulario de Tally: es la parte final del enlace (https://tally.so/r/XXXXXX -> 'XXXXXX').
  // El formulario necesita un campo oculto llamado "perfil" (valores: jugador, entrenador, club).
  tallyFormId: 'DqdjQN',
  email: 'hola.entrepadel@gmail.com',      // p. ej. 'hola@entrepadel.es'
  whatsapp: '34697727280',   // solo números con prefijo, p. ej. '34600000000'
  instagram: 'unaicanales'   // usuario sin @, p. ej. 'entrepadel'
};

(() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  const contactButtons = (cls = '') => {
    const b = [];
    if (CONFIG.email) b.push(`<a class="btn ${cls}" href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
    if (CONFIG.whatsapp) b.push(`<a class="btn ghost" href="https://wa.me/${esc(CONFIG.whatsapp)}">WhatsApp</a>`);
    if (CONFIG.instagram) b.push(`<a class="btn ghost" href="https://instagram.com/${esc(CONFIG.instagram)}">Instagram</a>`);
    return b.join('');
  };

  // Enlaces de contacto (pie y bloques con data-contact)
  document.querySelectorAll('[data-contact]').forEach(el => {
    const html = contactButtons();
    el.innerHTML = html || '<span class="small">Muy pronto: email, WhatsApp e Instagram.</span>';
  });
  document.querySelectorAll('[data-contact-links]').forEach(el => {
    const l = [];
    if (CONFIG.email) l.push(`<a href="mailto:${esc(CONFIG.email)}">${esc(CONFIG.email)}</a>`);
    if (CONFIG.whatsapp) l.push(`<a href="https://wa.me/${esc(CONFIG.whatsapp)}">WhatsApp</a>`);
    if (CONFIG.instagram) l.push(`<a href="https://instagram.com/${esc(CONFIG.instagram)}">Instagram</a>`);
    el.innerHTML = l.join('') || '<span>Contacto: muy pronto</span>';
  });

  // Formulario de lista de espera (Tally)
  const PERFILES = {jugador: 'Soy jugador', entrenador: 'Soy entrenador', club: 'Tengo un club'};
  let tallyLoaded = false;
  const loadTally = () => {
    if (window.Tally) return window.Tally.loadEmbeds();
    if (tallyLoaded) return;
    tallyLoaded = true;
    const s = document.createElement('script');
    s.src = 'https://tally.so/widgets/embed.js';
    s.onload = () => window.Tally && window.Tally.loadEmbeds();
    document.body.appendChild(s);
  };

  const render = (box, perfil) => {
    const area = box.querySelector('.formarea');
    if (CONFIG.tallyFormId) {
      const src = `https://tally.so/embed/${encodeURIComponent(CONFIG.tallyFormId)}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1&perfil=${encodeURIComponent(perfil)}`;
      area.innerHTML = `<iframe data-tally-src="${src}" loading="lazy" title="Formulario de lista de espera de Entrepadel (${esc(PERFILES[perfil])})"></iframe>`;
      loadTally();
    } else {
      const c = contactButtons('dark');
      area.innerHTML = `<div class="soon"><b>El formulario se abre muy pronto</b>` +
        `<p>Estamos terminando de prepararlo. ${c ? 'Mientras tanto, puedes escribirnos:' : 'Vuelve en unos días.'}</p>` +
        (c ? `<div class="contact">${c}</div>` : '') + `</div>`;
    }
  };

  document.querySelectorAll('[data-waitlist]').forEach(box => {
    const fixed = box.dataset.waitlist;
    if (fixed) return render(box, fixed);
    // Home: la persona elige su perfil
    const sw = box.querySelector('.switch');
    sw.innerHTML = Object.entries(PERFILES).map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join('');
    const pick = k => {
      sw.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === k));
      render(box, k);
    };
    sw.addEventListener('click', e => { const b = e.target.closest('button'); if (b) pick(b.dataset.k); });
    pick('jugador');
  });

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
