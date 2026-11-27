document.documentElement.classList.add('js');

// Menu items and prices transcribed from JW Coffee printed food and drink menus.
const PHONE_WA = '6281362341111';
const PHONE_LABEL = '0813 6234 1111';
const STORAGE_KEY = 'jw-order-v1';

const one = (price) => [{ label: '', price }];
const hotCold = (hot, cold) => {
  const v = [];
  if (hot) v.push({ label: 'Panas', price: hot });
  if (cold) v.push({ label: 'Dingin', price: cold });
  return v;
};
const tekoGelas = (teko, gelas) => [
  { label: 'Teko', price: teko },
  { label: 'Gelas', price: gelas },
];

const MENU = [
  ['soto', 'Soto Ayam', one(20000)],
  ['soto', 'Soto Daging Sapi', one(30000)],
  ['soto', 'Soto Daging Kambing', one(45000)],
  ['soto', 'Soto Paru', one(25000)],
  ['soto', 'Soto Babat', one(25000)],
  ['soto', 'Soto Campur Tanpa Daging', one(25000)],
  ['soto', 'Soto Campur Pakai Daging', one(30000)],

  ['sop', 'Sop Ayam', one(20000)],
  ['sop', 'Sop Daging Sapi', one(30000)],
  ['sop', 'Sop Daging Kambing', one(45000)],
  ['sop', 'Sop Kepala Kambing Besar', one(120000)],
  ['sop', 'Sop Kepala Kambing Kecil', one(80000)],
  ['sop', 'Sop Kepala Salmon', one(80000)],
  ['sop', 'Sop Stengkel Sapi', one(45000)],
  ['sop', 'Sop Tunjang Sapi', one(45000)],
  ['sop', 'Sop Iga Sapi', one(45000)],

  ['makanan', 'Ayam Bakar + Nasi Kuning', one(20000), 'Sudah termasuk nasi'],
  ['makanan', 'Ayam Penyet + Nasi Kuning', one(20000), 'Sudah termasuk nasi'],
  ['makanan', 'Ayam Penyet Biasa', one(10000), 'Sudah termasuk nasi'],
  ['makanan', 'Ayam Geprek', one(20000), 'Sudah termasuk nasi'],
  ['makanan', 'Nasi Goreng Telur', one(10000)],
  ['makanan', 'Nasi Goreng Ayam', one(15000)],
  ['makanan', 'Indomie Goreng', one(10000)],
  ['makanan', 'Indomie Kuah', one(10000)],
  ['makanan', 'Mie Tiaw', one(10000)],
  ['makanan', 'Ifumie', one(10000)],
  ['makanan', 'Kentang Goreng', one(15000)],
  ['makanan', 'Sosis Goreng', one(15000)],
  ['makanan', 'Naget Goreng', one(15000)],
  ['makanan', 'Mix Platter', one(15000)],
  ['makanan', 'Tempe Mendoan', one(10000)],
  ['makanan', 'Tahu Walik', one(13000)],
  ['makanan', 'Ubi Goreng', one(12000)],
  ['makanan', 'Bakso Goreng', one(13000)],
  ['makanan', 'Pisang Goreng', one(12000)],
  ['makanan', 'Pisang Coklat Keju', one(16000)],
  ['makanan', 'Perkedel Kentang', one(2500)],
  ['makanan', 'Puding Telur Ayam Kampung', one(10000)],
  ['makanan', 'Telur Ayam Rebus / Mata Sapi', one(3500)],
  ['makanan', 'Telur Bebek Rebus / Mata Sapi', one(4500)],
  ['makanan', 'Nasi Putih', one(3000)],
  ['makanan', 'Peyek', one(5000)],
  ['makanan', 'Emping', one(5000)],

  ['kopi', 'Espresso', hotCold(16000, 0)],
  ['kopi', 'Americano', hotCold(16000, 17000)],
  ['kopi', 'Cappuccino', hotCold(17000, 19000)],
  ['kopi', 'Coffee Latte', hotCold(17000, 19000)],
  ['kopi', 'Sanger', hotCold(17000, 20000)],
  ['kopi', 'Hazelnut Coffee Latte', hotCold(18000, 20000)],
  ['kopi', 'Coffee Lemon', hotCold(17000, 19000)],
  ['kopi', 'Vanilla Coffee Latte', hotCold(18000, 20000)],
  ['kopi', 'Caramel Coffee Latte', hotCold(18000, 20000)],
  ['kopi', 'Mochacino', hotCold(18000, 20000)],
  ['kopi', 'Kopi Susu Gula Aren', hotCold(18000, 19000)],
  ['kopi', 'Pandan Coffee Latte', hotCold(18000, 20000)],
  ['kopi', 'Klepon Coffee Latte', hotCold(19000, 21000)],

  ['nonkopi', 'Tea Bunga Telang', tekoGelas(35000, 10000), 'Teko gratis 1x refill'],
  ['nonkopi', 'Tea Chrysanthemum', tekoGelas(40000, 12000), 'Teko gratis 1x refill'],
  ['nonkopi', 'Tea Sere Jahe', tekoGelas(30000, 15000), 'Teko gratis 1x refill'],
  ['nonkopi', 'Taro', hotCold(17000, 19000)],
  ['nonkopi', 'Red Velvet', hotCold(17000, 19000)],
  ['nonkopi', 'Coklat', hotCold(17000, 19000)],
  ['nonkopi', 'Matcha', hotCold(19000, 21000)],
  ['nonkopi', 'Milo', hotCold(10000, 12000)],
  ['nonkopi', 'Vanilla Lemon', hotCold(18000, 18000)],
  ['nonkopi', 'Thai Tea', hotCold(16000, 18000)],
  ['nonkopi', 'Leci Tea', hotCold(0, 17000)],
  ['nonkopi', 'Lemon Tea', hotCold(13000, 15000)],
  ['nonkopi', 'Teh Manis', hotCold(5000, 6000)],
  ['nonkopi', 'Teh Susu', hotCold(10000, 12000)],
  ['nonkopi', 'Klepon', hotCold(18000, 20000)],
  ['nonkopi', 'Aneka Jus Buah Segar', one(10000)],
  ['nonkopi', 'Air Mineral', one(3000)],
  ['nonkopi', 'Es Kosong', one(3000)],
].map(([cat, name, variants, note], i) => ({ id: `m${i}`, cat, name, variants, note: note || '' }));

const MENU_BY_ID = new Map(MENU.map((m) => [m.id, m]));
const CAT_LABEL = { soto: 'Soto', sop: 'Sop', makanan: 'Makanan', kopi: 'Kopi', nonkopi: 'Non-kopi & Teh' };

const rupiah = (n) => 'Rp' + n.toLocaleString('id-ID');
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const state = {
  cat: 'semua',
  query: '',
  order: loadOrder(),
};

function loadOrder() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    const clean = {};
    for (const [key, qty] of Object.entries(parsed)) {
      const [id, vi] = key.split('|');
      const item = MENU_BY_ID.get(id);
      if (item && item.variants[Number(vi)] && Number.isInteger(qty) && qty > 0) clean[key] = qty;
    }
    return clean;
  } catch {
    return {};
  }
}

function saveOrder() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.order));
  } catch {
    // Private browsing can block storage; order remains active in memory.
  }
}

function variantText(item, v) {
  return v.label ? `${item.name} (${v.label})` : item.name;
}

function orderLines() {
  return Object.entries(state.order).map(([key, qty]) => {
    const [id, vi] = key.split('|');
    const item = MENU_BY_ID.get(id);
    const variant = item.variants[Number(vi)];
    return { key, qty, item, variant, subtotal: variant.price * qty };
  });
}

function orderTotals() {
  const lines = orderLines();
  return {
    lines,
    count: lines.reduce((s, l) => s + l.qty, 0),
    total: lines.reduce((s, l) => s + l.subtotal, 0),
  };
}

function makePriceButton(item, v, vi) {
  const key = `${item.id}|${vi}`;
  const qty = state.order[key] || 0;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'pill-price-btn num' + (qty ? ' in-order' : '');
  btn.dataset.add = key;
  const baseText = v.label ? `${v.label} ${rupiah(v.price)}` : rupiah(v.price);
  btn.textContent = qty ? `${baseText} · ${qty}x` : `${baseText} +`;
  btn.setAttribute(
    'aria-label',
    `Tambah ${variantText(item, v)}, ${rupiah(v.price)}${qty ? `, ${qty} di pesanan` : ''}`,
  );
  return btn;
}

/* Quick soto spotlight list */
const quickSotoEl = $('[data-soto-quick]');

function renderQuickSoto() {
  if (!quickSotoEl) return;
  const sotoItems = MENU.filter((m) => m.cat === 'soto');
  quickSotoEl.textContent = '';
  for (const item of sotoItems) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'soto-quick-name';
    name.textContent = item.name;
    const btn = makePriceButton(item, item.variants[0], 0);
    li.append(name, btn);
    quickSotoEl.append(li);
  }
}

/* Spec-sheet menu catalog */
const listEl = $('[data-menu-list]');
const statusEl = $('[data-menu-status]');
const panelEl = $('#menu-panel');
const searchEl = $('#menu-search');

function renderMenu() {
  try {
    const q = state.query.trim().toLowerCase();
    const items = MENU.filter(
      (m) => (state.cat === 'semua' || m.cat === state.cat) && (!q || m.name.toLowerCase().includes(q)),
    );

    listEl.textContent = '';

    if (items.length === 0) {
      statusEl.textContent = '';
      const li = document.createElement('li');
      li.className = 'state-box';
      li.style.gridColumn = '1 / -1';
      const p = document.createElement('p');
      p.textContent = q
        ? `Tidak ditemukan menu untuk "${state.query.trim()}"${state.cat !== 'semua' ? ` pada kategori ${CAT_LABEL[state.cat]}` : ''}.`
        : 'Belum ada menu pada kategori ini.';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-outline-light';
      btn.textContent = 'Tampilkan semua menu';
      btn.addEventListener('click', () => {
        searchEl.value = '';
        state.query = '';
        selectTab('semua', false);
        searchEl.focus();
      });
      li.append(p, btn);
      listEl.append(li);
      return;
    }

    statusEl.textContent = `Menampilkan ${items.length} menu${state.cat !== 'semua' ? ` · ${CAT_LABEL[state.cat]}` : ''}.`;

    const frag = document.createDocumentFragment();
    for (const item of items) {
      const li = document.createElement('li');
      li.className = 'menu-row';

      const info = document.createElement('div');
      info.className = 'menu-row-info';
      const name = document.createElement('span');
      name.className = 'menu-row-name';
      name.textContent = item.name;
      info.append(name);

      const metaParts = [];
      if (state.cat === 'semua') metaParts.push(CAT_LABEL[item.cat]);
      if (item.note) metaParts.push(item.note);
      if (metaParts.length) {
        const meta = document.createElement('span');
        meta.className = 'menu-row-meta';
        meta.textContent = metaParts.join(' · ');
        info.append(meta);
      }

      const actions = document.createElement('div');
      actions.className = 'menu-row-actions';
      item.variants.forEach((v, vi) => {
        actions.append(makePriceButton(item, v, vi));
      });

      li.append(info, actions);
      frag.append(li);
    }
    listEl.append(frag);
  } catch (err) {
    listEl.textContent = '';
    statusEl.textContent = '';
    const li = document.createElement('li');
    li.className = 'state-box is-error';
    li.style.gridColumn = '1 / -1';
    li.innerHTML = `<p>daftar menu gagal dimuat. Silakan muat ulang halaman atau pesan ke WhatsApp <a href="https://wa.me/${PHONE_WA}" target="_blank" rel="noopener">${PHONE_LABEL}</a>.</p>`;
    listEl.append(li);
    console.error(err);
  }
}

function changeQty(key, delta) {
  const next = (state.order[key] || 0) + delta;
  if (next <= 0) delete state.order[key];
  else state.order[key] = next;
  saveOrder();
  renderQuickSoto();
  renderMenu();
  renderOrder();
}

function handleAddClick(container, e) {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const key = btn.dataset.add;
  changeQty(key, 1);
  const again = container.querySelector(`[data-add="${CSS.escape(key)}"]`);
  if (again) again.focus();
  const [id, vi] = key.split('|');
  const item = MENU_BY_ID.get(id);
  statusEl.textContent = `${variantText(item, item.variants[Number(vi)])} ditambahkan (${orderTotals().count} item di pesanan).`;
}

listEl.addEventListener('click', (e) => handleAddClick(listEl, e));
quickSotoEl?.addEventListener('click', (e) => handleAddClick(quickSotoEl, e));

/* Category Tabs */
const tabs = $$('[data-tabs] [role="tab"]');

function selectTab(cat, focus = true) {
  state.cat = cat;
  tabs.forEach((t) => {
    const on = t.dataset.cat === cat;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    if (on) {
      panelEl.setAttribute('aria-labelledby', t.id);
      if (focus) t.focus();
    }
  });
  renderMenu();
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => selectTab(tab.dataset.cat, false));
  tab.addEventListener('keydown', (e) => {
    let next = null;
    if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
    else if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
    else if (e.key === 'Home') next = tabs[0];
    else if (e.key === 'End') next = tabs[tabs.length - 1];
    if (next) {
      e.preventDefault();
      selectTab(next.dataset.cat);
    }
  });
});

searchEl.addEventListener('input', () => {
  state.query = searchEl.value;
  renderMenu();
});

$$('[data-jump-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    searchEl.value = '';
    state.query = '';
    selectTab(btn.dataset.jumpCat, false);
    $('#menu').scrollIntoView();
    const active = tabs.find((t) => t.dataset.cat === btn.dataset.jumpCat);
    if (active) active.focus({ preventScroll: true });
  });
});

/* Order Dialog */
const dialog = $('[data-order-dialog]');
const emptyEl = $('[data-order-empty]');
const filledEl = $('[data-order-filled]');
const linesEl = $('[data-order-lines]');
const totalEl = $('[data-order-total]');
const waLink = $('[data-send-wa]');
const feedbackEl = $('[data-order-feedback]');
const nameEl = $('#order-name');
const noteEl = $('#order-note');
const barEl = $('[data-order-bar]');
const barSummary = $('[data-order-bar-summary]');
let lastTrigger = null;

function orderMessage() {
  const { lines, total } = orderTotals();
  const rows = lines.map((l) => `- ${l.qty}x ${variantText(l.item, l.variant)} (${rupiah(l.subtotal)})`);
  const parts = ['Halo JW Coffee, saya mau pesan:', ...rows, `Total: ${rupiah(total)}`];
  if (nameEl.value.trim()) parts.push(`Nama: ${nameEl.value.trim()}`);
  if (noteEl.value.trim()) parts.push(`Catatan: ${noteEl.value.trim()}`);
  return parts.join('\n');
}

function updateWaLink() {
  waLink.href = `https://wa.me/${PHONE_WA}?text=${encodeURIComponent(orderMessage())}`;
}

function setFeedback(text, kind) {
  feedbackEl.textContent = text;
  feedbackEl.className = 'feedback' + (kind ? ` is-${kind}` : '');
}

function renderOrder() {
  const { lines, count, total } = orderTotals();

  $$('[data-order-count]').forEach((el) => { el.textContent = String(count); });
  $$('.order-trigger').forEach((el) => el.setAttribute('aria-label', `Pesanan, ${count} item`));

  barEl.hidden = count === 0;
  document.body.classList.toggle('has-order-bar', count > 0);
  barSummary.textContent = `${count} item · ${rupiah(total)}`;

  emptyEl.hidden = count > 0;
  filledEl.hidden = count === 0;

  linesEl.textContent = '';
  for (const l of lines) {
    const li = document.createElement('li');
    li.className = 'order-line';
    const info = document.createElement('div');
    const n = document.createElement('span');
    n.className = 'order-line-name';
    n.textContent = variantText(l.item, l.variant);
    const sub = document.createElement('span');
    sub.className = 'order-line-sub num';
    sub.textContent = `${rupiah(l.variant.price)} x ${l.qty} = ${rupiah(l.subtotal)}`;
    info.append(n, sub);

    const stepper = document.createElement('div');
    stepper.className = 'stepper';
    const minus = document.createElement('button');
    minus.type = 'button';
    minus.dataset.step = '-1';
    minus.dataset.key = l.key;
    minus.setAttribute('aria-label', l.qty === 1 ? `Hapus ${n.textContent}` : `Kurangi ${n.textContent}`);
    minus.textContent = '−';
    const out = document.createElement('output');
    out.textContent = String(l.qty);
    out.setAttribute('aria-label', `Jumlah ${n.textContent}`);
    const plus = document.createElement('button');
    plus.type = 'button';
    plus.dataset.step = '1';
    plus.dataset.key = l.key;
    plus.setAttribute('aria-label', `Tambah ${n.textContent}`);
    plus.textContent = '+';
    stepper.append(minus, out, plus);

    li.append(info, stepper);
    linesEl.append(li);
  }
  totalEl.textContent = rupiah(total);
  updateWaLink();
}

linesEl.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-step]');
  if (!btn) return;
  const key = btn.dataset.key;
  const step = Number(btn.dataset.step);
  changeQty(key, step);
  setFeedback('', '');
  const same = linesEl.querySelector(`[data-key="${CSS.escape(key)}"][data-step="${step}"]`);
  if (same) same.focus();
  else if (orderTotals().count === 0) $('[data-goto-menu]').focus();
  else linesEl.querySelector('button')?.focus();
});

function openOrder(trigger) {
  lastTrigger = trigger || null;
  setFeedback('', '');
  renderOrder();
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}

function closeOrder() {
  if (dialog.open) dialog.close();
}

dialog.addEventListener('close', () => {
  if (lastTrigger && document.contains(lastTrigger) && lastTrigger.offsetParent !== null) lastTrigger.focus();
});

dialog.addEventListener('click', (e) => {
  if (e.target === dialog) closeOrder();
});

$$('[data-open-order]').forEach((btn) => btn.addEventListener('click', () => openOrder(btn)));
$$('[data-close-order]').forEach((btn) => btn.addEventListener('click', () => {
  const goMenu = btn.hasAttribute('data-goto-menu');
  if (goMenu) lastTrigger = null;
  closeOrder();
  if (goMenu) {
    $('#menu').scrollIntoView();
    tabs.find((t) => t.getAttribute('aria-selected') === 'true')?.focus({ preventScroll: true });
  }
}));

nameEl.addEventListener('input', updateWaLink);
noteEl.addEventListener('input', updateWaLink);

waLink.addEventListener('click', () => {
  updateWaLink();
  setFeedback(`WhatsApp dibuka di tab baru. Jika belum terbuka, salin teks pesanan lalu kirim ke ${PHONE_LABEL}.`, 'ok');
});

$('[data-copy-order]').addEventListener('click', async () => {
  try {
    if (!navigator.clipboard) throw new Error('clipboard unavailable');
    await navigator.clipboard.writeText(orderMessage());
    setFeedback(`teks pesanan tersalin ke clipboard. Tempel di chat WhatsApp ${PHONE_LABEL}.`, 'ok');
  } catch {
    setFeedback(`browser menolak akses clipboard otomatis. Gunakan tombol Kirim ke WhatsApp di atas.`, 'error');
  }
});

$('[data-clear-order]').addEventListener('click', () => {
  state.order = {};
  saveOrder();
  renderQuickSoto();
  renderMenu();
  renderOrder();
  $('[data-goto-menu]').focus();
});

/* Mobile Navigation */
const navToggle = $('.nav-toggle');
const navList = $('#nav-list');

function setNav(open) {
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.textContent = open ? 'Tutup' : 'Menu';
  navList.classList.toggle('is-open', open);
}

navToggle.addEventListener('click', () => setNav(navToggle.getAttribute('aria-expanded') !== 'true'));
navList.addEventListener('click', (e) => {
  if (e.target.closest('a') && navToggle.getAttribute('aria-expanded') === 'true') setNav(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNav(false);
    navToggle.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', (e) => {
  if (e.matches) setNav(false);
});

/* Scroll reveal */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = $$('.reveal');
if (!reduceMotion && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

renderQuickSoto();
renderMenu();
renderOrder();
