/* Trang hướng dẫn: mục lục phần (chân trang), bước + thao tác (bên trái), màn hình diễn lại thao tác (bên phải). Chữ ở hd-loi.js, màn hình và trình phát ở hd-man.js */
const $ = s => document.querySelector(s), O = (i, c = '') => `<div class="o ${c}">${ic(i)}</div>`, MAU = ['n', 'a'], ZIPURL = '../tai-ve/bot-ho-so-thau.zip', WEB = location.protocol.startsWith('http');
const T = [{ id: 'dau', bia: 1 }, ...P], NGAN = { 'cong-dung': 'Giới thiệu', 'cai-dat': 'Cài đặt', 'thiet-lap': 'Thiết lập', tai: 'Tải hồ sơ', 'ket-qua': 'Hàng trúng thầu', drive: 'Google Drive', 'bao-cao': 'Báo cáo email', agent: 'VNeGP Agent', 'hoi-dap': 'Sự cố', 'tuy-chinh': 'Tùy chỉnh' };
const CU2 = { 'vi-du': 'nguyen-ly', 'benh-vien': 'thiet-lap', 'mat-hang': 'thiet-lap' };
let i = 0, b = 0, t = 0, chayTD = !YEN, phats = [];
const VONG = { bia: [['bt'], ['bt', 'q1', 'nhin', 2200], ['z0'], ['z1', 'tim', 'go', LV], ['z2', 'tbmt', 'bam'], ['z2', 'hsmt', 'bam'], ['z2', 'lamro', 'bam'], ['bt', 'q2', 'nhin', 3600], ['bt', 'q3', 'nhin', 3600], ['bt', 'q4', 'nhin', 3600], ['n0'], ['h0'], ['r4', 'hang', 'khoanh'], ['bt']] };
async function vong(E, C) { const p = new Phat(E); phats.push(p); while (await p.chay(C)); }
const trang = {
  bia: () => `<div class="bia"><div class="l"><p class="up">${BIA.tren}</p><h1 class="up" style="--d:.1s">${BIA.ten}</h1><p class="up" style="--d:.2s">${BIA.mota}</p><div class="nut2 up" style="--d:.35s"><button class="taive" data-d="1">${ic('play')}${BIA.nut}</button>${WEB ? `<a class="taive p" href="${ZIPURL}" download>${ic('download')}${BIA.nut2}</a>` : ''}</div></div><div class="r"><div class="phim ca" id="ph"></div></div></div>`,
  the: p => `<div class="lu ${p.the.length > 6 ? 'c3 c4' : p.the.length > 4 ? 'c3' : 'c2'}">${p.the.map((x, k) => `<div class="the up" style="--d:${.1 + k * .12}s;--s:7rem">${O(x[0], MAU[k % 2])}<div><b>${x[1]}</b><p>${x[2]}</p></div></div>`).join('')}</div>`,
  tuy: p => `<div class="tuy"><div class="tg">${p.the.map((x, k) => `<div class="the up" style="--d:${.1 + k * .15}s;--s:6rem">${O(x[0], MAU[k % 2])}<div><b>${x[1]}</b><p>${x[2]}</p><p class="kn">${ic(k ? 'copy' : 'mail')}<span>${x[3]}</span></p></div></div>`).join('')}</div>
    <div class="pr up" style="--d:.3s"><div class="pd"><b>Prompt cho Claude Code</b><button class="taive" data-chep>${ic('copy')}<span>Sao chép prompt</span></button></div><div class="po">${p.o.map(x => `<label>${x[1]}<input data-o="${x[0]}" placeholder="Ví dụ ${x[2]}" autocomplete="off"></label>`).join('')}</div><pre tabindex="0" aria-label="Nội dung prompt"></pre></div></div>`,
  sau: p => `<div class="sau">${p.sau.map((x, k) => `<div class="pop" style="--d:${.1 + k * .18}s">${O(x[0], MAU[k % 2])}<b>${x[1]}</b><div class="tep">${x[2].map(y => y[0] === '*' ? `<span class="ag">${y.slice(1)}</span>` : `<span>${y}</span>`).join('')}</div></div>`).join('')}<div class="ghi fd" style="--d:1.3s"><span>${p.ghi[0]}</span><span class="ag">${p.ghi[1]}</span></div></div>`,
  buoc: p => `<div class="hai"><div class="phai"><div class="phim ${p.id === 'nguyen-ly' ? 'ca' : ''}" id="ph"></div><div class="dk"><button data-p="-1" aria-label="Thao tác trước">${ic('arrow-left')}</button><button data-p="0" class="to" aria-label="Phát hoặc tạm dừng"></button><button data-p="1" aria-label="Thao tác sau">${ic('arrow-right')}</button><div class="vach">${p.b.map((x, k) => `<i data-b="${k}" title="${x.ten}">${x.tt.map(() => '<s></s>').join('')}</i>`).join('')}</div><button data-toc>1×</button></div><p class="cau"></p></div><ol class="trai">${p.b.map((x, k) => `<li class="bc"><button data-b="${k}"><i>${k + 1}</i><b>${x.ten}</b></button><div class="ct"><div><ol>${x.tt.map((y, j) => `<li><button data-t2="${j}"><i>${j + 1}</i><span>${y[0]}</span></button></li>`).join('')}</ol>${x.ly ? `<p class="ly">${ic('triangle-alert')}<span>${x.ly}</span></p>` : ''}</div></div></li>`).join('')}</ol></div>`
};
/* Phần Tùy chỉnh: prompt đổi theo thông tin điền; chữ người dùng điền được tô đậm */
const DIEN = {}, chu = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const vePrompt = () => { $('.pr pre').innerHTML = chu(dienPrompt(Object.fromEntries(Object.entries(DIEN).map(([k, v]) => [k, v.trim() && '\u0001' + v.trim() + '\u0002'])))).replace(/\[điền [^\]]+\]/g, m => `<i>${m}</i>`).replace(/\u0001/g, '<u>').replace(/\u0002/g, '</u>'); };
async function chepPrompt(B) {
  const t = dienPrompt(DIEN); let ok = true;
  try { await navigator.clipboard.writeText(t); } catch (e) { const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); }
  const s = B.querySelector('span'); s.textContent = ok ? 'Đã sao chép' : 'Chưa chép được, hãy bôi đen để chép'; setTimeout(() => { s.textContent = 'Sao chép prompt'; }, 2500);
}
function hien() {
  phats.forEach(p => p.huy()); phats = []; const p = T[i], S = $('#sl');
  S.innerHTML = p.bia ? trang.bia() : `<div class="pg"><h1><small>Phần ${i}</small>${p.ten}</h1><p class="sub">${p.mota}</p><div class="rule"></div><div class="bd">${p.b ? trang.buoc(p) : trang[p.loai](p)}</div></div>`; S.scrollTop = 0;
  if (p.bia) vong($('#ph'), VONG.bia);
  if (p.loai === 'tuy') { document.querySelectorAll('[data-o]').forEach(e => { e.value = DIEN[e.dataset.o] || ''; e.oninput = () => { DIEN[e.dataset.o] = e.value; vePrompt(); }; }); vePrompt(); }
  if (p.b) { phats.push(new Phat($('#ph'))); thaotac(); }
  let cuoi = ''; T.slice(0, i + 1).forEach(x => { if (NGAN[x.id]) cuoi = x.id; });
  $('#ft').innerHTML = Object.entries(NGAN).map(([k, v]) => `<button class="nv ${k === cuoi ? 'on' : ''}" data-m="${k}">${v}</button>`).join('') + `<span class="sp"></span>${WEB && !p.bia ? `<a class="nv tv" href="${ZIPURL}" download>${BIA.nut2}</a>` : ''}<button class="bt" data-d="-1" aria-label="Phần trước">${ic('arrow-left')}</button><button class="bt" data-d="1" aria-label="Phần sau">${ic('arrow-right')}</button><span class="so">${i + 1} / ${T.length}</span>`;
  $('#pr').style.width = (i + 1) / T.length * 100 + '%';
}
/* diễn thao tác t của bước b, xong thì sang thao tác kế tiếp */
async function thaotac() {
  const p = T[i], x = p.b[b], y = x.tt[t], ph = phats[0]; ghi();
  document.querySelectorAll('.bc').forEach((e, k) => { e.classList.toggle('on', k === b); e.classList.toggle('qua', k < b); e.querySelectorAll('.ct li').forEach((l, j) => { l.classList.toggle('on', k === b && j === t); l.classList.toggle('qua', k === b && j < t); }); });
  document.querySelectorAll('.vach i').forEach((e, k) => [...e.children].forEach((s, j) => { s.className = k < b || k === b && j < t ? 'x' : k === b && j === t ? 'd' : ''; }));
  $('.cau').innerHTML = `<b>Bước ${b + 1}.${t + 1}</b> ${y[0]}`; nutPhat(); if (innerWidth > 820) setTimeout(() => document.querySelector('.ct li.on')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }), 350);
  if (await ph.chay(y.slice(1), 1400 + y[0].split(' ').length * 260)) { if (chayTD) sang(1, true); else nutPhat(); }
}
const nutPhat = () => { const e = document.querySelector('[data-p="0"]'); if (e) e.innerHTML = ic(chayTD ? 'pause' : 'play'); };
function sang(d, tu) {
  const p = T[i]; if (!p.b) return trangKe(d);
  if (p.b[b].tt[t + d]) t += d; else if (p.b[b + d]) { b += d; t = d < 0 ? p.b[b].tt.length - 1 : 0; } else { if (tu && !(T[i + 1] && T[i + 1].b)) { chayTD = false; return nutPhat(); } return trangKe(d); }
  phats[0].dung = false; thaotac();
}
function trangKe(d) { if (!T[i + d]) return; i += d; b = d < 0 && T[i].b ? T[i].b.length - 1 : 0; t = 0; hien(); ghi(); }
const ghi = () => { try { history.replaceState(null, '', '#' + T[i].id + (T[i].b && (b || t) ? '.' + (b + 1) + (t ? '.' + (t + 1) : '') : '')); } catch (e) {} };
function moHash() { const [k, x, y] = decodeURIComponent(location.hash.slice(1)).split('.'), n = T.findIndex(p => p.id === (CU2[k] || k)); i = Math.max(0, n); const B = T[i].b; b = B ? Math.min(B.length, Math.max(1, +x || (k === 'mat-hang' ? 2 : 1))) - 1 : 0; t = B ? Math.min(B[b].tt.length, Math.max(1, +y || 1)) - 1 : 0; hien(); }
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let x;
  if ((x = q('[data-chep]'))) chepPrompt(x);
  else if ((x = q('[data-t2]'))) { t = +x.dataset.t2; phats[0].dung = false; thaotac(); }
  else if ((x = q('[data-b]'))) { b = +x.dataset.b; t = 0; phats[0].dung = false; thaotac(); }
  else if ((x = q('[data-p]'))) { const d = +x.dataset.p; if (d) sang(d); else { chayTD = !chayTD; phats[0].dung = !chayTD; nutPhat(); if (chayTD && !phats[0].dangchay) thaotac(); } }
  else if (q('[data-toc]')) { TOCDO = TOCDO === 1 ? 1.5 : TOCDO === 1.5 ? 2 : TOCDO === 2 ? .75 : 1; q('[data-toc]').textContent = String(TOCDO).replace('.', ',') + '×'; }
  else if ((x = q('[data-m]'))) { i = T.findIndex(p => p.id === x.dataset.m); b = t = 0; hien(); ghi(); }
  else if ((x = q('[data-d]'))) trangKe(+x.dataset.d);
});
addEventListener('keydown', e => { if (e.target.closest('input,pre')) return; if (e.key === ' ' && T[i].b && !e.target.closest('button,a')) { e.preventDefault(); $('[data-p="0"]').click(); } else if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); sang(1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); sang(-1); } });
let X0 = null, Y0 = 0; addEventListener('touchstart', e => { X0 = e.touches[0].clientX; Y0 = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { if (X0 === null) return; const dx = e.changedTouches[0].clientX - X0, dy = e.changedTouches[0].clientY - Y0; X0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) trangKe(dx < 0 ? 1 : -1); }, { passive: true });
addEventListener('hashchange', moHash); moHash();
