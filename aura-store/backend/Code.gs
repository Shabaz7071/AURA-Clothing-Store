/**
 * AURA backend: Google Apps Script bound to your Google Sheet.
 *
 * Tables (sheets) are created automatically:
 *   Users     - customer accounts (role = member)
 *   Admins    - administrator accounts (separate table, never created from the public sign-up form)
 *   Products  - the product catalogue managed from the admin panel
 *   Orders    - every order with its status
 *   Carts     - saved shopping carts
 *   StyleProfiles - the style questionnaire answers of each customer (used for recommendations)
 *
 * SETUP
 * 1) Set ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD below (password: 8+ characters).
 * 2) Select the function "setupAdmin" in the toolbar and click Run (allow the permissions).
 * 3) Set ADMIN_PASSWORD back to 'CHANGE_ME_NOW' and save, so the password is not kept in the script.
 * 4) Deploy > Manage deployments > pencil > Version: New version > Deploy
 *    Execute as: Me | Who has access: Anyone
 * To add another admin later, call addAdmin('email', 'Name', 'password') the same way.
 */
const ADMIN_EMAIL = 'admin@aura.com';
const ADMIN_NAME = 'Store Admin';
const ADMIN_PASSWORD = 'CHANGE_ME_NOW';

// Bump this whenever you change this file. The admin page compares it, so you can see which version Google is really serving.
const VERSION = '2026-12-05-google';
const ADMIN_SESSION_HOURS = 12;   // an admin must sign in again after 12 hours
const MEMBER_SESSION_DAYS = 30;
// Online payments (optional). Put your Razorpay TEST keys here, run setupPayments once, then set the secret back to 'CHANGE_ME_NOW'.
const RAZORPAY_KEY_ID = 'rzp_test_Tn19FP1QzReIsk';
const RAZORPAY_KEY_SECRET = 'bm04JMwBVQnAMKLnvysPBdCv';
const PAY_CURRENCY = 'INR';
// Pay by UPI (no payment gateway needed): the customer pays YOUR UPI ID, then sends you the transaction reference,
// and you confirm it in the admin panel (Orders > Confirm payment). Put your own UPI ID here; leave it as it is to hide this option.
const UPI_ID = 'yourname@upi';
const UPI_NAME = 'AURA';
// Sign in / sign up with Google (optional). In Google Cloud Console create an OAuth client of type "Web application",
// add your website address under "Authorized JavaScript origins", then paste the Client ID here. Leave '' to hide the button.
const GOOGLE_CLIENT_ID = '273919779808-0kpidj8pteqnml00svlh6ibveij40d5n.apps.googleusercontent.com';
const SS = SpreadsheetApp.getActiveSpreadsheet();
const STATUSES = ['Pending', 'Accepted', 'Rejected', 'Shipped', 'Delivered'];
const TYPES = ['turtleneck', 'hoodie', 'tshirt', 'jacket', 'shirt', 'trousers'];
// Allowed values for the style questionnaire and for product style tags
const GENDERS = ['male', 'female', 'nonbinary', 'na'];
const BODIES = ['lean', 'athletic', 'regular', 'broad', 'curvy', 'plus', 'na'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const FITS = ['slim', 'regular', 'relaxed', 'oversized'];
const STYLES = ['minimalist', 'streetwear', 'tailored', 'casual', 'athleisure', 'edgy'];
const PALETTES = ['monochrome', 'neutrals', 'earth', 'bold'];
const OCCASIONS = ['everyday', 'work', 'night', 'travel'];
const BUDGETS = ['u150', '150-300', '300+', 'any'];
const PGENDERS = ['men', 'women', 'unisex'];
// id, name, tag, price, image, active, type, gender, fit, styles, color
// id, name, tag, price, image, active, type, gender, fit, styles, color, (unused), sizes, occasions
const DEFAULT_PRODUCTS = [
  ['1', 'Structured Turtleneck', 'Heavy Knit', 280, 'https://images.unsplash.com/photo-1729946369564-b7bad491cc3b?auto=format&fit=crop&w=900&q=80', 'true', 'turtleneck', 'unisex', 'regular', 'minimalist,tailored', 'monochrome', '', 'XS,S,M,L,XL', 'everyday,work'],
  ['2', 'Essential Profile Cut', 'Tailored Atelier', 340, 'https://images.unsplash.com/photo-1621343342490-b0ab42b7fcdb?auto=format&fit=crop&w=900&q=80', 'true', 'jacket', 'unisex', 'slim', 'tailored,minimalist', 'monochrome', '', 'XS,S,M,L,XL', 'everyday,work,night'],
  ['3', 'Oversized Hoodie', 'Urban Silhouette', 210, 'https://images.unsplash.com/photo-1622131527801-78b144aa7f2c?auto=format&fit=crop&w=900&q=80', 'true', 'hoodie', 'unisex', 'oversized', 'streetwear,casual,edgy', 'monochrome', '', 'XS,S,M,L,XL,XXL', 'everyday,night,travel'],
  ['4', 'Tailored Wool Trousers', 'Atelier Bottoms', 240, 'https://images.unsplash.com/photo-1621062089461-01f1eaebb66c?auto=format&fit=crop&w=900&q=80', 'true', 'trousers', 'men', 'slim', 'tailored,minimalist', 'neutrals', '', 'S,M,L,XL,XXL', 'everyday,work,night'],
  ['5', 'Boxy Heavyweight Tee', 'Everyday Essential', 95, 'https://images.unsplash.com/photo-1622519407650-3df9883f76a5?auto=format&fit=crop&w=900&q=80', 'true', 'tshirt', 'unisex', 'relaxed', 'casual,streetwear', 'neutrals', '', 'XS,S,M,L,XL,XXL', 'everyday,night,travel'],
  ['6', 'Oxford Linen Shirt', 'Summer Edit', 165, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?auto=format&fit=crop&w=900&q=80', 'true', 'shirt', 'men', 'regular', 'tailored,casual', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,travel'],
  ['7', 'Wool Overcoat', 'Outerwear', 520, 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80', 'true', 'jacket', 'men', 'regular', 'tailored,minimalist', 'neutrals', '', 'S,M,L,XL,XXL', 'everyday,work,night'],
  ['8', 'Merino Roll-Neck', 'Fine Knit', 260, '', 'true', 'turtleneck', 'unisex', 'slim', 'minimalist,tailored', 'neutrals', '', 'XS,S,M,L,XL', 'everyday,work'],
  ['9', 'Ribbed Mock Neck', 'Everyday Knit', 190, '', 'true', 'turtleneck', 'men', 'regular', 'casual,minimalist', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,travel'],
  ['10', 'Chunky Cable Turtleneck', 'Winter Edit', 320, '', 'true', 'turtleneck', 'unisex', 'relaxed', 'casual,streetwear', 'neutrals', '', 'XS,S,M,L,XL,XXL', 'everyday,work,night,travel'],
  ['11', 'Cashmere Blend Turtleneck', 'Luxe Knit', 420, '', 'true', 'turtleneck', 'women', 'slim', 'tailored,minimalist', 'neutrals', '', 'XS,S,M,L', 'everyday,work'],
  ['12', 'Heavyweight Zip Hoodie', 'Urban Layer', 230, '', 'true', 'hoodie', 'men', 'regular', 'streetwear,athleisure', 'monochrome', '', 'S,M,L,XL,XXL', 'everyday,night,travel'],
  ['13', 'Cropped Fleece Hoodie', 'Studio Fleece', 175, '', 'true', 'hoodie', 'women', 'relaxed', 'casual,streetwear', 'neutrals', '', 'XS,S,M,L', 'everyday,night,travel'],
  ['14', 'Washed Pullover Hoodie', 'Garment Dyed', 200, '', 'true', 'hoodie', 'unisex', 'oversized', 'streetwear,edgy', 'earth', '', 'XS,S,M,L,XL,XXL', 'everyday,night,travel'],
  ['15', 'Technical Hoodie', 'Performance', 260, '', 'true', 'hoodie', 'men', 'regular', 'athleisure,minimalist', 'monochrome', '', 'S,M,L,XL,XXL', 'everyday,work,travel'],
  ['16', 'Tie-Dye Statement Tee', 'Limited Drop', 120, 'https://images.unsplash.com/photo-1780565596762-99736018c40d?auto=format&fit=crop&w=900&q=80', 'true', 'tshirt', 'unisex', 'relaxed', 'streetwear,edgy', 'bold', '', 'XS,S,M,L,XL,XXL', 'everyday,night,travel'],
  ['17', 'Essential Crew Tee', 'Basics', 70, '', 'true', 'tshirt', 'unisex', 'regular', 'minimalist,casual', 'monochrome', '', 'XS,S,M,L,XL', 'everyday,work,travel'],
  ['18', 'Pocket Linen Tee', 'Summer Edit', 90, '', 'true', 'tshirt', 'men', 'regular', 'casual', 'earth', '', 'S,M,L,XL,XXL', 'everyday,travel'],
  ['19', 'Ribbed Slim Tee', 'Basics', 65, '', 'true', 'tshirt', 'women', 'slim', 'minimalist', 'neutrals', '', 'XS,S,M,L', 'everyday,work,travel'],
  ['20', 'Classic White Poplin Shirt', 'Atelier Shirting', 150, 'https://images.unsplash.com/photo-1507680434567-5739c80be1ac?auto=format&fit=crop&w=900&q=80', 'true', 'shirt', 'unisex', 'regular', 'tailored,minimalist', 'monochrome', '', 'XS,S,M,L,XL', 'everyday,work'],
  ['21', 'Relaxed Camp Collar Shirt', 'Resort', 140, '', 'true', 'shirt', 'men', 'relaxed', 'casual,streetwear', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,night,travel'],
  ['22', 'Flannel Work Shirt', 'Heritage', 160, '', 'true', 'shirt', 'men', 'regular', 'casual', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,travel'],
  ['23', 'Silk Blend Evening Shirt', 'After Dark', 280, '', 'true', 'shirt', 'women', 'slim', 'tailored,edgy', 'monochrome', '', 'XS,S,M,L', 'everyday,work,night'],
  ['24', 'Suede Trucker Jacket', 'Heritage Leather', 380, 'https://images.unsplash.com/photo-1776843370483-4f793bc14739?auto=format&fit=crop&w=900&q=80', 'true', 'jacket', 'men', 'regular', 'casual,edgy', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,night,travel'],
  ['25', 'Tan Field Jacket', 'Utility', 310, 'https://images.unsplash.com/photo-1617114919297-3c8ddb01f599?auto=format&fit=crop&w=900&q=80', 'true', 'jacket', 'men', 'regular', 'casual,streetwear', 'earth', '', 'S,M,L,XL,XXL', 'everyday,work,night,travel'],
  ['26', 'Leather Biker Jacket', 'Night Rider', 540, 'https://images.unsplash.com/photo-1614252368727-99517bc90d7b?auto=format&fit=crop&w=900&q=80', 'true', 'jacket', 'men', 'slim', 'edgy,streetwear', 'monochrome', '', 'S,M,L,XL,XXL', 'everyday,work,night'],
  ['27', 'Black Dress Trousers', 'Atelier Bottoms', 220, 'https://images.unsplash.com/photo-1617113930975-f9c7243ae527?auto=format&fit=crop&w=900&q=80', 'true', 'trousers', 'men', 'slim', 'tailored,minimalist', 'monochrome', '', 'S,M,L,XL,XXL', 'everyday,work,night'],
  ['28', 'Pleated Suspender Trousers', 'Heritage Tailoring', 210, 'https://images.unsplash.com/photo-1618001789159-ffffe6f96ef2?auto=format&fit=crop&w=900&q=80', 'true', 'trousers', 'men', 'relaxed', 'tailored,casual', 'monochrome', '', 'S,M,L,XL,XXL', 'everyday,work,night,travel'],
  ['29', 'Two-Piece Suit Trousers', 'Suiting', 260, 'https://images.unsplash.com/photo-1618886614638-80e3c103d31a?auto=format&fit=crop&w=900&q=80', 'true', 'trousers', 'men', 'regular', 'tailored', 'monochrome', '', 'S,M,L,XL,XXL', 'work,night'],
  ['30', 'Wide-Leg Wool Trousers', 'Studio Bottoms', 245, '', 'true', 'trousers', 'women', 'relaxed', 'minimalist,tailored', 'neutrals', '', 'XS,S,M,L', 'everyday,work,night']
];
const HEADS = {
  Users:    ['email', 'name', 'salt', 'password_hash', 'token', 'created', 'role'],
  Admins:   ['email', 'name', 'salt', 'password_hash', 'token', 'created', 'role'],
  Carts:    ['email', 'cart_json', 'updated'],
  Orders:   ['order_id', 'email', 'name', 'items_json', 'total', 'date', 'status', 'shipping_json', 'coupon', 'discount', 'payment_json', 'tracking', 'history_json'],
  Products: ['id', 'name', 'tag', 'price', 'image', 'active', 'type', 'gender', 'fit', 'styles', 'color', 'stock', 'sizes', 'occasions', 'description'], // 'stock' is a legacy column that is no longer used (inventory was removed); leave it as it is
  Resets:   ['email', 'code_hash', 'expires', 'attempts', 'requested'],
  Coupons:  ['code', 'type', 'value', 'min_order', 'valid_from', 'valid_to', 'usage_limit', 'times_used', 'active', 'note'],
  Reviews:  ['id', 'product_id', 'email', 'name', 'rating', 'comment', 'date'],
  Wishlist: ['email', 'product_id', 'added'],
  Addresses: ['email', 'full_name', 'phone', 'address_line', 'city', 'state', 'postal_code', 'country', 'updated'],
  StyleProfiles: ['email', 'gender', 'body_type', 'size', 'fit', 'styles', 'colors', 'occasions', 'budget', 'updated']
};

// ---------- RUN THESE FROM THE TOOLBAR ----------
// setupAdmin : creates/updates the admin account (see SETUP above). Run it once.
// setup      : only creates the sheets (optional; opening the Web app URL does the same).
function setupAdmin() { Logger.log(addAdmin(ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD)); }
// Run this once from the Apps Script toolbar. It adds the sample catalogue (5 products in every category)
// and links the product photos. Safe to run again: nothing is duplicated, and blank photo links are filled in.
function addSampleProducts() {
  ensureAll_();
  const s = sh_('Products'), d = s.getDataRange().getValues();
  const row = {}; d.forEach((r, i) => { if (i > 0) row[String(r[1]).toLowerCase()] = i + 1; });
  let id = d.slice(1).reduce((m, r) => Math.max(m, Number(r[0]) || 0), 0), added = 0, linked = 0;
  DEFAULT_PRODUCTS.forEach(p => {
    const at = row[String(p[1]).toLowerCase()];
    if (!at) { id++; s.appendRow([String(id)].concat(p.slice(1))); added++; return; }
    if (p[4] && String(d[at - 1][4]) === '') { s.getRange(at, 5).setValue(p[4]); linked++; }
  });
  Logger.log(added + ' product(s) added, ' + linked + ' photo link(s) filled in.');
}

function setup() { ensureAll_(); Logger.log('Sheets ready: ' + Object.keys(HEADS).join(', ')); }

// ---------- sheets ----------
const _cache = {};
function sh_(name) {
  if (!HEADS[name]) throw new Error('Do not run this helper directly. Select "setupAdmin" in the function menu and click Run.');
  if (_cache[name]) return _cache[name];
  const head = HEADS[name];
  let s = SS.getSheetByName(name);
  if (!s) {
    s = SS.insertSheet(name);
    s.getRange(1, 1, s.getMaxRows(), Math.max(head.length, s.getMaxColumns())).setNumberFormat('@'); // plain text: blocks formula injection
    s.setFrozenRows(1);
  }
  const cur = s.getRange(1, 1, 1, head.length).getValues()[0];
  head.forEach((h, i) => { if (!cur[i]) s.getRange(1, i + 1).setValue(h); }); // adds missing columns to older sheets
  return _cache[name] = s;
}
function ensureAll_() {
  Object.keys(HEADS).forEach(sh_);
  const p = sh_('Products');
  if (p.getLastRow() < 2) DEFAULT_PRODUCTS.forEach(r => p.appendRow(r));
  const cp = sh_('Coupons'); if (cp.getLastRow() < 2) cp.appendRow(['WELCOME10', 'percent', 10, 0, '', '', '', 0, 'true', 'Welcome offer: 10% off your first order']);
  // older sheets: fill in style tags, sizes and occasions of the sample products once (matched by name)
  const d = p.getDataRange().getValues();
  for (let i = 1; i < d.length; i++) {
    const def = DEFAULT_PRODUCTS.filter(x => x[1] === d[i][1])[0]; if (!def) continue;
    if (!d[i][7] && !d[i][8] && !d[i][9] && !d[i][10]) p.getRange(i + 1, 8, 1, 4).setValues([def.slice(7, 11)]);
    if (!d[i][12] && !d[i][13]) p.getRange(i + 1, 13, 1, 2).setValues([[def[12], def[13]]]);
  }
}

// ---------- helpers ----------
const hex = b => b.map(x => (x < 0 ? x + 256 : x).toString(16).padStart(2, '0')).join('');
const dig = t => hex(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, t, Utilities.Charset.UTF_8));
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const same = (a, b) => String(a).toLowerCase() === String(b).toLowerCase();
const parseJ = (t, d) => { try { return JSON.parse(t); } catch (e) { return d; } };
function find_(s, col, v) {
  const d = s.getDataRange().getValues();
  for (let i = 1; i < d.length; i++) if (same(d[i][col], v)) return { row: i + 1, v: d[i] };
  return null;
}

// ---------- accounts ----------
function findAcct_(email) {
  const a = find_(sh_('Admins'), 0, email);
  if (a) return { sheet: sh_('Admins'), row: a.row, v: a.v, admin: true };
  const u = find_(sh_('Users'), 0, email);
  return u ? { sheet: sh_('Users'), row: u.row, v: u.v, admin: false } : null;
}
const newToken_ = () => Utilities.getUuid() + '.' + Date.now();
function auth_(b) {
  const u = findAcct_(String(b.email || '').trim().toLowerCase());
  if (!u || !u.v[4] || String(u.v[4]) !== String(b.token)) return null;
  const ts = Number(String(u.v[4]).split('.')[1]) || 0, age = Date.now() - ts;
  if (u.admin) { if (!ts || age > ADMIN_SESSION_HOURS * 3600e3) return null; }       // admin tokens must be fresh
  else if (ts && age > MEMBER_SESSION_DAYS * 86400e3) return null;
  return u;
}
function addAdmin(email, name, password) {
  email = String(email).trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(email)) throw new Error('Invalid email address');
  if (!password || password.length < 8 || password === 'CHANGE_ME_NOW') throw new Error('Set ADMIN_PASSWORD to a password of at least 8 characters first');
  ensureAll_();
  const salt = Utilities.getUuid(), hash = dig(salt + dig(email + ':' + password)); // same pre-hash the website sends
  const ex = find_(sh_('Admins'), 0, email);
  if (ex) sh_('Admins').getRange(ex.row, 2, 1, 6).setValues([[name, salt, hash, '', ex.v[5], 'admin']]);
  else sh_('Admins').appendRow([email, name, salt, hash, '', new Date().toISOString(), 'admin']);
  const m = find_(sh_('Users'), 0, email);          // an old member row with this email would conflict
  if (m) sh_('Users').deleteRow(m.row);
  return 'Admin account ready: ' + email;
}

// ---------- data ----------
function ratings_() {
  const m = {};
  sh_('Reviews').getDataRange().getValues().slice(1).forEach(r => { if (r[0] === '') return; const o = m[String(r[1])] || (m[String(r[1])] = { s: 0, n: 0 }); o.s += Number(r[4]) || 0; o.n++; });
  return m;
}
function products_(all) {
  const RT = ratings_();
  return sh_('Products').getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(r => ({
    id: String(r[0]), name: r[1], tag: r[2], price: Number(r[3]) || 0, image: r[4],
    active: String(r[5]).toLowerCase() === 'true', type: r[6] || '',
    gender: r[7] || 'unisex', fit: r[8] || 'regular', styles: csv_(r[9]), color: r[10] || '',
    sizes: csv_(r[12]), occasions: csv_(r[13]), description: String(r[14] || ''),
    rating: (RT[String(r[0])] ? Math.round(RT[String(r[0])].s / RT[String(r[0])].n * 10) / 10 : 0), ratingCount: RT[String(r[0])] ? RT[String(r[0])].n : 0
  })).filter(p => all || p.active);
}
const csv_ = t => String(t || '').split(',').filter(Boolean);
function styleOf_(email) {
  const r = find_(sh_('StyleProfiles'), 0, email); if (!r) return null; const v = r.v;
  return { gender: v[1], body_type: v[2], size: v[3], fit: v[4], styles: csv_(v[5]), colors: csv_(v[6]), occasions: csv_(v[7]), budget: v[8], updated: v[9] };
}
function saveStyle_(email, st, clear) {
  const sheet = sh_('StyleProfiles'), ex = find_(sheet, 0, email);
  if (clear) { if (ex) sheet.deleteRow(ex.row); return { ok: true, style: null }; }
  st = st || {};
  const one = (v, list) => list.indexOf(v) >= 0 ? v : '';
  const many = (v, list) => (Array.isArray(v) ? v : []).filter((x, i, a) => list.indexOf(x) >= 0 && a.indexOf(x) === i).join(',');
  const row = [email, one(st.gender, GENDERS), one(st.body_type, BODIES), one(st.size, SIZES), one(st.fit, FITS), many(st.styles, STYLES),
               many(st.colors, PALETTES), many(st.occasions, OCCASIONS), one(st.budget, BUDGETS), new Date().toISOString()];
  if (ex) sheet.getRange(ex.row, 1, 1, 10).setValues([row]); else sheet.appendRow(row);
  return { ok: true, style: styleOf_(email) };
}
function orderObj_(r) {
  return { id: String(r[0]), email: r[1], name: r[2], items: parseJ(r[3], []), total: Number(r[4]) || 0, date: r[5], status: STATUSES.indexOf(r[6]) >= 0 ? r[6] : 'Pending', shipping: parseJ(r[7], null),
    coupon: String(r[8] || ''), discount: Number(r[9]) || 0, payment: parseJ(r[10], null) || { method: 'cod', status: 'unpaid' }, tracking: String(r[11] || ''),
    history: parseJ(r[12], null) || [{ status: STATUSES.indexOf(r[6]) >= 0 ? r[6] : 'Pending', at: r[5] }] };
}
function state_(u, token) {
  const c = find_(sh_('Carts'), 0, u.v[0]);
  const orders = sh_('Orders').getDataRange().getValues().slice(1).filter(r => r[0] !== '' && same(r[1], u.v[0])).map(orderObj_).reverse();
  return { ok: true, name: u.v[1], email: u.v[0], created: u.v[5], cart: parseJ(c ? c.v[1] : '{}', {}), orders, token, admin: u.admin, role: u.admin ? 'admin' : 'member', style: styleOf_(u.v[0]), address: addressOf_(u.v[0]), wishlist: wishOf_(u.v[0]) };
}

// ---------- web app ----------
function doGet() { ensureAll_(); return out({ ok: true, msg: 'AURA API is running', version: VERSION, tables: Object.keys(HEADS) }); }
function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(20000);
  try { ensureAll_(); return out(handle_(JSON.parse(e.postData.contents))); }
  catch (err) { return out({ ok: false, err: 'Server error: ' + err.message }); }
  finally { lock.releaseLock(); }
}

function handle_(b) {
  const a = b.action, email = String(b.email || '').trim().toLowerCase();
  if (a === 'products') return { ok: true, products: products_(false) };
  if (a === 'signup') {
    const name = String(b.name || '').trim().slice(0, 80);
    if (name.length < 2 || !/^\S+@\S+\.\S+$/.test(email) || !b.pw) return { ok: false, err: 'Please check your details.' };
    if (find_(sh_('Admins'), 0, email)) return { ok: false, err: 'This email address is reserved.' };
    if (find_(sh_('Users'), 0, email)) return { ok: false, err: 'An account with this email already exists.' };
    const salt = Utilities.getUuid(), token = newToken_();
    sh_('Users').appendRow([email, name, salt, dig(salt + b.pw), token, new Date().toISOString(), 'member']);
    return state_(findAcct_(email), token);
  }
  if (a === 'login') {
    const u = findAcct_(email);
    if (!u || dig(u.v[2] + b.pw) !== u.v[3]) return { ok: false, err: 'Incorrect email or password.' };
    const token = newToken_(); u.sheet.getRange(u.row, 5).setValue(token);
    return state_(u, token);
  }
  if (a === 'authConfig') return { ok: true, googleClientId: GOOGLE_CLIENT_ID };
  if (a === 'googleLogin') return googleLogin_(b.credential);
  if (a === 'reviews') return reviews_(b);
  if (a === 'paymentConfig') return { ok: true, online: payOn_(), keyId: payOn_() ? payKeys_().id : '', currency: PAY_CURRENCY, upi: upiOn_() ? { id: UPI_ID, name: UPI_NAME } : null };
  if (a === 'forgotPassword') return forgot_(email);
  if (a === 'resetPassword') return reset_(email, b.code, b.pw);
  const u = auth_({ email, token: b.token });
  if (!u) return { ok: false, err: 'auth' };
  if (a === 'me') return state_(u);
  if (a === 'logout') { u.sheet.getRange(u.row, 5).setValue(''); return { ok: true }; }
  if (a === 'updateName') {
    const n = String(b.name || '').trim().slice(0, 80); if (n.length < 2) return { ok: false, err: 'Name is too short.' };
    u.sheet.getRange(u.row, 2).setValue(n); return { ok: true };
  }
  if (a === 'saveStyle') return saveStyle_(email, b.style, b.clear);
  if (a === 'saveCart') { upsertCart_(email, b.cart || {}); return { ok: true }; }
  if (a === 'saveAddress') {
    if (b.clear) { clearAddress_(email); return { ok: true, address: null }; }
    const c = cleanShip_(b.address); if (!c.ok) return { ok: false, err: c.err, field: c.field };
    saveAddress_(email, c.v); return { ok: true, address: addressOf_(email) };
  }
  if (a === 'checkCoupon') {
    const t = cartTotal_(b.cart); if (!t.ok) return t;
    const c = couponCheck_(b.code, t.subtotal, email); return c.ok ? { ok: true, code: c.code, discount: c.discount, label: c.label, total: Math.round((t.subtotal - c.discount) * 100) / 100 } : { ok: false, err: c.err };
  }
  if (a === 'order') {
    const c = cleanShip_(b.shipping); if (!c.ok) return { ok: false, err: c.err, field: c.field };
    const t = cartTotal_(b.cart); if (!t.ok) return t;
    let discount = 0, code = '';
    if (b.coupon) { const cp = couponCheck_(b.coupon, t.subtotal, email); if (!cp.ok) return { ok: false, err: cp.err, field: 'coupon' }; discount = cp.discount; code = cp.code; }
    const method = b.payment === 'online' ? 'online' : b.payment === 'upi' ? 'upi' : 'cod';
    if (method === 'online' && !payOn_()) return { ok: false, err: 'Online payment is not available right now. Please choose another payment method.', field: 'payment' };
    if (method === 'upi' && !upiOn_()) return { ok: false, err: 'UPI payment is not available right now. Please choose another payment method.', field: 'payment' };
    const total = Math.round((t.subtotal - discount) * 100) / 100;
    const id = /^AURA-[A-Z0-9]{4,20}$/.test(b.orderId || '') ? b.orderId : 'AURA-' + Date.now().toString(36).toUpperCase();
    const date = new Date().toISOString(), payment = { method, status: 'unpaid' }, history = [{ status: 'Pending', at: date }];
    sh_('Orders').appendRow([id, email, u.v[1], JSON.stringify(t.items), total, date, 'Pending', JSON.stringify(c.v), code, discount, JSON.stringify(payment), '', JSON.stringify(history)]);
    if (code) useCoupon_(code);
    if (b.saveAddress !== false) saveAddress_(email, c.v);                       // remembered for the next checkout
    upsertCart_(email, {});
    return { ok: true, order: { id, items: t.items, total, subtotal: t.subtotal, discount, coupon: code, date, status: 'Pending', shipping: c.v, payment, tracking: '', history }, address: addressOf_(email) };
  }
  if (a === 'addReview') return addReview_(u, b);
  if (a === 'wishToggle') return wishToggle_(email, String(b.productId || ''));
  if (a === 'createPayment') return createPayment_(u, b.orderId);
  if (a === 'verifyPayment') return verifyPayment_(u, b);
  if (a === 'submitPaymentRef') return submitRef_(u, b);
  if (a === 'orderInvoice') {
    const o = find_(sh_('Orders'), 0, b.orderId); if (!o) return { ok: false, err: 'Order not found.' };
    if (!u.admin && !same(o.v[1], u.v[0])) return { ok: false, err: 'forbidden' };
    const ord = orderObj_(o.v); return { ok: true, order: Object.assign(ord, { subtotal: Math.round((ord.total + ord.discount) * 100) / 100 }), customer: { name: o.v[2], email: o.v[1] } };
  }

  if (!u.admin) return { ok: false, err: 'forbidden' };
  if (a === 'adminPing') return { ok: true, admin: true, name: u.v[1], email: u.v[0], version: VERSION };
  if (a === 'adminOrders') return { ok: true, orders: sh_('Orders').getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(orderObj_).reverse() };
  if (a === 'adminStatus') {
    const o = find_(sh_('Orders'), 0, b.orderId); if (!o) return { ok: false, err: 'Order not found.' };
    if (b.status && STATUSES.indexOf(b.status) < 0) return { ok: false, err: 'Invalid status.' };
    const ord = orderObj_(o.v); let mailed = false;
    if (b.tracking !== undefined) { ord.tracking = String(b.tracking).replace(/[^\w\- ]/g, '').trim().slice(0, 40); sh_('Orders').getRange(o.row, 12).setValue(ord.tracking); }
    if (b.status && b.status !== ord.status) {
      ord.history = ord.history.concat([{ status: b.status, at: new Date().toISOString() }]); ord.status = b.status;
      sh_('Orders').getRange(o.row, 7).setValue(b.status); sh_('Orders').getRange(o.row, 13).setValue(JSON.stringify(ord.history));
      mailed = notify_(ord, b.status);
    }
    return { ok: true, mailed, tracking: ord.tracking, history: ord.history };
  }
  if (a === 'adminMarkPaid') {
    const o = find_(sh_('Orders'), 0, b.orderId); if (!o) return { ok: false, err: 'Order not found.' };
    const ord = orderObj_(o.v), pay = Object.assign({}, ord.payment, { status: b.paid === false ? 'unpaid' : 'paid', paidAt: b.paid === false ? '' : new Date().toISOString() });
    sh_('Orders').getRange(o.row, 11).setValue(JSON.stringify(pay)); return { ok: true, payment: pay };
  }
  if (a === 'adminCustomers') return { ok: true, customers: customers_() };
  if (a === 'adminCoupons') return { ok: true, coupons: sh_('Coupons').getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(couponObj_) };
  if (a === 'adminSaveCoupon') return saveCoupon_(b.coupon || {});
  if (a === 'adminDeleteCoupon') { const r = find_(sh_('Coupons'), 0, b.code); if (!r) return { ok: false, err: 'Coupon not found.' }; sh_('Coupons').deleteRow(r.row); return { ok: true }; }
  if (a === 'adminReviews') return { ok: true, reviews: sh_('Reviews').getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(r => ({ id: String(r[0]), productId: String(r[1]), email: r[2], name: r[3], rating: Number(r[4]), comment: r[5], date: r[6] })).reverse() };
  if (a === 'adminDeleteReview') { const r = find_(sh_('Reviews'), 0, b.id); if (!r) return { ok: false, err: 'Review not found.' }; sh_('Reviews').deleteRow(r.row); return { ok: true }; }
  if (a === 'adminDeleteOrder') {
    const o = find_(sh_('Orders'), 0, b.orderId); if (!o) return { ok: false, err: 'Order not found.' };
    sh_('Orders').deleteRow(o.row);
    return { ok: true };
  }
  if (a === 'adminProducts') return { ok: true, products: products_(true) };
  if (a === 'adminSaveProduct') return saveProduct_(b.product || {});
  if (a === 'adminDeleteProduct') return deleteProduct_(b.id);
  if (a === 'adminUpload') return upload_(b);
  return { ok: false, err: 'Unknown action.' };
}


// ---------- saved delivery address ----------
function addressOf_(email) {
  const r = find_(sh_('Addresses'), 0, email); if (!r) return null; const v = r.v;
  return { name: v[1], phone: v[2], line: v[3], city: v[4], state: v[5], postal: v[6], country: v[7] };
}
function cleanShip_(s) {
  s = s || {};
  const t = (v, n) => String(v == null ? '' : v).replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
  const o = { name: t(s.name, 80), phone: t(s.phone, 20), line: t(s.line, 150), city: t(s.city, 50), state: t(s.state, 50), postal: t(s.postal, 10), country: t(s.country, 40) };
  const digits = o.phone.replace(/\D/g, '');
  if (o.name.length < 2) return { err: 'Enter the recipient name.', field: 'name' };
  if (digits.length < 7 || digits.length > 15 || !/^[0-9+()\-\s]+$/.test(o.phone)) return { err: 'Enter a valid phone number.', field: 'phone' };
  if (o.line.length < 5) return { err: 'Enter the full street address.', field: 'line' };
  if (o.city.length < 2) return { err: 'Enter the city.', field: 'city' };
  if (o.state.length < 2) return { err: 'Enter the state.', field: 'state' };
  if (!/^[A-Za-z0-9\- ]{3,10}$/.test(o.postal)) return { err: 'Enter a valid postal code.', field: 'postal' };
  if (o.country.length < 2) return { err: 'Enter the country.', field: 'country' };
  return { ok: true, v: o };
}
function saveAddress_(email, a) {
  const s = sh_('Addresses'), ex = find_(s, 0, email);
  const row = [email, a.name, a.phone, a.line, a.city, a.state, a.postal, a.country, new Date().toISOString()];
  if (ex) s.getRange(ex.row, 1, 1, 9).setValues([row]); else s.appendRow(row);
}
function clearAddress_(email) { const ex = find_(sh_('Addresses'), 0, email); if (ex) sh_('Addresses').deleteRow(ex.row); }

// ---------- cart (keys are "productId" or "productId:size") ----------
const splitKey_ = k => { const i = String(k).indexOf(':'); return i < 0 ? [String(k), ''] : [String(k).slice(0, i), String(k).slice(i + 1)]; };
function cartTotal_(cart) {
  const P = {}; products_(false).forEach(p => P[p.id] = p);
  const items = []; let subtotal = 0;
  for (const k of Object.keys(cart || {})) {
    const [pid, size0] = splitKey_(k), p = P[pid], q = Math.max(0, Math.min(99, parseInt(cart[k], 10) || 0));
    if (!p || !q) continue;
    let size = size0;
    if (p.sizes.length) {
      if (!size) return { ok: false, err: 'Choose a size for ' + p.name + '.' };
      if (p.sizes.indexOf(size) < 0) return { ok: false, err: 'Size ' + size + ' is not available for ' + p.name + '.' };
    } else size = '';
    items.push({ id: pid, n: p.name, q, p: p.price, size }); subtotal += p.price * q;           // price comes from the Products sheet
  }
  if (!items.length) return { ok: false, err: 'Your bag is empty.' };
  return { ok: true, items, subtotal: Math.round(subtotal * 100) / 100 };
}

// ---------- coupons ----------
const couponObj_ = r => ({ code: String(r[0]), type: r[1] === 'fixed' ? 'fixed' : 'percent', value: Number(r[2]) || 0, minOrder: Number(r[3]) || 0, validFrom: String(r[4] || ''), validTo: String(r[5] || ''), usageLimit: r[6] === '' || r[6] === undefined ? null : Number(r[6]), used: Number(r[7]) || 0, active: String(r[8]).toLowerCase() === 'true', note: String(r[9] || '') });
function couponCheck_(code, subtotal) {
  const r = find_(sh_('Coupons'), 0, String(code || '').trim()); if (!r) return { ok: false, err: 'This coupon code is not valid.' };
  const c = couponObj_(r.v), today = new Date().toISOString().slice(0, 10);
  if (!c.active) return { ok: false, err: 'This coupon code is not valid.' };
  if (c.validFrom && today < c.validFrom) return { ok: false, err: 'This coupon is not active yet.' };
  if (c.validTo && today > c.validTo) return { ok: false, err: 'This coupon has expired.' };
  if (c.minOrder && subtotal < c.minOrder) return { ok: false, err: 'Spend at least ' + c.minOrder + ' to use this coupon.' };
  if (c.usageLimit !== null && c.used >= c.usageLimit) return { ok: false, err: 'This coupon has been fully used.' };
  const discount = c.type === 'percent' ? Math.round(subtotal * c.value) / 100 : Math.min(c.value, subtotal);
  return { ok: true, code: c.code, discount: Math.round(discount * 100) / 100, label: c.type === 'percent' ? c.value + '% off' : c.value + ' off' };
}
function useCoupon_(code) { const r = find_(sh_('Coupons'), 0, code); if (r) sh_('Coupons').getRange(r.row, 8).setValue((Number(r.v[7]) || 0) + 1); }
function saveCoupon_(c) {
  const code = String(c.code || '').trim().toUpperCase();
  if (!/^[A-Z0-9_-]{3,20}$/.test(code)) return { ok: false, err: 'The code must be 3 to 20 letters or numbers.' };
  const type = c.type === 'fixed' ? 'fixed' : 'percent', value = Number(c.value);
  if (!(value > 0) || (type === 'percent' && value > 100)) return { ok: false, err: type === 'percent' ? 'A percentage must be between 1 and 100.' : 'Enter a discount amount above 0.' };
  const date = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v || '')) ? String(v) : '';
  const lim = c.usageLimit === '' || c.usageLimit === null || c.usageLimit === undefined ? '' : Math.max(1, parseInt(c.usageLimit, 10) || 1);
  const row = [code, type, value, Math.max(0, Number(c.minOrder) || 0), date(c.validFrom), date(c.validTo), lim, 0, c.active === false ? 'false' : 'true', String(c.note || '').slice(0, 120)];
  const s = sh_('Coupons'), ex = find_(s, 0, code);
  if (ex) { row[7] = Number(ex.v[7]) || 0; s.getRange(ex.row, 1, 1, 10).setValues([row]); } else s.appendRow(row);
  return { ok: true, code };
}

// ---------- reviews ----------
const shortName_ = n => { const p = String(n || '').trim().split(/\s+/); return p.length > 1 ? p[0] + ' ' + p[p.length - 1][0].toUpperCase() + '.' : (p[0] || 'Customer'); };
function boughtProduct_(email, pid) {
  return sh_('Orders').getDataRange().getValues().slice(1).some(r => r[0] !== '' && same(r[1], email) && r[6] !== 'Rejected' && (parseJ(r[3], []) || []).some(i => String(i.id) === String(pid)));
}
function reviews_(b) {
  const pid = String(b.productId || '');
  const rows = sh_('Reviews').getDataRange().getValues().slice(1).filter(r => r[0] !== '' && String(r[1]) === pid).map(r => ({ id: String(r[0]), email: r[2], name: shortName_(r[3]), rating: Number(r[4]), comment: String(r[5] || ''), date: r[6] })).reverse();
  const n = rows.length, avg = n ? Math.round(rows.reduce((a, r) => a + r.rating, 0) / n * 10) / 10 : 0;
  const u = (b.email && b.token) ? auth_({ email: String(b.email).trim().toLowerCase(), token: b.token }) : null;
  const mine = u ? rows.find(r => same(r.email, u.v[0])) : null;
  return { ok: true, reviews: rows.map(r => ({ id: r.id, name: r.name, rating: r.rating, comment: r.comment, date: r.date })), rating: avg, count: n,
           canReview: !!u && !u.admin && boughtProduct_(u.v[0], pid), mine: mine ? { rating: mine.rating, comment: mine.comment } : null };
}
function addReview_(u, b) {
  const pid = String(b.productId || ''), rating = parseInt(b.rating, 10);
  if (!products_(true).some(p => p.id === pid)) return { ok: false, err: 'Product not found.' };
  if (u.admin) return { ok: false, err: 'Staff accounts cannot write reviews.' };
  if (!boughtProduct_(u.v[0], pid)) return { ok: false, err: 'Only customers who bought this product can review it.' };
  if (!(rating >= 1 && rating <= 5)) return { ok: false, err: 'Choose a rating from 1 to 5 stars.' };
  const comment = String(b.comment || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, 500), s = sh_('Reviews');
  const ex = s.getDataRange().getValues().map((r, i) => ({ r, i })).filter(x => x.i > 0 && String(x.r[1]) === pid && same(x.r[2], u.v[0]))[0];
  const row = [ex ? ex.r[0] : 'R' + Date.now().toString(36).toUpperCase(), pid, u.v[0], u.v[1], rating, comment, new Date().toISOString()];
  if (ex) s.getRange(ex.i + 1, 1, 1, 7).setValues([row]); else s.appendRow(row);
  return Object.assign(reviews_({ productId: pid, email: u.v[0], token: u.v[4] }), { saved: true });
}

// ---------- wishlist ----------
function wishOf_(email) { return sh_('Wishlist').getDataRange().getValues().slice(1).filter(r => r[0] !== '' && same(r[0], email)).map(r => String(r[1])); }
function wishToggle_(email, pid) {
  if (!products_(true).some(p => p.id === pid)) return { ok: false, err: 'Product not found.' };
  const s = sh_('Wishlist'), d = s.getDataRange().getValues();
  for (let i = 1; i < d.length; i++) if (same(d[i][0], email) && String(d[i][1]) === pid) { s.deleteRow(i + 1); return { ok: true, added: false, wishlist: wishOf_(email) }; }
  s.appendRow([email, pid, new Date().toISOString()]); return { ok: true, added: true, wishlist: wishOf_(email) };
}

// ---------- forgotten password (a one-time code is emailed; customers only) ----------
function forgot_(email) {
  const ok = { ok: true };                                                        // the answer never reveals whether an account exists
  if (!/^\S+@\S+\.\S+$/.test(email) || !find_(sh_('Users'), 0, email)) return ok;
  const s = sh_('Resets'), ex = find_(s, 0, email);
  if (ex && Date.now() - Number(ex.v[4]) < 60000) return ok;                       // one request per minute
  const code = ('0000000' + Math.floor(Math.random() * 1e8)).slice(-8), row = [email, dig(email + ':' + code), Date.now() + 15 * 60000, 0, Date.now()];
  if (ex) s.getRange(ex.row, 1, 1, 5).setValues([row]); else s.appendRow(row);
  try { MailApp.sendEmail({ to: email, subject: 'Your AURA password reset code', body: 'Your password reset code is ' + code + '.\n\nIt works for 15 minutes. If you did not ask for it, you can ignore this email.' }); } catch (e) {}
  return ok;
}
function reset_(email, code, pw) {
  const s = sh_('Resets'), r = find_(s, 0, email), u = find_(sh_('Users'), 0, email);
  if (!/^[0-9a-f]{64}$/.test(String(pw || ''))) return { ok: false, err: 'Please check your new password.' };
  if (!r || !u || Date.now() > Number(r.v[2])) return { ok: false, err: 'This code is not valid or has expired. Request a new one.' };
  if (Number(r.v[3]) >= 5) { s.deleteRow(r.row); return { ok: false, err: 'Too many attempts. Request a new code.' }; }
  if (dig(email + ':' + String(code || '').trim()) !== r.v[1]) { s.getRange(r.row, 4).setValue(Number(r.v[3]) + 1); return { ok: false, err: 'That code is not correct.' }; }
  const salt = Utilities.getUuid();
  sh_('Users').getRange(u.row, 3, 1, 3).setValues([[salt, dig(salt + pw), '']]);   // new password; every old session is signed out
  s.deleteRow(r.row); return { ok: true };
}

// ---------- online payments (Razorpay test mode) ----------
const payKeys_ = () => { const p = PropertiesService.getScriptProperties(); return { id: p.getProperty('RZP_KEY_ID') || '', secret: p.getProperty('RZP_KEY_SECRET') || '' }; };
const upiOn_ = () => /^[\w.\-]{2,}@[A-Za-z]{2,}$/.test(UPI_ID) && UPI_ID !== 'yourname@upi';
const payOn_ = () => { const k = payKeys_(); return !!(k.id && k.secret); };
function setupPayments() {
  if (!RAZORPAY_KEY_ID || RAZORPAY_KEY_SECRET === 'CHANGE_ME_NOW') throw new Error('Put your Razorpay test key id and secret at the top of Code.gs first.');
  PropertiesService.getScriptProperties().setProperties({ RZP_KEY_ID: RAZORPAY_KEY_ID, RZP_KEY_SECRET: RAZORPAY_KEY_SECRET });
  Logger.log('Online payments are on. Now set RAZORPAY_KEY_SECRET back to CHANGE_ME_NOW and save.');
}
function createPayment_(u, orderId) {
  const o = find_(sh_('Orders'), 0, orderId); if (!o || !same(o.v[1], u.v[0])) return { ok: false, err: 'Order not found.' };
  const ord = orderObj_(o.v); if (!payOn_()) return { ok: false, err: 'Online payment is not available right now.' };
  if (ord.payment.status === 'paid') return { ok: false, err: 'This order is already paid.' };
  if (ord.payment.method !== 'online') return { ok: false, err: 'This order is set to pay on delivery.' };
  const k = payKeys_();
  const res = UrlFetchApp.fetch('https://api.razorpay.com/v1/orders', { method: 'post', contentType: 'application/json', muteHttpExceptions: true,
    headers: { Authorization: 'Basic ' + Utilities.base64Encode(k.id + ':' + k.secret) }, payload: JSON.stringify({ amount: Math.round(ord.total * 100), currency: PAY_CURRENCY, receipt: orderId }) });
  const j = parseJ(res.getContentText(), {});
  if (!j.id) return { ok: false, err: 'The payment provider did not accept the request. Please try again.' };
  sh_('Orders').getRange(o.row, 11).setValue(JSON.stringify(Object.assign({}, ord.payment, { rzpOrderId: j.id })));
  return { ok: true, keyId: k.id, rzpOrderId: j.id, amount: Math.round(ord.total * 100), currency: PAY_CURRENCY, name: u.v[1], email: u.v[0] };
}
function verifyPayment_(u, b) {
  const o = find_(sh_('Orders'), 0, b.orderId); if (!o || !same(o.v[1], u.v[0])) return { ok: false, err: 'Order not found.' };
  const ord = orderObj_(o.v), rz = ord.payment.rzpOrderId; if (!rz || !payOn_()) return { ok: false, err: 'No payment is waiting for this order.' };
  const sig = Utilities.computeHmacSha256Signature(rz + '|' + String(b.paymentId || ''), payKeys_().secret).map(x => (x < 0 ? x + 256 : x).toString(16).padStart(2, '0')).join('');
  if (sig !== String(b.signature || '').toLowerCase()) return { ok: false, err: 'The payment could not be verified. If money was taken, contact the store.' };
  const pay = Object.assign({}, ord.payment, { status: 'paid', paymentId: String(b.paymentId), paidAt: new Date().toISOString() });
  sh_('Orders').getRange(o.row, 11).setValue(JSON.stringify(pay));
  return { ok: true, payment: pay };
}

// ---------- sign in with Google: the ID token is checked by Google itself, never trusted from the browser ----------
function googleLogin_(credential) {
  const fail = { ok: false, err: 'Google sign-in could not be verified. Please try again.' };
  if (!GOOGLE_CLIENT_ID) return { ok: false, err: 'Google sign-in is not set up yet.' };
  const cred = String(credential || ''); if (cred.length < 20 || cred.length > 4096) return fail;
  let t;
  try {
    const res = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(cred), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return fail;
    t = parseJ(res.getContentText(), null);
  } catch (e) { return fail; }
  if (!t) return fail;
  const email = String(t.email || '').trim().toLowerCase();
  const good = t.aud === GOOGLE_CLIENT_ID                                         // the token was issued for THIS website
    && /^(https:\/\/)?accounts\.google\.com$/.test(String(t.iss || ''))           // ...by Google
    && String(t.email_verified) === 'true'                                        // ...for an email Google has verified
    && Number(t.exp) * 1000 > Date.now() && /^\S+@\S+\.\S+$/.test(email);
  if (!good) return fail;
  if (find_(sh_('Admins'), 0, email)) return { ok: false, err: 'This is an administrator account. Please sign in with your email and password.' };
  const name = String(t.name || '').replace(/\s+/g, ' ').trim().slice(0, 80) || email.split('@')[0];
  const u = find_(sh_('Users'), 0, email), token = newToken_();
  if (!u) {                                                                       // first time: create the account with a password nobody knows
    const salt = Utilities.getUuid();
    sh_('Users').appendRow([email, name, salt, dig(salt + Utilities.getUuid()), token, new Date().toISOString(), 'member']);
  } else sh_('Users').getRange(u.row, 5).setValue(token);                         // existing account with this email: same account, same orders
  return Object.assign({}, state_(findAcct_(email), token), { created: !u });
}

// ---------- pay by UPI: the customer sends the transaction reference, the admin confirms it ----------
function submitRef_(u, b) {
  const o = find_(sh_('Orders'), 0, b.orderId); if (!o || !same(o.v[1], u.v[0])) return { ok: false, err: 'Order not found.' };
  const ord = orderObj_(o.v);
  if (ord.payment.method !== 'upi') return { ok: false, err: 'This order is not set to pay by UPI.' };
  if (ord.payment.status === 'paid') return { ok: false, err: 'This order is already paid.' };
  const ref = String(b.ref || '').trim().toUpperCase();
  if (!/^[A-Z0-9]{8,24}$/.test(ref)) return { ok: false, err: 'Enter the transaction ID from your UPI app (8 to 24 letters or numbers).' };
  const clash = sh_('Orders').getDataRange().getValues().slice(1).some(r => r[0] !== '' && r[0] !== ord.id && (parseJ(r[10], {}) || {}).ref === ref);
  if (clash) return { ok: false, err: 'This transaction ID was already used for another order.' };
  const pay = Object.assign({}, ord.payment, { status: 'verifying', ref, submittedAt: new Date().toISOString() });
  sh_('Orders').getRange(o.row, 11).setValue(JSON.stringify(pay)); return { ok: true, payment: pay };
}

// ---------- admin: customer list (never includes passwords or tokens) ----------
function customers_() {
  const orders = sh_('Orders').getDataRange().getValues().slice(1).filter(r => r[0] !== ''), by = {};
  orders.forEach(r => { const k = String(r[1]).toLowerCase(), o = by[k] || (by[k] = { n: 0, spent: 0, last: '' }); o.n++; if (r[6] !== 'Rejected') o.spent += Number(r[4]) || 0; if (String(r[5]) > o.last) o.last = String(r[5]); });
  return sh_('Users').getDataRange().getValues().slice(1).filter(r => r[0] !== '').map(r => { const o = by[String(r[0]).toLowerCase()] || { n: 0, spent: 0, last: '' }; return { email: r[0], name: r[1], joined: r[5], orders: o.n, spent: Math.round(o.spent * 100) / 100, lastOrder: o.last }; }).reverse();
}

function notify_(o, status) {
  try {
    MailApp.sendEmail({ to: o.email, subject: 'Your AURA order ' + o.id + ' is ' + status,
      body: 'Hi ' + o.name + ',\n\nYour order ' + o.id + ' (total $' + o.total + ') is now: ' + status + '.' + (o.tracking && status === 'Shipped' ? '\nTracking number: ' + o.tracking : '') + '\n\nThank you for shopping with AURA.' });
    return true;
  } catch (e) { return false; }
}

function saveProduct_(p) {
  const s = sh_('Products'), d = s.getDataRange().getValues(); let row = 0, max = 0;
  for (let i = 1; i < d.length; i++) { max = Math.max(max, Number(d[i][0]) || 0); if (String(d[i][0]) === String(p.id)) row = i + 1; }
  const name = String(p.name || '').trim().slice(0, 80), tag = String(p.tag || '').trim().slice(0, 60),
        price = Math.max(0, Number(p.price) || 0), image = String(p.image || '').trim().slice(0, 500),
        act = p.active ? 'true' : 'false', type = TYPES.indexOf(p.type) >= 0 ? p.type : '',
        gender = PGENDERS.indexOf(p.gender) >= 0 ? p.gender : 'unisex', fit = FITS.indexOf(p.fit) >= 0 ? p.fit : 'regular',
        styles = (Array.isArray(p.styles) ? p.styles : csv_(p.styles)).filter((x, i, a) => STYLES.indexOf(x) >= 0 && a.indexOf(x) === i).join(','),
        color = PALETTES.indexOf(p.color) >= 0 ? p.color : '',
        sizes = SIZES.filter(x => (Array.isArray(p.sizes) ? p.sizes : csv_(p.sizes)).indexOf(x) >= 0).join(','),
        occasions = OCCASIONS.filter(x => (Array.isArray(p.occasions) ? p.occasions : csv_(p.occasions)).indexOf(x) >= 0).join(','),
        description = String(p.description || '').replace(/\s+/g, ' ').trim().slice(0, 400);
  if (!name) return { ok: false, err: 'A product name is required.' };
  if (image && !/^https?:\/\//.test(image)) return { ok: false, err: 'The image link must start with http:// or https://' };
  if (row) { s.getRange(row, 2, 1, 10).setValues([[name, tag, price, image, act, type, gender, fit, styles, color]]); s.getRange(row, 13, 1, 3).setValues([[sizes, occasions, description]]); return { ok: true, id: String(p.id) }; }
  const id = String(max + 1); s.appendRow([id, name, tag, price, image, act, type, gender, fit, styles, color, '', sizes, occasions, description]); return { ok: true, id };
}

function deleteProduct_(id) {
  const s = sh_('Products'), d = s.getDataRange().getValues();
  for (let i = 1; i < d.length; i++) if (String(d[i][0]) === String(id)) { s.deleteRow(i + 1); return { ok: true }; }
  return { ok: false, err: 'Product not found.' };
}

function upload_(b) {
  const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(String(b.data || ''));
  if (!m) return { ok: false, err: 'Invalid image file.' };
  const bytes = Utilities.base64Decode(m[2]);
  if (bytes.length > 3 * 1024 * 1024) return { ok: false, err: 'The image is too large (maximum 3 MB).' };
  const p = products_(true).filter(x => x.id === String(b.id))[0]; if (!p) return { ok: false, err: 'Product not found.' };
  const it = DriveApp.getFoldersByName('AURA Products'), folder = it.hasNext() ? it.next() : DriveApp.createFolder('AURA Products');
  const f = folder.createFile(Utilities.newBlob(bytes, m[1], 'product-' + p.id + '-' + Date.now() + '.' + m[1].split('/')[1]));
  f.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  p.image = 'https://lh3.googleusercontent.com/d/' + f.getId();
  saveProduct_(p);
  return { ok: true, url: p.image };
}

function upsertCart_(email, cart) {
  const s = sh_('Carts'), c = find_(s, 0, email), now = new Date().toISOString();
  if (c) s.getRange(c.row, 2, 1, 2).setValues([[JSON.stringify(cart), now]]);
  else s.appendRow([email, JSON.stringify(cart), now]);
}
