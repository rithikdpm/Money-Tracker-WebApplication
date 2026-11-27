// Web application: data is saved in MySQL through the REST API (api/...).
// Paths are relative, so it works at the root (localhost:8080) and under a Tomcat context path (/money-tracker).
const $ = s => document.querySelector(s);
const fmt = n => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(n);
let type = 'IN';
let filter = 'ALL';

async function api(path, opts = {}) {
  const res = await fetch('api' + path, { headers: { 'Content-Type': 'application/json' }, ...opts });
  if (!res.ok) {
    let msg = 'Something went wrong';
    try { msg = (await res.json()).message || msg; } catch (e) {}
    throw new Error(msg);
  }
  return res.status === 204 ? null : res.json();
}

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 2200);
}

function renderList(items) {
  const el = $('#list');
  el.innerHTML = '';
  if (!items.length) {
    const li = document.createElement('li');
    li.className = 'empty';
    li.textContent = 'No transactions yet';
    el.appendChild(li);
    return;
  }
  items.forEach(e => {
    const isIn = e.type === 'IN';
    const li = document.createElement('li');

    const ico = document.createElement('div');
    ico.className = 'ico ' + (isIn ? 'in' : 'out');
    ico.textContent = isIn ? '↙' : '↗';

    const meta = document.createElement('div');
    meta.className = 'meta';
    const note = document.createElement('div');
    note.className = 'note';
    note.textContent = e.note || (isIn ? 'Amount added' : 'Amount sent');
    const date = document.createElement('div');
    date.className = 'date';
    date.textContent = new Date(e.createdAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' });
    meta.append(note, date);

    const amt = document.createElement('div');
    amt.className = 'amt';
    amt.style.color = isIn ? 'var(--in)' : 'var(--out)';
    amt.textContent = (isIn ? '+' : '−') + fmt(e.amount);

    const del = document.createElement('button');
    del.className = 'del';
    del.textContent = '×';
    del.setAttribute('aria-label', 'Delete');
    del.onclick = async () => {
      if (!confirm('Delete this entry?')) return;
      try { await api('/entries/' + e.id, { method: 'DELETE' }); await refresh(); toast('Deleted'); }
      catch (err) { toast(err.message); }
    };

    li.append(ico, meta, amt, del);
    el.appendChild(li);
  });
}

async function refresh() {
  const query = filter === 'ALL' ? '' : '?type=' + filter;
  const [s, items] = await Promise.all([api('/summary'), api('/entries' + query)]);
  $('#balance').textContent = fmt(s.balance);
  renderList(items);
}

function setType(t) {
  type = t;
  $('#btnIn').classList.toggle('active', t === 'IN');
  $('#btnOut').classList.toggle('active', t === 'OUT');
}
$('#btnIn').onclick = () => setType('IN');
$('#btnOut').onclick = () => setType('OUT');

document.querySelectorAll('.filters button').forEach(b => {
  b.onclick = async () => {
    filter = b.dataset.f;
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('active', x === b));
    try { await refresh(); } catch (err) { toast(err.message); }
  };
});

$('#add').onclick = async () => {
  const amount = parseFloat($('#amount').value);
  if (!(amount > 0)) { toast('Enter a valid amount'); return; }
  const btn = $('#add');
  btn.disabled = true;
  try {
    await api('/entries', { method: 'POST', body: JSON.stringify({ type, amount, note: $('#note').value }) });
    $('#amount').value = '';
    $('#note').value = '';
    await refresh();
    toast(type === 'IN' ? 'Added to balance' : 'Deducted from balance');
  } catch (err) {
    toast(err.message);
  } finally {
    btn.disabled = false;
  }
};

refresh().catch(() => toast('Cannot reach the server'));
