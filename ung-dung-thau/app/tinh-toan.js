/* PHẦN TÍNH TOÁN: đọc gói dữ liệu, lọc, cộng, xếp hạng. Không đụng tới giao diện.
   Gói dữ liệu: tu = các bảng tên (nhóm hàng, hãng, nhà thầu, cơ sở y tế, tỉnh…), d = các cột số, mỗi vị trí là một dòng trúng thầu. */
const MOC0 = Date.UTC(2020, 0, 1), NGAY = 864e5;
const gon = s => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim(), neo = s => gon(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const ngayTu = n => new Date(MOC0 + n * NGAY), soNgay = d => Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - MOC0) / NGAY), themThang = (n, t) => { const d = ngayTu(n); d.setUTCMonth(d.getUTCMonth() + t); return Math.round((d.getTime() - MOC0) / NGAY); };
const vn = n => { const d = ngayTu(n); return `${String(d.getUTCDate()).padStart(2, 0)}/${String(d.getUTCMonth() + 1).padStart(2, 0)}/${d.getUTCFullYear()}`; };
const F0 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 }), F1 = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 1 });
const so = n => F0.format(n), soGon = n => n >= 1e9 ? F1.format(n / 1e9) + ' tỷ' : n >= 1e6 ? F1.format(n / 1e6) + ' triệu' : n >= 1e4 ? F0.format(n / 1e3) + ' nghìn' : F0.format(n), pt = x => !isFinite(x) ? '0%' : (x > 0 && x < .1 ? F1 : F0).format(x * 100) + '%';

const DL = {
  U: null, D: null, n: 0, HD: [], nay: soNgay(new Date()),
  /* lech: số ngày dời đi, chỉ dùng cho dữ liệu mẫu để ngày tháng luôn gần hôm nay */
  nap(goi, lech = 0) {
    const U = this.U = goi.tu, D = this.D = goi.d; this.n = D.nh.length; this.bao = goi.bao || 90; this.luc = goi.luc; for (const k of ['nh', 'hg', 'nt', 'cs', 'sp', 'qc', 'dv', 'xx', 'sd', 'tb', 'ht', 'ti']) U[k] = U[k] || [];
    if (lech) { D.ng = D.ng.map(x => x + lech); D.na = D.na.map(x => x + lech); }
    D.hh = D.ng.map((x, i) => themThang(x, D.th[i])); D.lv = D.nh.map(k => U.nh[k][0]); D.ti = D.cs.map(k => U.cs[k][1]); D.gt = D.sl.map((x, i) => x * D.gi[i]);
    this.coGia = D.gi.some(x => x > 0); this.dau = D.ng.reduce((a, b) => Math.min(a, b), 1e9); this.cuoi = D.ng.reduce((a, b) => Math.max(a, b), 0); this.napCuoi = D.na.reduce((a, b) => Math.max(a, b), 0);
    this.ten = { nh: U.nh.map(x => x[1]), hg: U.hg.map(x => x[0]), nt: U.nt, cs: U.cs.map(x => x[0]), ti: U.ti, sp: U.sp, tb: U.tb }; this.neo = {}; for (const k in this.ten) this.neo[k] = new Map(this.ten[k].map((t, i) => [neo(t), i]));
    this.hopDong(); this._tk = null;
  },
  /* Hợp đồng = một nhóm hàng trong một gói. Từ đó biết nơi nào đang dùng hãng nào, vừa đổi hãng, khi nào hết hạn */
  hopDong() {
    const { D } = this, m = new Map(); for (let i = 0; i < this.n; i++) { const k = D.tb[i] * 1000 + D.nh[i]; let h = m.get(k); if (!h) m.set(k, h = { tb: D.tb[i], nh: D.nh[i], cs: D.cs[i], ti: D.ti[i], ng: D.ng[i], hh: D.hh[i], na: D.na[i], r: [], q: new Map() }); h.r.push(i); h.q.set(D.hg[i], (h.q.get(D.hg[i]) || 0) + 1); }
    const L = [...m.values()].sort((a, b) => a.ng - b.ng), truoc = new Map(); for (const h of L) { h.hg = [...h.q].sort((a, b) => b[1] - a[1])[0][0]; h.nt = D.nt[h.r.find(i => D.hg[i] === h.hg)]; const k = h.cs * 1000 + h.nh, t = truoc.get(k); if (t) { h.truoc = t; t.sau = h; } truoc.set(k, h); } this.HD = L;
  },
  /* lọc theo bộ lọc chung + khoảng ngày + điều kiện thêm; trả danh sách vị trí dòng */
  loc(b, [a, z], them) { const { D } = this, ra = []; for (let i = 0; i < this.n; i++) if (D.ng[i] >= a && D.ng[i] <= z && (b.lv < 0 || D.lv[i] === b.lv) && (b.nh < 0 || D.nh[i] === b.nh) && (b.ti < 0 || D.ti[i] === b.ti) && (!them || them(i))) ra.push(i); return ra; },
  /* cộng theo một cột: mỗi mục có mh mặt hàng, goi gói, sl số lượng, gt giá trị */
  gom(ds, cot) { const { D } = this, m = new Map(), C = typeof cot === 'string' ? D[cot] : null; for (const i of ds) { const k = C ? C[i] : cot(i); let o = m.get(k); if (!o) m.set(k, o = { k, mh: 0, sl: 0, gt: 0, G: new Set() }); o.mh++; o.sl += D.sl[i]; o.gt += D.gt[i]; o.G.add(D.tb[i]); } m.forEach(o => { o.goi = o.G.size; }); return m; },
  hang(ds, cot, td) { return [...this.gom(ds, cot).values()].sort((a, b) => b[td] - a[td] || b.mh - a.mh); },
  tong(ds, td) { if (td === 'mh') return ds.length; const { D } = this; if (td === 'goi') return new Set(ds.map(i => D.tb[i])).size; const C = td === 'sl' ? D.sl : D.gt; let s = 0; for (const i of ds) s += C[i]; return s; },
  dem(ds, cot) { const C = this.D[cot], s = new Set(); for (const i of ds) s.add(C[i]); return s.size; },
  /* các mốc tháng hoặc quý để vẽ xu hướng */
  moc([a, z], kieu) { const ra = [], d = ngayTu(a), b = kieu === 'quy' ? 3 : 1; let y = d.getUTCFullYear(), m = kieu === 'quy' ? Math.floor(d.getUTCMonth() / 3) * 3 : d.getUTCMonth(); for (; ;) { const t = Math.round((Date.UTC(y, m, 1) - MOC0) / NGAY); if (t > z) break; m += b; if (m > 11) { m -= 12; y++; } const e = Math.round((Date.UTC(y, m, 1) - MOC0) / NGAY) - 1, x = ngayTu(t); ra.push({ a: Math.max(t, a), z: Math.min(e, z), ten: kieu === 'quy' ? `Q${x.getUTCMonth() / 3 + 1}/${String(x.getUTCFullYear()).slice(2)}` : `T${x.getUTCMonth() + 1}`, day: kieu === 'quy' ? `Quý ${x.getUTCMonth() / 3 + 1} năm ${x.getUTCFullYear()}` : `Tháng ${x.getUTCMonth() + 1} năm ${x.getUTCFullYear()}` }); } return ra; },
  xepMoc(ds, M) { const r = M.map(() => []), { D } = this; for (const i of ds) { let l = 0, h = M.length - 1; while (l < h) { const g = (l + h + 1) >> 1; if (M[g].a <= D.ng[i]) l = g; else h = g - 1; } r[l].push(i); } return r; },
  /* tìm không cần dấu, nhiều từ thì phải có đủ */
  chuoi() { if (this._tk) return this._tk; const { U, D } = this, g = k => this.ten[k].map(gon), sp = g('sp'), qc = U.qc.map(gon), hg = g('hg'), nt = g('nt'), cs = g('cs'), tb = g('tb'), nh = g('nh'), sd = U.sd.map(gon), ti = U.ti.map(gon); this._tk = Array.from({ length: this.n }, (_, i) => `${sp[D.sp[i]]} ${qc[D.qc[i]]} ${hg[D.hg[i]]} ${nt[D.nt[i]]} ${cs[D.cs[i]]} ${ti[D.ti[i]] || ''} ${tb[D.tb[i]]} ${nh[D.nh[i]]} ${sd[D.sd[i]]}`); return this._tk; },
  tim(q, ds) { const T = gon(q).split(/\s+/).filter(Boolean); if (!T.length) return ds; const C = this.chuoi(); return ds.filter(i => T.every(t => C[i].includes(t))); }
};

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
    'xl/styles.xml': `${X}<styleSheet xmlns="${S}"><fonts count="2"><font><sz val="11"/><name val="Arial"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF0F5E63"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf xfId="0"/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/><xf numFmtId="3" applyNumberFormat="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`,
    'xl/worksheets/sheet1.xml': `${X}<worksheet xmlns="${S}"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${rong.map((w, j) => `<col min="${j + 1}" max="${j + 1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData><row r="1">${cot.map((c, j) => o(c, 1, j, 1)).join('')}</row>${dong.map((d, i) => `<row r="${i + 2}">${d.map((v, j) => o(v, i + 2, j)).join('')}</row>`).join('')}</sheetData><autoFilter ref="A1:${cs(cot.length - 1)}${dong.length + 1}"/></worksheet>`
  };
  const B = Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; }), crc = b => { let c = ~0; for (const v of b) c = B[(c ^ v) & 255] ^ (c >>> 8); return ~c >>> 0; }, E = new TextEncoder(), a = [], muc = []; let off = 0;
  const dau = (sig, n, c, l, ct) => { const h = new DataView(new ArrayBuffer(ct ? 46 : 30)); let p = 0; const u4 = v => { h.setUint32(p, v, true); p += 4; }, u2 = v => { h.setUint16(p, v, true); p += 2; }; u4(sig); if (ct) u2(20); u2(20); u2(2048); u2(0); u2(0); u2(33); u4(c); u4(l); u4(l); u2(n); u2(0); if (ct) { u2(0); u2(0); u2(0); u4(0); u4(ct - 1); } return new Uint8Array(h.buffer); };
  for (const k in T) { const n = E.encode(k), d = E.encode(T[k]), c = crc(d); a.push(dau(0x04034b50, n.length, c, d.length), n, d); muc.push(dau(0x02014b50, n.length, c, d.length, off + 1), n); off += 30 + n.length + d.length; }
  const lm = muc.reduce((s, m) => s + m.length, 0), z = new DataView(new ArrayBuffer(22)), n = Object.keys(T).length; z.setUint32(0, 0x06054b50, true); z.setUint16(8, n, true); z.setUint16(10, n, true); z.setUint32(12, lm, true); z.setUint32(16, off, true);
  return new Blob([...a, ...muc, new Uint8Array(z.buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
