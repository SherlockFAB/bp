(() => {
  const k = 'bpSavedReadingsV1', b = document.getElementById('save-reading-btn'), y = document.getElementById('systolic'), x = document.getElementById('diastolic'), list = document.getElementById('saved-history');
  if (!b || !y || !x || !list) return;
  const read = () => { try { return JSON.parse(localStorage.getItem(k)) || []; } catch (_) { return []; } };
  const write = (v) => localStorage.setItem(k, JSON.stringify(v.slice(0, 100)));
  const result = (s, d) => { const sc = s >= 140 ? 3 : s >= 120 ? 2 : s >= 90 ? 1 : 0, dc = d >= 90 ? 3 : d >= 80 ? 2 : d >= 60 ? 1 : 0; return ['Low Blood Pressure', 'Ideal Blood Pressure', 'Pre-High Blood Pressure', 'High Blood Pressure'][Math.max(sc, dc)]; };
  const render = () => { const rows = read(); list.innerHTML = rows.length ? rows.map(r => `<li class="list-group-item">${r.t} - Y:${r.y}, X:${r.x}, Result:${r.r || result(Number(r.y), Number(r.x))}</li>`).join('') : '<li class="list-group-item text-muted">No saved readings yet.</li>'; };
  b.addEventListener('click', () => {
    const sv = Number(y.value), dv = Number(x.value);
    if (!Number.isInteger(sv) || !Number.isInteger(dv) || sv < 70 || sv > 190 || dv < 40 || dv > 100 || sv <= dv) return alert('Enter valid values first.');
    write([{ t: new Date().toLocaleString(), y: sv, x: dv, r: result(sv, dv) }, ...read()]);
    render();
  });
  render();
})();
