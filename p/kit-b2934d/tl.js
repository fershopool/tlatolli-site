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

/* Ronda 4: súper filtro de clientes, recorrido de salones, fecha del hero y dudas. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const toast = $('.toast');
  const say = (t) => { if (!toast) return; toast.textContent = t; toast.classList.add('show'); clearTimeout(say.t); say.t = setTimeout(() => toast.classList.remove('show'), 4200); };
  const fmtDate = (v) => new Date(v + 'T12:00').toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
  const list = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const quizzes = $$('[data-quiz]').map((form) => {
    const steps = $$('.q-step', form);
    const done = $('.q-done', form);
    const next = $('.q-next', form);
    const back = $('.q-back', form);
    const count = $('.q-count b', form);
    const bar = $('.q-bar i', form);
    const nav = $('.q-nav', form);
    const out = document.getElementById(form.dataset.out);
    const pv = form.dataset.preview ? document.getElementById(form.dataset.preview) : null;
    const tpl = form.dataset.template || '';
    const N = steps.length;
    let idx = 0;
    let touched = false;

    const value = (k) => {
      const els = $$(`[name="${k}"]`, form);
      const vals = els.filter((e) => (e.type === 'radio' || e.type === 'checkbox') ? e.checked : true).map((e) => e.value.trim()).filter(Boolean);
      let v = vals.length > 1 ? list(vals) : (vals[0] || '');
      if (k.endsWith('fecha') && v) v = fmtDate(v);
      return v;
    };
    const fill = (str, blank) => str.replace(/\{(\w+)\}/g, (_, k) => value(k) || blank);
    const render = () => {
      let text = tpl.replace(/\[\[(.*?)\]\]/g, (_, seg) => [...seg.matchAll(/\{(\w+)\}/g)].every((m) => value(m[1])) ? fill(seg, '') : '');
      text = fill(text, '…').replace(/…\./g, '…').replace(/\s{2,}/g, ' ').trim();
      const any = $$('input', form).some((e) => (e.type === 'radio' || e.type === 'checkbox') ? e.checked : e.value.trim());
      if (out) { out.textContent = any ? text : 'Tu mensaje se va armando aquí con cada respuesta.'; out.classList.toggle('is-empty', !any); }
      // etiquetas y temperatura del cliente
      const on = $$('input:checked', form);
      const heat = on.reduce((a, e) => a + (+e.dataset.heat || 0), 0);
      const tags = [...new Set(on.map((e) => e.dataset.tag).filter(Boolean))];
      const hb = $('.q-heat', form);
      if (hb) {
        const lvl = heat >= 4 ? 'alta' : heat >= 2 ? 'media' : 'baja';
        hb.className = 'q-heat q-heat--' + lvl;
        hb.textContent = { alta: 'Prioridad alta', media: 'Interesado', baja: 'Explorando' }[lvl];
      }
      const tg = $('.q-tags', form);
      if (tg) tg.innerHTML = tags.map((t) => `<span>${t.replace(/[<>&]/g, '')}</span>`).join('');
      // recomendaciones del restaurante
      const recs = new Set(on.flatMap((e) => (e.dataset.rec || '').split('|')).filter(Boolean));
      $$('[data-recbtn]', form).forEach((b) => { b.hidden = !recs.has(b.dataset.add); });
      // vista previa del producto
      if (pv) on.forEach((e) => {
        if (e.dataset.slug) pv.dataset[e.name] = e.dataset.slug;
        if (e.dataset.color) pv.style.setProperty('--pv-' + e.name, e.dataset.color);
      });
    };
    const answered = (s) => s.hasAttribute('data-multi') || s.hasAttribute('data-final') || $$('input', s).some((e) => e.checked);
    const show = (i, focus = true) => {
      idx = Math.max(0, Math.min(i, N));
      steps.forEach((s, k) => { s.hidden = k !== idx; });
      const finished = idx === N;
      done.hidden = !finished;
      nav.hidden = finished;
      back.hidden = idx === 0;
      next.textContent = idx === N - 1 ? 'Ver mi mensaje' : 'Siguiente';
      if (count) count.textContent = Math.min(idx + 1, N);
      if (bar) bar.style.width = `${(Math.min(idx + (finished ? 1 : 0), N) / N) * 100}%`;
      form.classList.toggle('is-done', finished);
      render();
      if (focus && touched) {
        const target = finished ? done : $('.q-q', steps[idx]);
        target?.focus({ preventScroll: true });
        const top = form.getBoundingClientRect().top;
        if (top < 60 || top > innerHeight * 0.5) form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      }
    };
    const go = () => {
      touched = true;
      if (idx < N && !answered(steps[idx])) {
        steps[idx].classList.remove('shake'); void steps[idx].offsetWidth; steps[idx].classList.add('shake');
        say('Elige una opción para seguir.');
        return;
      }
      show(idx + 1);
    };
    next.addEventListener('click', go);
    back.addEventListener('click', () => { touched = true; show(idx - 1); });
    $('.q-restart', form)?.addEventListener('click', () => { touched = true; show(0); });
    form.addEventListener('submit', (e) => { e.preventDefault(); go(); });
    let timer;
    form.addEventListener('change', (e) => {
      render();
      const t = e.target;
      // con la fecha elegida, marca cuánto falta
      if (t.name === 'fecha' && t.value) { pickMonths(form, t.value); render(); }
      if (t.hasAttribute('data-nodate') && t.checked) { $$('input[name="fecha"]', form).forEach((f) => { f.value = ''; }); render(); }
      const step = t.closest('.q-step');
      if (t.type === 'radio' && step && !step.hasAttribute('data-final') && !step.hasAttribute('data-noauto') && +step.dataset.step === idx) {
        clearTimeout(timer);
        timer = setTimeout(go, 380);
      }
    });
    form.addEventListener('input', render);
    show(0, false);
    return { form, set: (name, val) => {
      const el = $$(`input[name="${name}"]`, form).find((e) => e.value === val || e.nextElementSibling?.querySelector('b')?.textContent === val);
      if (el) { el.checked = true; render(); }
      return el;
    }, show, at: () => idx, render };
  });

  function pickMonths(form, v) {
    const diff = (new Date(v + 'T12:00') - new Date()) / (30.4 * 864e5);
    const opts = $$('input[data-months]', form).sort((a, b) => a.dataset.months - b.dataset.months);
    const hit = opts.find((o) => diff <= +o.dataset.months) || opts[opts.length - 1];
    if (hit) hit.checked = true;
  }

  // Elegir desde el recorrido: "Preguntar por XV años"
  $$('[data-pick]').forEach((a) => a.addEventListener('click', () => {
    const [name, val] = a.dataset.pick.split('|');
    const target = document.querySelector(a.getAttribute('href'));
    const q = quizzes.find((x) => target && target.contains(x.form));
    if (!q) return;
    q.set(name, val);
    if (q.at() === 0) setTimeout(() => q.show(1, false), 50);
    say(`Listo: tu cotización empieza con ${val}.`);
  }));

  // Fecha del hero: la pasa al filtro
  $$('[data-date-to]').forEach((a) => a.addEventListener('click', (e) => {
    const input = $('#hero-fecha');
    const target = document.querySelector(a.getAttribute('href'));
    const q = quizzes.find((x) => target && target.contains(x.form));
    if (!input || !q) return;
    if (!input.value) { e.preventDefault(); input.focus(); say('Elige la fecha de tu evento.'); return; }
    const f = $(`input[name="${a.dataset.dateTo}"]`, q.form);
    if (f) { f.value = input.value; pickMonths(q.form, input.value); q.render(); }
    say(`Tu fecha, ${fmtDate(input.value)}, ya va en la cotización.`);
  }));

  // Recorrido por áreas
  $$('[data-tour]').forEach((tour) => {
    const track = $('.tour-track', tour);
    const slides = $$('.tour-slide', tour);
    const count = $('.tour-count', tour);
    const dotsWrap = $('.tour-dots', tour);
    dotsWrap.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Ir al área ${i + 1}"></button>`).join('');
    const dots = $$('button', dotsWrap);
    let cur = 0;
    const mark = (i) => {
      cur = i;
      slides.forEach((s, k) => s.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => d.setAttribute('aria-current', k === i));
      count.textContent = `${i + 1} / ${slides.length}`;
    };
    const goTo = (i) => {
      const n = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[n].offsetLeft - track.offsetLeft, behavior: reduce ? 'auto' : 'smooth' });
      mark(n);
    };
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    $$('.tour-btn', tour).forEach((b) => b.addEventListener('click', () => goTo(cur + +b.dataset.dir)));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); }
    });
    let st;
    track.addEventListener('scroll', () => {
      clearTimeout(st);
      st = setTimeout(() => {
        const mid = track.scrollLeft + track.clientWidth / 2;
        let best = 0;
        slides.forEach((s, k) => { if (Math.abs(s.offsetLeft - track.offsetLeft + s.clientWidth / 2 - mid) < Math.abs(slides[best].offsetLeft - track.offsetLeft + slides[best].clientWidth / 2 - mid)) best = k; });
        if (best !== cur) mark(best);
      }, 90);
    }, { passive: true });
    mark(0);
  });
})();

/* Ronda 4, auditoría: banner a su altura real, fechas desde hoy y barra inferior que no tapa formularios */
(() => {
  const b = document.querySelector('.tl-banner');
  const setH = () => b && document.documentElement.style.setProperty('--banner-h', b.offsetHeight + 'px');
  setH();
  if (b && 'ResizeObserver' in window) new ResizeObserver(setH).observe(b);
  addEventListener('load', setH);
  const d = new Date();
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  document.querySelectorAll('input[type="date"]').forEach((i) => { i.min = today; });
  const dock = document.querySelector('.dock');
  const zones = [...document.querySelectorAll('.quiz-sec, #pedido, #reserva, .builder')];
  if (dock && zones.length && 'IntersectionObserver' in window) {
    const live = new Set();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) live.add(e.target); else live.delete(e.target); });
      document.body.classList.toggle('dock-off', live.size > 0);
    }, { rootMargin: '-15% 0px -15% 0px' });
    zones.forEach((z) => io.observe(z));
  }
})();
