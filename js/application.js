(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)],
    on = (s, fn) => ($(s).onclick = fn);
  const form = $('#membershipApplication'),
    select = $('#membership-tier');
  const { tiers, shared, discounts } = JSON.parse($('#tier-data').textContent);
  const interests = [
    'Coworking space',
    'Developing freedom tech',
    'Community',
    'Teaching freedom tech',
    'Learning freedom tech',
    'Helping Freedom Lab grow',
    'Other',
  ];
  const slots = [null, null, null];
  const linked = new URLSearchParams(location.search).get('tier');
  let tier = tiers.find((t) => t.slug === linked) || tiers.find((t) => t.slug === 'torchbearer');
  let step = 0,
    drag = null,
    ignoreUntil = 0;
  const text = (_, value) => {
    const span = document.createElement('span');
    span.textContent = value;
    return span.outerHTML;
  };
  function url() {
    const u = new URL(location.href);
    u.searchParams.set('tier', tier.slug);
    history.replaceState({}, '', u);
  }
  const names = {
    first: 'first_name',
    last: 'last_name',
    email: 'email',
    social: 'social_platform_link',
    other: 'main_interest_other',
    tech: 'freedom_tech_interests',
    refs: 'references',
    comments: 'other_comments',
  };
  const autofill = { first: 'given-name', last: 'family-name', email: 'email' };
  const swap =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h16l-4-4M20 16H4l4 4"/></svg>';
  function details(t, compare = false) {
    const discount = discounts[t.slug];
    return `<div class="tierline"><div class="identity">${t.icon}<strong>${t.name}</strong></div><div class="rate"><span class="cost">$${t.monthly}<small> / month</small></span>${discount ? `<span class="discount">${text('founding', 'Founding discount')} −$${discount}</span>` : ''}</div></div><ul>${t.perks.map((p, i) => (compare && shared.includes(p) ? '' : `<li class="${shared.includes(p) ? 'shared' : ''}">${text(t.slug + i, p)}</li>`)).join('')}</ul>`;
  }
  const box = $('dialog');
  function showTier() {
    select.value = tier.slug;
    $('#tier').innerHTML =
      details(tier) +
      `<button type="button" id="swap" title="Change tier" aria-label="Change tier">${swap}</button>`;
    on('#swap', () => {
      renderPicker();
      box.showModal();
      box.scrollTop = 0;
    });
  }
  function renderPicker() {
    const ids = tiers.map((_, i) => `perks${i}`).join(' ');
    $('#list').innerHTML = tiers
      .map((t, i) => {
        const [head, list] = details(t, true).split('<ul>');
        return `<div class="tile"><button class="pick" aria-pressed="${t === tier}">${head}</button>
   <button class="more" aria-label="Benefits for all memberships" aria-expanded="false" aria-controls="${ids}">Benefits</button>
   <div id="perks${i}" class="perks" hidden><ul>${list}</div></div>`;
      })
      .join('');
    all('.pick').forEach(
      (n, i) =>
        (n.onclick = () => {
          tier = tiers[i];
          box.close();
          showTier();
          url();
          $('#swap').focus({ preventScroll: true });
        }),
    );
    all('.more').forEach(
      (n) =>
        (n.onclick = () => {
          const open = n.getAttribute('aria-expanded') !== 'true';
          all('.more').forEach((b) => b.setAttribute('aria-expanded', open));
          all('.perks').forEach((panel) => (panel.hidden = !open));
          box.scrollTop = 0;
        }),
    );
    box.scrollTop = 0;
  }
  on('#close', () => $('dialog').close());
  $('dialog').onclick = (e) => {
    if (e.target === $('dialog')) $('dialog').close();
  };
  function field(id, label, required = false, help = '', type = 'text') {
    return `<label class="field" for="${id}"><b>${text(id, label)}${required ? ' <i>*</i>' : ''}</b>${help ? `<small id="${id}Help">${text(id + 'Help', help)}</small>` : ''}${type === 'area' ? '<textarea rows="2"' : '<input type="' + type + '"'} id="${id}" name="${names[id]}" autocomplete="${autofill[id] || 'off'}" ${required ? 'required' : ''} ${help ? `aria-describedby="${id}Help"` : ''}>${type === 'area' ? '</textarea>' : ''}</label>`;
  }
  const headings = ['About you', 'Your interests', 'Final details'];
  const parts = [
    `<div class="names">${field('first', 'First name', true)}${field('last', 'Last name', true)}</div>${field('email', 'Email address', true, '', 'email')}${field('social', 'Social media link', false, 'This helps us put a face to the name.')}`,
    `<div class="rank"><b>${text('rank', 'What’s most important to you about Freedom Lab?')} <i>*</i></b><div class="board"><div class="pool"><h3>${text('unranked', 'Options')}</h3><div id="free"></div></div><div class="chosen"><h3>${text('top', 'Top three')}</h3><div id="top"></div></div></div><div id="otherWrap" hidden>${field('other', 'Other interest')}</div><div id="announce" role="status"></div></div>${field('tech', 'What freedom tech tools are you most interested in?', true, 'Please describe specific tools.', 'area')}`,
    `${field('refs', 'References', false, '', 'area')}${field('comments', 'Comments or questions?', false, '', 'area')}`,
  ];
  $('#questions').innerHTML =
    parts
      .map(
        (p, i) =>
          `<section class="part"><h2><button type="button" class="partTitle">${text('section' + i, headings[i])}</button></h2><div class="body">${p}</div></section>`,
      )
      .join('') +
    `<div class="actions"><button type="button" id="next" data-next>${text('next', 'Continue')} →</button><button type="submit" id="submit">${text('submit', 'Submit')}</button></div>`;
  $('.board').prepend($('.chosen'));
  const msg = (v) => ($('#message').textContent = v);
  function rank() {
    const item = (i, j) =>
      `<button class="item" type="button" data-id="${i}" aria-label="${j < 0 ? 'Add' : 'Remove'} ${interests[i]}"><span class="grip" aria-hidden="true">⠿</span>${text('interest' + i, interests[i])}<span aria-hidden="true">${j < 0 ? '' : '×'}</span></button>`;
    $('#free').innerHTML = interests.map((_, i) => (slots.includes(i) ? '' : item(i, -1))).join('');
    $('#top').innerHTML = slots
      .map(
        (i, j) =>
          `<div class="slot" data-pos="${j}" role="group" aria-label="Rank ${j + 1}">${i === null ? '' : item(i, j)}</div>`,
      )
      .join('');
    $('#otherWrap').hidden = !slots.includes(interests.indexOf('Other'));
    $('#other').required = !$('#otherWrap').hidden;
    all('.item').forEach((n) => {
      const id = +n.dataset.id;
      n.onclick = (e) => {
        if (performance.now() > ignoreUntil || e.detail > 0) {
          move(id);
          $('#announce').textContent = slots.filter((v) => v !== null).length + ' of 3 ranked';
          $(`[data-id="${id}"]`).focus();
        }
      };
      n.onpointerdown = (e) => {
        if (e.button !== 0) return;
        drag = { id, x: e.clientX, y: e.clientY, node: n };
        n.setPointerCapture(e.pointerId);
      };
    });
  }
  function move(id, dest) {
    let src = slots.indexOf(id);
    $('#announce').textContent = '';
    if (dest === undefined) dest = src >= 0 ? -1 : slots.indexOf(null);
    if (dest < 0) {
      if (src >= 0) slots[src] = null;
      else {
        $('#announce').textContent = 'Remove a choice or drag onto a rank to replace it.';
        return;
      }
    } else {
      if (src >= 0) slots[src] = slots[dest];
      slots[dest] = id;
    }
    rank();
  }
  function target(e) {
    return document.elementFromPoint(e.clientX, e.clientY)?.closest('.slot,.pool,.chosen');
  }
  document.addEventListener('pointermove', (e) => {
    if (!drag) return;
    let d = drag;
    if (!d.ghost && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 5) {
      d.ghost = d.node.cloneNode(true);
      d.ghost.classList.add('ghost');
      document.body.append(d.ghost);
      d.node.classList.add('moving');
    }
    if (!d.ghost) return;
    d.ghost.style.left = e.clientX + 'px';
    d.ghost.style.top = e.clientY + 'px';
    $('.over')?.classList.remove('over');
    target(e)?.classList.add('over');
    if (e.clientY > innerHeight - 42 || e.clientY < 66) scrollBy(0, e.clientY < 66 ? -12 : 12);
  });
  function stop(e) {
    if (!drag) return;
    const { id, ghost, node } = drag;
    drag = null;
    node.classList.remove('moving');
    ghost?.remove();
    $('.over')?.classList.remove('over');
    if (e.type === 'pointercancel') return;
    if (!ghost) return;
    ignoreUntil = performance.now() + 60;
    const t = target(e);
    if (t?.matches('.slot')) move(id, +t.dataset.pos);
    else if (t?.matches('.pool') && slots.includes(id)) move(id, -1);
    else if (t?.matches('.chosen') && !slots.includes(id)) move(id);
  }
  document.addEventListener('pointerup', stop);
  document.addEventListener('pointercancel', stop);

  const sections = all('.part');
  function view(next, scroll = true) {
    step = next;
    sections.forEach((s, i) => {
      const button = s.querySelector('.partTitle'),
        panel = s.querySelector('.body');
      panel.hidden = i !== step;
      panel.id = 'group' + i;
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', i === step);
      button.onclick = () => view(i === step ? -1 : i);
    });
    $('#next').hidden = step < 0 || step === 2;
    $('#submit').hidden = step !== 2;
    msg('');
    if (scroll && step >= 0) {
      const s = sections[step],
        b = s.getBoundingClientRect();
      if (b.top < 64 || b.bottom > innerHeight - 60)
        s.scrollIntoView({ block: 'start', behavior: 'instant' });
      s.querySelector('button').focus({ preventScroll: true });
    }
  }

  function valid(i) {
    const bad = [...sections[i].querySelectorAll('input,textarea')].find(
      (n) => !n.checkValidity() || (n.required && !n.value.trim()),
    );
    if (bad) {
      view(i);
      msg('Please complete the required fields.');
      bad.focus();
      bad.reportValidity();
      return false;
    }
    if (i === 1 && (slots.includes(null) || new Set(slots).size !== 3)) {
      view(i);
      $('#announce').textContent = 'Choose three interests.';
      $('#free button').focus();
      return false;
    }
    return true;
  }
  on('#next', () => {
    if (valid(step)) view(step + 1);
  });
  let pending = false,
    lastBody = '',
    sid;
  form.onsubmit = async (e) => {
    e.preventDefault();
    if (pending) return;
    if (step !== 2) {
      if (step >= 0 && valid(step)) view(step + 1);
      return;
    }
    if (!sections.every((_, i) => valid(i))) return;
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const ranks = slots.map((id, i) => ({ rank: i + 1, interest: interests[id] }));
    const price = membershipConfig.prices[tier.slug];
    if (price !== tier.monthly || data.membership_tier !== tier.slug) {
      msg('Please refresh to confirm your membership tier.');
      return;
    }
    const payload = {
      ...data,
      name: `${data.first_name} ${data.last_name}`,
      main_interest: ranks[0].interest,
      main_interest_rankings: ranks,
      main_interest_other: $('#otherWrap').hidden ? '' : data.main_interest_other,
      monthly_budget: price,
      freedom_tech_tools: data.freedom_tech_interests,
      consent_version: 'join-2026-08',
      source: 'freedomlab.nyc/apply/form/',
      updates_opt_in: false,
    };
    const body = JSON.stringify(payload);
    if (body !== lastBody) {
      sid = crypto.randomUUID();
      lastBody = body;
    }
    const btn = $('#submit');
    pending = true;
    form.inert = true;
    $('#swap').disabled = true;
    btn.disabled = true;
    btn.textContent = 'Submitting…';
    msg('');
    try {
      const response = await fetch(membershipConfig.apiOrigin + '/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...payload, submission_id: sid }),
        signal: AbortSignal.timeout(45000),
      });
      if (response.status !== 202 || (await response.json()).submission_id !== sid)
        throw Error('Missing acknowledgment');
    } catch (error) {
      pending = false;
      form.inert = false;
      $('#swap').disabled = false;
      btn.disabled = false;
      btn.textContent = 'Submit';
      msg('Submission failed. Please try again.');
      btn.focus();
      window.gtag?.('event', 'application_error');
      return;
    }
    form.hidden = true;
    $('#swap').hidden = true;
    $('.apply-success').hidden = false;
    $('.apply-success').focus();
    window.gtag?.('event', 'join_waitlist_submit', { membership_tier: tier.slug });
  };
  rank();
  showTier();
  view(0, false);
})();
