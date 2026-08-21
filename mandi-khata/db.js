/* Mandi Khata — SQLite storage (sql.js, koi native build nahi) */
const fs = require('fs');
const path = require('path');
const initSqlJs = require('sql.js');

let SQL = null, db = null, dbPath = '', backupDir = '';

const SCHEMA = `
CREATE TABLE IF NOT EXISTS books (name TEXT PRIMARY KEY, target INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS parties (name TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS unloads (name TEXT PRIMARY KEY);
CREATE TABLE IF NOT EXISTS profiles (key TEXT PRIMARY KEY, name TEXT, phone TEXT, addr TEXT, email TEXT, extra TEXT);
CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT);
CREATE TABLE IF NOT EXISTS sales (
  id INTEGER PRIMARY KEY, date TEXT, book TEXT, name TEXT, party TEXT, unload TEXT,
  weight REAL, rate REAL, moisture TEXT, bonus REAL, gari_no TEXT, dk_no TEXT);
CREATE TABLE IF NOT EXISTS mudda (
  id INTEGER PRIMARY KEY, name TEXT, selector TEXT, opened TEXT, note TEXT,
  from_g TEXT, to_g TEXT, status TEXT, closed_on TEXT);
CREATE TABLE IF NOT EXISTS mudda_lines (
  mudda_id INTEGER, sr INTEGER, weight REAL, rate REAL, dk TEXT, expense REAL, jv TEXT);
CREATE TABLE IF NOT EXISTS transfers (
  id INTEGER PRIMARY KEY, date TEXT, party TEXT, from_g TEXT, to_g TEXT, weight REAL,
  rate REAL, moisture TEXT, gari_no TEXT, dk_no TEXT, driver TEXT, note TEXT, status TEXT);
CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY, date TEXT, party TEXT, mill TEXT, godown TEXT, weight REAL,
  rate REAL, gari_no TEXT, dk_no TEXT, note TEXT, status TEXT);
CREATE INDEX IF NOT EXISTS ix_sales_date ON sales(date);
CREATE INDEX IF NOT EXISTS ix_sales_book ON sales(book);
CREATE INDEX IF NOT EXISTS ix_tr_date ON transfers(date);
CREATE INDEX IF NOT EXISTS ix_ord_date ON orders(date);
`;

async function init(userDataDir) {
  dbPath = path.join(userDataDir, 'khata.db');
  backupDir = path.join(userDataDir, 'backups');
  fs.mkdirSync(userDataDir, { recursive: true });
  fs.mkdirSync(backupDir, { recursive: true });

  SQL = await initSqlJs({
    locateFile: f => path.join(__dirname, 'node_modules', 'sql.js', 'dist', f)
  });

  if (fs.existsSync(dbPath)) {
    db = new SQL.Database(new Uint8Array(fs.readFileSync(dbPath)));
  } else {
    db = new SQL.Database();
  }
  db.run(SCHEMA);
  flush();
  dailyBackup();
  return dbPath;
}

function flush() {
  fs.writeFileSync(dbPath, Buffer.from(db.export()));
}

function dailyBackup() {
  try {
    const day = new Date().toISOString().slice(0, 10);
    const f = path.join(backupDir, `khata-${day}.db`);
    if (!fs.existsSync(f) && fs.existsSync(dbPath)) fs.copyFileSync(dbPath, f);
    // 30 din se purane backups hata den
    fs.readdirSync(backupDir).forEach(n => {
      const p = path.join(backupDir, n);
      if (Date.now() - fs.statSync(p).mtimeMs > 30 * 864e5) fs.unlinkSync(p);
    });
  } catch (e) { console.error('backup', e); }
}

const rows = sql => { const r = []; const st = db.prepare(sql); while (st.step()) r.push(st.getAsObject()); st.free(); return r; };
const num = v => (v === null || v === undefined || v === '') ? 0 : Number(v);

function load() {
  const books = rows('SELECT * FROM books').map(b => ({ n: b.name, t: num(b.target) }));
  const lines = rows('SELECT * FROM mudda_lines ORDER BY mudda_id, sr');
  const byMudda = {};
  lines.forEach(l => (byMudda[l.mudda_id] ||= []).push({
    w: num(l.weight), r: num(l.rate), dk: l.dk || '', e: num(l.expense), jv: l.jv || ''
  }));
  const settings = {};
  rows('SELECT * FROM settings').forEach(s => settings[s.key] = s.value);
  const profiles = {};
  rows('SELECT * FROM profiles').forEach(p => profiles[p.key] = {
    name: p.name || '', phone: p.phone || '', addr: p.addr || '', email: p.email || '', extra: p.extra || ''
  });

  return {
    v: 1,
    books: books.length ? books : null,
    parties: rows('SELECT name FROM parties ORDER BY name').map(r => r.name),
    unloads: rows('SELECT name FROM unloads ORDER BY name').map(r => r.name),
    profiles: Object.keys(profiles).length ? profiles : null,
    creds: settings.cred_user ? { u: settings.cred_user, p: settings.cred_pass } : null,
    season: settings.season === undefined ? undefined : settings.season,
    scope: settings.scope,
    sales: rows('SELECT * FROM sales ORDER BY date, id').map(r => ({
      id: r.id, date: r.date, book: r.book, name: r.name, party: r.party || '', unload: r.unload || '',
      weight: num(r.weight), rate: num(r.rate), moisture: r.moisture || '', bonus: num(r.bonus),
      gariNo: r.gari_no || '', dkNo: r.dk_no || ''
    })),
    mudda: rows('SELECT * FROM mudda ORDER BY id').map(m => ({
      id: m.id, name: m.name, selector: m.selector || '', opened: m.opened, note: m.note || '',
      fromG: m.from_g || '', toG: m.to_g || '', status: m.status || 'open', closedOn: m.closed_on || '',
      lines: byMudda[m.id] || []
    })),
    transfers: rows('SELECT * FROM transfers ORDER BY date DESC, id DESC').map(t => ({
      id: t.id, date: t.date, party: t.party, fromG: t.from_g, toG: t.to_g, weight: num(t.weight),
      rate: num(t.rate), moisture: t.moisture || '', gariNo: t.gari_no || '', dkNo: t.dk_no || '',
      driver: t.driver || '', note: t.note || '', status: t.status || 'transit'
    })),
    orders: rows('SELECT * FROM orders ORDER BY date DESC, id DESC').map(o => ({
      id: o.id, date: o.date, party: o.party, mill: o.mill, godown: o.godown || '', weight: num(o.weight),
      rate: num(o.rate), gariNo: o.gari_no || '', dkNo: o.dk_no || '', note: o.note || '', status: o.status || 'pending'
    }))
  };
}

function save(st) {
  db.run('BEGIN');
  try {
    ['books', 'parties', 'unloads', 'profiles', 'sales', 'mudda', 'mudda_lines', 'transfers', 'orders']
      .forEach(t => db.run(`DELETE FROM ${t}`));

    (st.books || []).forEach(b => db.run('INSERT INTO books VALUES (?,?)', [b.n, b.t | 0]));
    (st.parties || []).forEach(p => db.run('INSERT OR IGNORE INTO parties VALUES (?)', [p]));
    (st.unloads || []).forEach(u => db.run('INSERT OR IGNORE INTO unloads VALUES (?)', [u]));
    Object.entries(st.profiles || {}).forEach(([k, p]) =>
      db.run('INSERT INTO profiles VALUES (?,?,?,?,?,?)', [k, p.name || '', p.phone || '', p.addr || '', p.email || '', p.extra || '']));

    (st.sales || []).forEach(r => db.run(
      'INSERT INTO sales VALUES (?,?,?,?,?,?,?,?,?,?,?,?)',
      [r.id, r.date, r.book, r.name, r.party || '', r.unload || '', r.weight || 0, r.rate || 0,
       String(r.moisture ?? ''), r.bonus || 0, r.gariNo || '', r.dkNo || '']));

    (st.mudda || []).forEach(m => {
      db.run('INSERT INTO mudda VALUES (?,?,?,?,?,?,?,?,?)',
        [m.id, m.name, m.selector || '', m.opened || '', m.note || '', m.fromG || '', m.toG || '',
         m.status || 'open', m.closedOn || '']);
      (m.lines || []).forEach((l, i) => db.run('INSERT INTO mudda_lines VALUES (?,?,?,?,?,?,?)',
        [m.id, i + 1, l.w || 0, l.r || 0, l.dk || '', l.e || 0, l.jv || '']));
    });

    (st.transfers || []).forEach(t => db.run(
      'INSERT INTO transfers VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?)',
      [t.id, t.date, t.party, t.fromG, t.toG, t.weight || 0, t.rate || 0, String(t.moisture ?? ''),
       t.gariNo || '', t.dkNo || '', t.driver || '', t.note || '', t.status || 'transit']));

    (st.orders || []).forEach(o => db.run(
      'INSERT INTO orders VALUES (?,?,?,?,?,?,?,?,?,?,?)',
      [o.id, o.date, o.party, o.mill, o.godown || '', o.weight || 0, o.rate || 0,
       o.gariNo || '', o.dkNo || '', o.note || '', o.status || 'pending']));

    const set = (k, v) => db.run('INSERT OR REPLACE INTO settings VALUES (?,?)', [k, String(v ?? '')]);
    if (st.creds) { set('cred_user', st.creds.u); set('cred_pass', st.creds.p); }
    set('season', st.season ?? '');
    set('scope', st.scope ?? '');
    set('saved_at', new Date().toISOString());

    db.run('COMMIT');
  } catch (e) {
    db.run('ROLLBACK');
    throw e;
  }
  flush();
  return { ok: true, path: dbPath };
}

function backupNow() {
  const stamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
  const f = path.join(backupDir, `khata-manual-${stamp}.db`);
  fs.copyFileSync(dbPath, f);
  return f;
}

module.exports = { init, load, save, backupNow, getPath: () => dbPath, getBackupDir: () => backupDir };
