/* Kit de propuestas de Tlatolli: interacción de demostración, sin dependencias. */
(() => {
  document.documentElement.classList.remove('no-js');
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Aviso flotante para botones que en el sitio real abrirían WhatsApp o un teléfono
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  document.body.append(toast);
  let timer;
  const say = (text) => {
    toast.textContent = text;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('show'), 4200);
  };
  $$('[data-demo]').forEach((el) => el.addEventListener('click', (e) => {
    e.preventDefault();
    say(el.dataset.demo || 'En el sitio real, este botón abre el WhatsApp del negocio con el mensaje listo.');
  }));

  // Pestañas del menú
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const show = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus(); show(next);
      });
    });
  });

  // Visor 3D en hoja inferior
  const modal = $('#visor');
  if (modal) {
    const mv = $('model-viewer', modal);
    const title = $('#visor-titulo', modal);
    let last;
    const open = (btn) => {
      last = btn;
      title.textContent = btn.dataset.name || 'Platillo';
      if (mv.getAttribute('src') !== btn.dataset.model) mv.setAttribute('src', btn.dataset.model);
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      $('.close', modal).focus();
    };
    const close = () => {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (last) last.focus();
    };
    $$('[data-model]').forEach((b) => b.addEventListener('click', () => open(b)));
    $$('[data-close]', modal).forEach((b) => b.addEventListener('click', close));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modal.hidden) close(); });
    const arBtn = $('.ar-btn', modal);
    if (arBtn) arBtn.addEventListener('click', () => {
      if (!mv.canActivateAR) say('Ábrelo en tu celular para verlo sobre tu mesa con la cámara. En computadora se ve en 3D.');
    });
  }

  // Armadores de mensaje: arman el texto que llegaría por WhatsApp
  $$('[data-builder]').forEach((form) => {
    const out = document.getElementById(form.dataset.builder);
    const tpl = form.dataset.template || '';
    const render = () => {
      const data = new FormData(form);
      let text = tpl;
      const keys = new Set([...tpl.matchAll(/\{(\w+)\}/g)].map((m) => m[1]));
      keys.forEach((k) => {
        const values = data.getAll(k).filter(Boolean);
        let v = values.join(', ');
        if (k.endsWith('fecha') && v) v = new Date(v + 'T12:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
        text = text.replaceAll('{' + k + '}', v || '…');
      });
      out.textContent = text.replace(/…\./g, '…');
      $$('output[data-for]', form).forEach((o) => { o.textContent = form.elements[o.dataset.for].value + (o.dataset.suffix || ''); });
    };
    form.addEventListener('input', render);
    form.addEventListener('change', render);
    form.addEventListener('submit', (e) => e.preventDefault());
    render();
  });

  // Pedido a casa: arma el pedido y el mensaje de WhatsApp
  const order = $('[data-order]');
  if (order) {
    const items = new Map();
    const out = document.getElementById(order.dataset.order);
    const list = $('#order-list', order);
    const sugWrap = $('.suggest', order);
    const sug = $('#order-suggest', order);
    const sugList = JSON.parse(order.dataset.suggest || '[]');
    const colWrap = $('#f-col-wrap', order);
    const pill = $('.cart-pill');
    const count = $('#cart-count');
    const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const render = () => {
      const data = new FormData(order);
      const n = [...items.values()].reduce((a, b) => a + b, 0);
      list.innerHTML = items.size
        ? [...items].map(([name, q]) => `<li><span>${esc(name)}</span><span class="qty"><button type="button" data-q="-1" data-n="${esc(name)}" aria-label="Quitar uno">−</button><b>${q}</b><button type="button" data-q="1" data-n="${esc(name)}" aria-label="Agregar uno">+</button></span></li>`).join('')
        : '<li class="muted">Agrega platillos desde el menú con <b>+ Agregar</b>.</li>';
      const left = sugList.filter((x) => !items.has(x));
      sugWrap.hidden = !items.size || !left.length;
      sug.innerHTML = left.map((x) => `<span class="opt"><button type="button" data-sug="${esc(x)}">+ ${esc(x)}</button></span>`).join('');
      const domicilio = data.get('entrega') === 'A domicilio';
      colWrap.hidden = !domicilio;
      const lines = items.size ? [...items].map(([name, q]) => `• ${q} ${name}`).join('\n') : '• …';
      let text = `Hola, ${order.dataset.business}. Quiero pedir:\n${lines}\n`;
      text += domicilio ? `Entrega: a domicilio en ${data.get('colonia') || '…'}.\n` : 'Entrega: paso a recoger.\n';
      if (data.get('notas')) text += `Notas: ${data.get('notas')}.\n`;
      text += `Soy ${data.get('nombre') || '…'}.`;
      out.textContent = text.replace(/\.\./g, '.').replace(/…\./g, '…');
      if (pill) { pill.hidden = !n; count.textContent = n; }
      $$('[data-add]').forEach((b) => b.classList.toggle('added', items.has(b.dataset.add)));
    };
    const add = (name, d = 1) => {
      const q = (items.get(name) || 0) + d;
      if (q > 0) items.set(name, q); else items.delete(name);
      render();
    };
    $$('[data-add]').forEach((b) => b.addEventListener('click', () => { add(b.dataset.add); say(`${b.dataset.add} va en tu pedido.`); }));
    const cur = $('[data-add-current]');
    if (cur) cur.addEventListener('click', () => { const t = $('#visor-titulo').textContent; add(t); say(`${t} va en tu pedido.`); });
    order.addEventListener('click', (e) => {
      const q = e.target.closest('[data-q]');
      if (q) add(q.dataset.n, Number(q.dataset.q));
      const s = e.target.closest('[data-sug]');
      if (s) add(s.dataset.sug);
    });
    order.addEventListener('input', render);
    order.addEventListener('change', render);
    order.addEventListener('submit', (e) => e.preventDefault());
    render();
  }

  // Aparición suave
  const els = $$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach((el) => io.observe(el));
  } else {
    els.forEach((el) => el.classList.add('in'));
  }
})();
