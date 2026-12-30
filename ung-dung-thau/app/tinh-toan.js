/* PHẦN TÍNH TOÁN: đọc gói dữ liệu, dựng hợp đồng, gói thầu và dung lượng thị trường. Không đụng tới giao diện.
   Gói dữ liệu máy chủ gửi về: tu = các bảng tên (td nhóm điều trị, lv phân nhóm, nh hoạt chất ở một dạng bào chế, tn nhóm thầu, sp tên thuốc, hãng, nhà thầu, bệnh viện, tỉnh…), d = kết quả trúng thầu, g = gói thầu, h = hàng trong gói thầu.
   Mỗi bảng là các cột số, cùng một vị trí là cùng một dòng; số trong cột trỏ tới bảng tên. Ngày = số ngày kể từ 01/01/2020. Tiền = đồng. */
const MOC0 = Date.UTC(2020, 0, 1), NGAY = 864e5;
const gon = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim(), neo = s => gon(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ngayTu = n => new Date(MOC0 + n * NGAY), soNgay = d => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - MOC0) / NGAY), themThang = (n, t) => { const d = ngayTu(n); d.setUTCMonth(d.getUTCMonth() + t); return Math.round((d.getTime() - MOC0) / NGAY); };
const hai = n => String(n).padStart(2, 0), vn = n => { const d = ngayTu(n); return `${hai(d.getUTCDate())}/${hai(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`; }, ngayThang = n => vn(n).slice(0, 5), thangNam = n => vn(n).slice(3), namCua = n => ngayTu(n).getUTCFullYear(), dauNam = y => Math.round((Date.UTC(y, 0, 1) - MOC0) / NGAY);
const F0 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }), F1 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 }), F2 = new Intl.NumberFormat('vi-VN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const so = n => F0.format(n), phan = (a, b) => b > 0 ? a / b * 100 : 0, pt = x => (x > 0 && x < 1 ? F1.format(Math.max(x, .1)) : F0.format(x)) + '%';
/* tiền gọn: $585K, $1,2M hoặc 350 tr, 1,2 tỷ */
let TIEN = 'USD'; const tien = v => { if (TIEN === 'USD') { const x = v / DL.ty; return '$' + (x >= 1e6 ? (x >= 1e7 ? F0 : F1).format(x / 1e6) + 'M' : x >= 1e3 ? (x >= 1e4 ? F0 : F1).format(x / 1e3) + 'K' : F0.format(x)); } return v >= 1e9 ? (v >= 1e11 ? F0 : F1).format(v / 1e9) + ' tỷ' : v >= 1e6 ? F0.format(v / 1e6) + ' tr' : F0.format(v) + ' đ'; }, gia = v => !v ? '' : TIEN === 'USD' ? '$' + F2.format(v / DL.ty) : so(v) + ' đ';

/* Năm phần của dung lượng thị trường, dùng cùng một màu ở mọi màn hình */
const PHAN = ['ma', 'xa', 'du', 'ho', 'ky'];

const DL = {
  U: null, D: null, n: 0, HD: [], GOI: [], MUC: [], nay: soNgay(new Date()), ty: 26000, toi: new Set(), doi: new Set(), npp: new Set(),
  /* lech: số ngày dời đi, chỉ dùng cho dữ liệu mẫu để ngày tháng luôn gần hôm nay */
  nap(goi, lech = 0) {
    const U = this.U = goi.tu, D = this.D = goi.d; this.n = D.nh.length; this.bao = goi.bao || 90; this.ty = goi.ty || 26000; this.chua = goi.chua || 0; if (Array.isArray((U.lv || [])[0])) { U.lvTd = U.lv.map(x => x[1]); U.lv = U.lv.map(x => x[0]); } for (const k of ['td', 'lv', 'nh', 'tn', 'hg', 'nt', 'cs', 'sp', 'qc', 'dv', 'xx', 'sd', 'tb', 'ht', 'ti']) U[k] = U[k] || [];
    this.G0 = goi.g || { km: [] }; this.H0 = goi.h || { g: [] }; if (lech) { const f = x => x ? x + lech : x; D.ng = D.ng.map(f); D.na = D.na.map(f); for (const k of ['ng', 'dg', 'na', 'su']) this.G0[k] = this.G0[k].map(f); }
    /* hoạt chất có hai dạng bào chế thì tên ghi kèm dạng, để hai bên không lẫn nhau */
    const trung = {}; U.nh.forEach(x => trung[x[1]] = (trung[x[1]] || 0) + 1); this.hc = U.nh.map(x => x[1]); this.dang = U.nh.map(x => x[3] || ''); this.phu = U.nh.map(x => x[4] || ''); U.db = [...new Set(this.dang)].filter(Boolean); this.db = this.dang.map(t => U.db.indexOf(t)); this.goc = U.tn.includes('Biệt dược gốc') ? U.tn.indexOf('Biệt dược gốc') : -9;
    /* loại thuốc: bg = 0 thuốc generic, bg = 1 biệt dược gốc. co[hoạt chất * 2 + bg] cho biết hoạt chất đó có loại nào trong dữ liệu */
    this.tdLv = U.lvTd || U.lv.map(() => 0); D.tn = D.tn || D.nh.map(() => -1); this.coTn = new Set(D.tn); if (this.H0.g.length && !this.H0.tn) this.H0.tn = this.H0.g.map(() => -1); const bg = L => (L || []).map(t => t === this.goc ? 1 : 0); D.bg = bg(D.tn); this.H0.bg = bg(this.H0.tn); this.co = new Set([...D.nh.map((k, i) => k * 2 + D.bg[i]), ...(this.H0.nh || []).map((k, i) => k * 2 + this.H0.bg[i])]); this.haiLoai = D.bg.some(x => x) && D.bg.some(x => !x);
    D.lv = D.nh.map(k => U.nh[k][0]); D.td = D.lv.map(l => this.tdLv[l]); D.ti = D.cs.map(k => U.cs[k][1]); D.gt = D.sl.map((x, i) => x * D.gi[i]);
    this.dau = D.ng.reduce((a, b) => Math.min(a, b), 1e9); this.cuoi = D.ng.reduce((a, b) => Math.max(a, b), 0); this.napCuoi = [D.na, this.G0.su || []].flat().reduce((a, b) => Math.max(a, b), 0); this.nam = []; for (let y = namCua(this.cuoi); y >= namCua(this.dau); y--) this.nam.push(y);
    this.ten = { td: U.td, lv: U.lv, tn: U.tn, db: U.db, nh: U.nh.map(x => trung[x[1]] > 1 && x[3] ? x[1] + ', ' + x[3].toLowerCase() : x[1]), hg: U.hg.map(x => x[0]), nt: U.nt, cs: U.cs.map(x => x[0]), ti: U.ti, sp: U.sp, tb: U.tb }; this.neo = {}; for (const k in this.ten) this.neo[k] = new Map(this.ten[k].map((t, i) => [neo(t), i])); this._tk = null;
  },
  /* vai trò: hãng của mình, đối thủ, nhà phân phối của mình. Đổi vai trò thì tính lại toàn bộ */
  vai(v) { const f = (L, k) => new Set((L || []).map(t => this.neo[k].get(neo(t))).filter(i => i !== undefined)); this.toi = f(v.toi, 'hg'); this.doi = f(v.doi, 'hg'); this.npp = f(v.npp, 'nt'); this.dungHopDong(); this.dungGoi(); this.dungMuc(); },

  /* HỢP ĐỒNG = một hoạt chất trong một gói có kết quả, biệt dược gốc để riêng (bg = 1). v là giá trị một năm, f là phần của hãng mình (0 đến 1) */
  dungHopDong() {
    const { D, U } = this, m = new Map(); for (let i = 0; i < this.n; i++) { const bg = D.bg[i], k = (D.tb[i] * 1000 + D.nh[i]) * 2 + bg; let h = m.get(k); if (!h) m.set(k, h = { tb: D.tb[i], nh: D.nh[i], bg, lv: D.lv[i], td: D.td[i], cs: D.cs[i], ti: D.ti[i], ng: D.ng[i], th: 0, na: D.na[i], r: [], tong: 0, luong: 0, hg: new Map() }); h.r.push(i); h.ng = Math.max(h.ng, D.ng[i]); h.th = Math.max(h.th, D.th[i]); }
    const L = this.HD = [...m.values()].sort((a, b) => a.ng - b.ng), truoc = new Map();
    for (const h of L) {
      const coGia = h.r.every(i => D.gi[i] > 0); let can = 0; h.gia = coGia; for (const i of h.r) { const w = coGia ? D.gt[i] : D.sl[i]; h.tong += D.gt[i]; h.luong += D.sl[i]; can += w; h.hg.set(D.hg[i], (h.hg.get(D.hg[i]) || 0) + w); }
      h.hh = themThang(h.ng, h.th); h.v = coGia ? h.tong * 12 / h.th : 0; h.sl = h.luong * 12 / h.th; h.dv = U.dv[D.dv[h.r[0]]]; h.br = [...h.hg].map(([k, w]) => [k, can ? w / can : 0]).sort((a, b) => b[1] - a[1]); h.f = h.br.reduce((s, b) => s + (this.toi.has(b[0]) ? b[1] : 0), 0);
      const k = (h.cs * 1000 + h.nh) * 2 + h.bg, t = truoc.get(k); h.truoc = t || null; if (t) t.sau = h; h.sau = null; truoc.set(k, h);
    }
  },
  /* GÓI THẦU với 4 bước: kh kế hoạch, mo đang mời thầu, cho chờ kết quả, kq có kết quả */
  dungGoi() {
    const { D, U, G0: g, H0: h, nay } = this, L = [], theoTb = new Map(), kq = new Map(); for (let i = 0; i < this.n; i++) { const t = D.tb[i]; kq.has(t) ? kq.get(t).push(i) : kq.set(t, [i]); }
    const hang = g.km.map(() => []); h.g.forEach((k, i) => hang[k].push({ nh: h.nh[i], tn: h.tn[i], bg: h.bg[i], sp: h.sp[i], qc: h.qc[i], dv: h.dv[i], sl: h.sl[i], gi: h.gi[i] }));
    g.km.forEach((km, i) => { const tb = g.tb[i], r = tb >= 0 ? kq.get(tb) : null, p = { km, tb, ma: tb >= 0 ? U.tb[tb] : km, ten: g.ten[i], cs: g.cs[i], ti: U.cs[g.cs[i]][1], ng: g.ng[i], dg: g.dg[i], gi: g.gi[i], du: g.du[i], lk: g.lk[i], na: g.na[i], h: hang[i], r: r || [], ht: '' }; if (tb >= 0) theoTb.set(tb, p); L.push(p); });
    for (const [tb, r] of kq) { let p = theoTb.get(tb); if (!p) L.push(p = { km: '', tb, ma: U.tb[tb], ten: '', cs: D.cs[r[0]], ti: D.ti[r[0]], ng: 0, dg: 0, gi: 0, du: [], lk: '', na: D.na[r[0]], h: [], r }); p.ngkq = D.ng[r[0]]; p.ht = U.ht[D.ht[r[0]]]; p.th = D.th[r[0]]; p.tg = D.tg[r[0]]; }
    const daCo = new Set(); for (const p of L) { p.buoc = p.r.length ? 'kq' : p.tb < 0 ? 'kh' : p.dg >= nay ? 'mo' : 'cho'; p.nhom = [...new Set((p.r.length ? p.r.map(i => D.nh[i]) : p.h.map(x => x.nh)))]; p.cap = [...new Set((p.r.length ? p.r.map(i => D.nh[i] * 2 + D.bg[i]) : p.h.map(x => x.nh * 2 + x.bg)))]; p.bg = p.cap.length > 0 && p.cap.every(x => x % 2); p.lv = new Set(p.nhom.map(k => U.nh[k][0])); p.npp = p.du.some(k => this.npp.has(k)); p.toi = p.r.some(i => this.toi.has(D.hg[i])); p.luc = p.buoc === 'kq' ? p.ngkq : p.ng; p.neo = neo(p.ma); while (daCo.has(p.neo)) p.neo += '-2'; daCo.add(p.neo); }
    this.GOI = L.filter(p => p.buoc === 'kq' || nay - (p.dg || p.ng) < 180); this.goiTheoMa = new Map(this.GOI.map(p => [p.neo, p]));       // quá 6 tháng không có kết quả thì coi như gói đã dừng
  },
  /* MỤC = một hoạt chất tại một bệnh viện (thuốc generic và biệt dược gốc là hai mục, vì đấu thầu ở hai gói), lấy theo hợp đồng mới nhất. Mỗi mục thuộc đúng một tình trạng nên cộng lại đủ 100% */
  dungMuc() {
    const m = new Map(), nay = this.nay, U = this.U; for (const h of this.HD) m.set((h.cs * 1000 + h.nh) * 2 + h.bg, { cs: h.cs, ti: h.ti, nh: h.nh, bg: h.bg, lv: h.lv, td: h.td, hd: h, goi: null, kh: null });
    for (const p of this.GOI) if (p.buoc !== 'kq') for (const c of p.cap) { const k = c >> 1, bg = c % 2, id = (p.cs * 1000 + k) * 2 + bg; let o = m.get(id); if (!o) m.set(id, o = { cs: p.cs, ti: p.ti, nh: k, bg, lv: U.nh[k][0], td: this.tdLv[U.nh[k][0]], hd: null, goi: null, kh: null }); if (o.hd && p.luc < o.hd.ng) continue; if (p.buoc === 'kh') o.kh = p; else if (!o.goi || o.goi.luc < p.luc) o.goi = p; }
    this.CU = 0; this.MUC = []; for (const o of m.values()) {
      const h = o.hd; if (h && !o.goi && nay - h.hh > 730) { this.CU++; continue; }        // hết hạn quá 2 năm mà không có gói mới thì không tính vào dung lượng
      o.con = h ? h.hh - nay : null; o.hieu = h && h.hh >= nay; if (h) { o.v = h.v; o.sl = h.sl; o.dv = h.dv; o.f = h.f; o.br = h.br; } else { const L = (o.goi || o.kh).h.filter(x => x.nh === o.nh && x.bg === o.bg); o.v = L.reduce((s, x) => s + x.sl * x.gi, 0); o.sl = L.reduce((s, x) => s + x.sl, 0); o.dv = U.dv[L[0].dv]; o.f = 0; o.br = []; }
      if (!o.hd && !o.goi) continue; o.st = o.goi ? (o.goi.npp ? 'du' : 'ho') : !o.hieu ? 'ky' : o.f >= .5 ? 'ma' : 'xa'; o.seg = o.goi ? [[o.st, 1]] : !o.hieu ? [['ky', 1]] : [['ma', o.f], ['xa', 1 - o.f]].filter(x => x[1] > 0); this.MUC.push(o);
    }
  },

  /* ───── lọc và cộng ───── b = { td nhóm điều trị, lv phân nhóm, nh hoạt chất, db dạng bào chế, bg loại thuốc, tn nhóm thầu, ti tỉnh }; bỏ trống hoặc -1 là lấy hết.
     tap(b) cho biết hoạt chất nào nằm trong phạm vi đang xem, loc(b) xét thêm loại thuốc */
  tap(b) { return this.U.nh.map((x, k) => !(b.nh >= 0 && k !== b.nh) && !(b.lv >= 0 && x[0] !== b.lv) && !(b.td >= 0 && this.tdLv[x[0]] !== b.td) && !(b.db >= 0 && this.db[k] !== b.db)); },
  loc(b) { const T = this.tap(b); return (k, bg) => T[k] && !(b.bg >= 0 && bg !== b.bg); },
  muc(b) { const f = this.loc(b); return this.MUC.filter(o => f(o.nh, o.bg) && !(b.ti >= 0 && o.ti !== b.ti)); },
  goi(b, buoc) { const f = this.loc(b); return this.GOI.filter(p => (!buoc || p.buoc === buoc) && !(b.ti >= 0 && p.ti !== b.ti) && p.cap.some(c => f(c >> 1, c % 2))); },
  dong(b, [a, z], them) { const { D } = this, f = this.loc(b), ra = []; for (let i = 0; i < this.n; i++) if (D.ng[i] >= a && D.ng[i] <= z && f(D.nh[i], D.bg[i]) && !(b.ti >= 0 && D.ti[i] !== b.ti) && !(b.tn >= 0 && D.tn[i] !== b.tn) && (!them || them(i))) ra.push(i); return ra; },
  giaTriGoi(p, b) { const { D } = this, f = this.loc(b); return p.r.length ? p.r.reduce((s, i) => s + (f(D.nh[i], D.bg[i]) ? D.gt[i] : 0), 0) : p.h.reduce((s, x) => s + (f(x.nh, x.bg) ? x.sl * x.gi : 0), 0); },
  /* chia dung lượng thành 5 phần: ma hãng mình, xa hãng khác, du nhà phân phối đang dự, ho chưa thấy dự, ky hợp đồng đã hết */
  chia(L) { const c = { v: 0, cs: new Set(), thieu: 0 }; for (const k of PHAN) c[k] = { v: 0, cs: new Set() }; for (const o of L) { if (!o.v) { c.thieu++; continue; } c.v += o.v; c.cs.add(o.cs); for (const [k, f] of o.seg) { c[k].v += o.v * f; c[k].cs.add(o.cs); } } return c; },
  /* phần trăm nguyên của 5 phần, cộng lại đúng 100 */
  tron(c) { const L = PHAN.map(k => [k, phan(c[k].v, c.v)]), n = L.map(([k, x]) => [k, Math.floor(x), x % 1]); let thieu = c.v ? 100 - n.reduce((s, x) => s + x[1], 0) : 0; [...n].sort((a, b) => b[2] - a[2]).forEach(x => { if (thieu > 0) { x[1]++; thieu--; } }); return Object.fromEntries(n.map(x => [x[0], x[1]])); },

  /* THỊ PHẦN theo giá trị trúng thầu trong một khoảng ngày */
  khoang(ky) { const n = this.nay; return ky.k === 'tuy' ? [ky.a, ky.z] : ky.k === '12' ? [themThang(n, -12) + 1, n] : ky.k === '3' ? [themThang(n, -3) + 1, n] : [dauNam(+ky.k), Math.min(dauNam(+ky.k + 1) - 1, n)]; },
  thiPhan(r, cot = 'hg') { const { D } = this, m = new Map(); let v = 0; for (const i of r) { const k = D[cot][i]; let o = m.get(k); if (!o) m.set(k, o = { k, v: 0, toi: 0, cs: new Set(), goi: new Set() }); o.v += D.gt[i]; if (this.toi.has(D.hg[i])) o.toi += D.gt[i]; o.cs.add(D.cs[i]); o.goi.add(D.tb[i]); v += D.gt[i]; } const L = [...m.values()].sort((a, b) => b.v - a.v || b.goi.size - a.goi.size); L.forEach((o, i) => { o.pt = phan(o.v, v); o.top = i + 1; }); return { L, v, r }; },
  /* thêm phần tăng giảm so với khoảng liền trước, dài bằng khoảng đang xem */
  soTruoc(b, [a, z], cot = 'hg', them) { const t = this.thiPhan(this.dong(b, [a, z], them), cot), d = z - a + 1, co = a - d >= this.dau - 20; if (co) { const c = new Map(this.thiPhan(this.dong(b, [a - d, a - 1], them), cot).L.map(o => [o.k, o.pt])); t.L.forEach(o => { o.cu = c.get(o.k) || 0; }); } return t; },
  /* TÊN THUỐC: gộp kết quả theo tên thuốc, hàm lượng, nhóm thầu của từng hãng */
  tenThuoc(r) {
    const { D } = this, m = new Map(); let v = 0; for (const i of r) { const k = [D.sp[i], D.qc[i], D.tn[i], D.hg[i], D.nh[i]].join('|'); let o = m.get(k); if (!o) m.set(k, o = { sp: D.sp[i], qc: D.qc[i], tn: D.tn[i], hg: D.hg[i], nh: D.nh[i], sd: D.sd[i], dv: D.dv[i], v: 0, sl: 0, slg: 0, ng: 0, cs: new Set() }); o.v += D.gt[i]; o.sl += D.sl[i]; if (D.gi[i]) o.slg += D.sl[i]; o.cs.add(D.cs[i]); if (D.ng[i] >= o.ng) { o.ng = D.ng[i]; o.sd = D.sd[i]; } v += D.gt[i]; }
    return { v, L: [...m.values()].map(o => ({ ...o, gi: o.slg ? o.v / o.slg : 0, pt: phan(o.v, v) })).sort((a, b) => b.v - a.v) };
  },
  giaBQ(r) { const { D } = this; let g = 0, s = 0; for (const i of r) if (D.gi[i]) { g += D.gt[i]; s += D.sl[i]; } return s ? g / s : 0; },

  /* VIỆC CẦN LÀM: gói đang mời thầu, gói chờ kết quả, hợp đồng sắp hết hạn trong số ngày cho trước. Gần hôm nay nhất đứng trước */
  viec(b, ngay) {
    const L = this.muc(b), ra = [], goi = new Map(), v = L => L.reduce((s, o) => s + o.v, 0); for (const o of L) if (o.goi) goi.has(o.goi) ? goi.get(o.goi).push(o) : goi.set(o.goi, [o]);
    for (const [p, its] of goi) ra.push({ loai: p.buoc, p, cs: p.cs, ti: p.ti, its, con: p.dg - this.nay, v: v(its) });
    const cs = new Map(); for (const o of L) if (!o.goi && o.con <= ngay) { const k = (o.f > 0 ? 'giu' : 'den') + o.cs; cs.has(k) ? cs.get(k).push(o) : cs.set(k, [o]); }
    for (const [k, its] of cs) { its.sort((a, c) => Math.abs(a.con) - Math.abs(c.con)); ra.push({ loai: k.slice(0, 3), cs: its[0].cs, ti: its[0].ti, its, con: its[0].con, v: v(its) }); }
    return ra.sort((a, c) => Math.abs(a.con) - Math.abs(c.con) || c.v - a.v);
  },
  /* tìm không cần dấu, nhiều từ thì phải có đủ */
  chuoi() { if (this._tk) return this._tk; const { U, D } = this, g = k => this.ten[k].map(gon), sp = g('sp'), qc = U.qc.map(gon), hg = g('hg'), nt = g('nt'), cs = g('cs'), tb = g('tb'), nh = g('nh'), sd = U.sd.map(gon), ti = U.ti.map(gon), lv = U.lv.map((t, l) => gon((U.td[this.tdLv[l]] || '') + ' ' + t)), phu = this.phu.map(gon), dang = this.dang.map(gon), tn = U.tn.map(gon); return this._tk = Array.from({ length: this.n }, (_, i) => `${sp[D.sp[i]]} ${qc[D.qc[i]]} ${hg[D.hg[i]]} ${nt[D.nt[i]]} ${cs[D.cs[i]]} ${ti[D.ti[i]] || ''} ${tb[D.tb[i]]} ${nh[D.nh[i]]} ${lv[D.lv[i]]} ${phu[D.nh[i]]} ${dang[D.nh[i]]} ${tn[D.tn[i]] || ''} ${D.bg[i] ? '' : 'generic'} ${sd[D.sd[i]]}`); },
  tim(q, ds) { const T = gon(q).split(/\s+/).filter(Boolean); if (!T.length) return ds; const C = this.chuoi(); return ds.filter(i => T.every(t => C[i].includes(t))); }
};
const khop = q => { const T = gon(q).split(/\s+/).filter(Boolean); return s => { const x = gon(s); return T.every(t => x.includes(t)); }; };

/* Tệp Excel (.xlsx) tự dựng, không cần thư viện */
function tepExcel(ten, cot, dong) {
  const x = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, ''), cs = n => { let s = ''; for (n++; n; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s; return s; };
  const o = (v, r, c, k) => typeof v === 'number' ? `<c r="${cs(c)}${r}" s="2"><v>${v}</v></c>` : `<c r="${cs(c)}${r}" t="inlineStr" s="${k || 0}"><is><t xml:space="preserve">${x(v)}</t></is></c>`;
  const rong = cot.map((c, j) => Math.min(48, Math.max(c.length, ...dong.slice(0, 200).map(d => String(d[j] ?? '').length)) + 3)), X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', S = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main', R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006/';
  const T = {
    '[Content_Types].xml': `${X}<Types xmlns="${P}content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`,
    '_rels/.rels': `${X}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
    'xl/workbook.xml': `${X}<workbook xmlns="${S}" xmlns:r="${R}"><sheets><sheet name="${x(ten).slice(0, 31)}" sheetId="1" r:id="rId1"/></sheets></workbook>`,
    'xl/_rels/workbook.xml.rels': `${X}<Relationships xmlns="${P}relationships"><Relationship Id="rId1" Type="${R}/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${R}/styles" Target="styles.xml"/></Relationships>`,
    'xl/styles.xml': `${X}<styleSheet xmlns="${S}"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0F3A56"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf xfId="0"/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="3" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml': `${X}<worksheet xmlns="${S}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${rong.map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1">${cot.map((c, j) => o(c, 1, j, 1)).join('')}</row>${dong.map((d, i) => `<row r="${i + 2}">${d.map((v, j) => o(v, i + 2, j)).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${cs(cot.length - 1)}${dong.length + 1}"/></worksheet>`
  };
  const B = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = b => { let c = ~0; for (const v of b) c = B[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; }, E = new TextEncoder(), a = [], muc = []; let off = 0;
  const dau = (sig, n, c, l, ct) => { const h = new DataView(new ArrayBuffer(ct ? 46 : 30)); let p = 0; const u4 = v => { h.setUint32(p, v, true); p += 4; }, u2 = v => { h.setUint16(p, v, true); p += 2; }; u4(sig); if (ct) u2(20); u2(20); u2(2048); u2(0); u2(0); u2(33); u4(c); u4(l); u4(l); u2(n); u2(0); if (ct) { u2(0); u2(0); u2(0); u4(0); u4(ct - 1); } return new Uint8Array(h.buffer); };
  for (const k in T) { const n = E.encode(k), d = E.encode(T[k]), c = crc(d); a.push(dau(0x04034b50, n.length, c, d.length), n, d); muc.push(dau(0x02014b50, n.length, c, d.length, off + 1), n); off += 30 + n.length + d.length; }
  const lm = muc.reduce((s, m) => s + m.length, 0), z = new DataView(new ArrayBuffer(22)), n = Object.keys(T).length; z.setUint32(0, 0x06054b50, true); z.setUint16(8, n, true); z.setUint16(10, n, true); z.setUint32(12, lm, true); z.setUint32(16, off, true);
  return new Blob([...a, ...muc, new Uint8Array(z.buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
