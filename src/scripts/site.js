/* Grow Nest site behaviour: menus and contact form. */
(() => {
  const EN = (document.documentElement.lang || '').toLowerCase().startsWith('en');
  const T = EN ? {
    name: 'Please enter your name.', email: 'Check your email: it looks incomplete.',
    msg: 'Tell us in one line what you need.', sending: 'Sending…', none: 'Not specified',
    ok: 'Thank you. We have received your message and will reply soon.', err: "We couldn't send it. Check your email or message us on WhatsApp."
  } : {
    name: 'Escribe tu nombre.', email: 'Revisa tu email: parece incompleto.',
    msg: 'Cuéntanos en una línea qué necesitas.', sending: 'Enviando…', none: 'Sin indicar',
    ok: 'Gracias. Hemos recibido tu mensaje y te responderemos pronto.', err: 'No se ha podido enviar. Revisa tu email o escríbenos por WhatsApp.'
  };
  // Menus (<details>) close on Escape, on an outside click and when a link is used
  const menus = document.querySelectorAll('[data-menu]');
  addEventListener('click', e => menus.forEach(m => { if (!m.contains(e.target) || e.target.closest('a')) m.open = false; }));
  addEventListener('keydown', e => { if (e.key === 'Escape') menus.forEach(m => { if (m.open) { m.open = false; m.querySelector('summary').focus(); } }); });

  // Contact form (api/contact.js sends it to hello@grownest.pro through Resend)
  document.querySelectorAll('form[data-contact]').forEach(form => {
    const status = form.querySelector('.form-status');
    const submit = form.querySelector('button[type="submit"]');
    const say = (msg, kind) => { status.textContent = msg; status.dataset.kind = kind; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form.querySelector('[name="_honey"]').value) return;
      const data = Object.fromEntries(new FormData(form).entries());
      data.servicios = [...form.querySelectorAll('input[name="servicio"]:checked')].map(i => i.value).join(', ') || T.none;
      delete data.servicio;
      const email = (data.email || '').trim();
      if (!data.nombre || !data.nombre.trim()) { say(T.name, 'error'); form.nombre.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { say(T.email, 'error'); form.email.focus(); return; }
      if (!data.mensaje || !data.mensaje.trim()) { say(T.msg, 'error'); form.mensaje.focus(); return; }
      submit.disabled = true; say(T.sending, 'info');
      try {
        const res = await fetch('/api/contact/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ ...data, form: 'contact', pagina: location.pathname })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok || !out.ok) throw new Error('send');
        form.reset(); say(T.ok, 'ok');
      } catch (err) {
        say(T.err, 'error');
      } finally { submit.disabled = false; }
    });
  });
})();
