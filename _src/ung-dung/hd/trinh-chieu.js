/* TRANG HƯỚNG DẪN: mục lục (chân trang), bước và thao tác (bên trái), màn hình diễn lại thao tác (bên phải). Chữ ở loi.js, prompt ở prompt.js, màn hình ở man.js */
const $ = s => document.querySelector(s), O = (i, c = '') => `<div class="o ${c}">${ic(i)}</div>`, MAU = ['n', 'a'], T = [{ id: 'dau', bia: 1 }, ...P], APPURL = 'app/';
let i = 0, b = 0, t = 0, chayTD = !YEN, phats = [], mauDang = 0;
const VONG = [['tq'], ['tq', 'thanh', 'khoanh'], ['tq2', 'sp', 'khoanh'], ['bd', 'ds', 'khoanh'], ['bd', 'ban', 'khoanh'], ['gt', 'the', 'khoanh'], ['dt', 'nam', 'khoanh'], ['cs2', 'sp', 'khoanh'], ['sd'], ['lc1', 'bang', 'nhin', 5200], ['lc3', 'bieu', 'nhin', 4200], ['dt3'], ['wa']];
async function vong(E, C) { const p = new Phat(E); phats.push(p); while (await p.chay(C)); }
const nutChep = (k, chu) => `<button class="taive" data-chep="${k}">${ic('copy')}<span>${chu}</span></button>`;
/* prompt: chữ trong ngoặc vuông là chỗ cần điền, tiêu đề viết hoa in đậm */
const chu = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), inPrompt = s => chu(s).replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`).replace(/^([A-ZÀ-Ỹ][A-ZÀ-Ỹ ,]{4,})$/gm, '<b>$1</b>').replace(/\u0001/g, '<u>').replace(/\u0002/g, '</u>');
const DIEN = {}, NOIDUNG = { ma: () => MA_GS, pr: () => dienPrompt(DIEN), mau: () => MAU_PROMPT[mauDang][2], mr: () => P.find(p => p.id === 'mo-rong').prompt };
const trang = {
  bia: () => `<div class="bia"><div class="l"><p class="up">${BIA.tren}</p><h1 class="up" style="--d:.1s">${BIA.ten}</h1><p class="up" style="--d:.2s">${BIA.mota}</p><div class="nut2 up" style="--d:.35s"><button class="taive" data-d="1">${ic('play')}${BIA.nut}</button><a class="taive p" href="${APPURL}">${ic('monitor')}${BIA.nut2}</a><a class="taive p" href="${TV}giao-dien-mau.html" download>${ic('download')}${BIA.nut3}</a></div></div><div class="r"><div class="phim" id="ph"></div></div></div>`,
  the: p => `<div class="lu c3 c4">${p.the.map((x, k) => `<div class="the up" style="--d:${.1 + k * .1}s;--s:7rem">${O(x[0], MAU[k % 2])}<div><b>${x[1]}</b><p>${x[2]}</p></div></div>`).join('')}</div>`,
  bang: p => `<div class="ba3"><div class="dau3"><span></span>${p.cot.map((x, k) => `<div class="pop" style="--d:${.1 + k * .15}s;--s:6rem">${O(x[0], ['a', 'n', 'y'][k])}<b>${x[1]}</b><small>${x[2]}</small></div>`).join('')}</div>${p.hang.map((r, k) => `<div class="h3 up" style="--d:${.4 + k * .15}s">${r.map((v, j) => j ? `<p data-c="${p.cot[j - 1][1]}">${v}</p>` : `<b>${v}</b>`).join('')}</div>`).join('')}</div>`,
  cb: p => `<div class="cb"><div class="cbt3">${p.the.map((x, k) => `<div class="the up" style="--d:${.1 + k * .12}s;--s:6rem">${O(x[0], MAU[k % 2])}<div><b>${x[1]}</b><p>${x[2]}</p></div></div>`).join('')}</div><div class="cbf">${p.tep.map((x, k) => `<div class="up" style="--d:${.4 + k * .1}s">${ic(x[4])}<p><b>${x[0]}</b><span>${x[1]}</span></p>${x[3] ? nutChep('ma', 'Sao chép') : `<a class="taive" href="${TV + x[2]}" download>${ic('download')}<span>Tải về</span></a>`}</div>`).join('')}</div><p class="ghc">${p.ghi}</p></div>`,
  pr: () => `<div class="tuy prm2"><div class="prl"><div class="po po1">${O_DIEN.map(x => `<label>${x[1]}<input data-o="${x[0]}" placeholder="Ví dụ ${x[2]}" autocomplete="off"></label>`).join('')}</div><ol class="cach">${['Tạo kho GitHub mang tên ứng dụng như phần Đưa ứng dụng lên GitHub, chỉ kéo vào tệp giao-dien-mau.html.', 'Mở claude.ai/code, chọn kho vừa tạo, dán prompt rồi gửi.', 'Trả lời các câu Claude hỏi lại, xem ảnh từng màn hình, đồng ý thì Claude làm tiếp phần máy chủ.'].map((x, k) => `<li><i>${k + 1}</i>${x}</li>`).join('')}</ol></div><div class="pr up" style="--d:.2s"><div class="pd"><b>Prompt xây ứng dụng</b>${nutChep('pr', 'Sao chép prompt')}</div><pre tabindex="0" aria-label="Nội dung prompt"></pre></div></div>`,
  mau: () => { let n = ''; return `<div class="tuy mau2"><div class="mds" role="list">${MAU_PROMPT.map((x, k) => (x[0] !== n ? `<h4>${n = x[0]}</h4>` : '') + `<button data-mau="${k}" class="${k === mauDang ? 'on' : ''}">${x[1]}</button>`).join('')}</div><div class="mph"><div class="pr"><div class="pd"><b class="mten"></b>${nutChep('mau', 'Sao chép')}</div><pre tabindex="0"></pre></div><div class="meo"><p><b>Nói rõ ba điều</b>Đang ở màn hình nào, đang thấy gì, muốn thấy gì. Gửi kèm ảnh chụp màn hình thì càng nhanh.</p><p><b>Mỗi lần một việc</b>Xem ảnh, gộp vào ứng dụng, rồi mới sang việc kế tiếp.</p><p><b>Muốn quay lại bản trước</b>Nhắn Claude Code hoàn tác thay đổi vừa gộp.</p></div></div></div>`; },
  hoi: p => `<div class="hoi">${p.hoi.map((x, k) => `<div class="up" style="--d:${.05 + k * .07}s"><b>${ic('circle-help')}${x[0]}</b><p>${x[1]}</p></div>`).join('')}</div>`,
  mr: p => `<div class="mr"><div class="chuoi">${p.chuoi.map((x, k) => `<div class="pop" style="--d:${.1 + k * .2}s;--s:6rem">${O(x[0], ['', 'y', 'n', '', 'a'][k])}<p><b>${x[1]}</b>${x[2]}</p></div>`).join('')}</div><div class="mr2"><div class="mrv"><div class="d"><b>Áp dụng cho</b><b>Dữ liệu đưa vào</b><b>Ứng dụng trả lời</b></div>${p.vd.map((x, k) => `<div class="up" style="--d:${1 + k * .1}s"><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]}</span></div>`).join('')}</div><div class="pr up" style="--d:.8s"><div class="pd"><b>Prompt cho loại dữ liệu khác</b>${nutChep('mr', 'Sao chép')}</div><pre tabindex="0">${inPrompt(p.prompt)}</pre></div></div></div>`,
  buoc: p => `<div class="hai"><div class="phai"><div class="phim" id="ph"></div><div class="dk"><button data-p="-1" aria-label="Thao tác trước">${ic('arrow-left')}</button><button data-p="0" class="to" aria-label="Phát hoặc tạm dừng"></button><button data-p="1" aria-label="Thao tác sau">${ic('arrow-right')}</button><div class="vach">${p.b.map((x, k) => `<i data-b="${k}" title="${x.ten}">${x.tt.map(() => '<s></s>').join('')}</i>`).join('')}</div><button data-toc>1×</button></div><p class="cau"></p></div><ol class="trai">${p.b.map((x, k) => `<li class="bc"><button data-b="${k}"><i>${k + 1}</i><b>${x.ten}</b></button><div class="ct"><div><ol>${x.tt.map((y, j) => `<li><button data-t2="${j}"><i>${j + 1}</i><span>${y[0]}</span></button></li>`).join('')}</ol>${x.ly ? `<p class="ly">${ic('triangle-alert')}<span>${x.ly}</span></p>` : ''}</div></div></li>`).join('')}</ol></div>`
};
const vePrompt = () => { $('.pr pre').innerHTML = inPrompt(dienPrompt(Object.fromEntries(Object.entries(DIEN).map(([k, v]) => [k, v.trim() && '\u0001' + v.trim() + '\u0002'])))); };
const veMau = () => { document.querySelectorAll('[data-mau]').forEach((e, k) => e.classList.toggle('on', k === mauDang)); $('.mten').textContent = MAU_PROMPT[mauDang][1]; $('.mph pre').innerHTML = inPrompt(MAU_PROMPT[mauDang][2]); };
async function chep(B) {
  const x = NOIDUNG[B.dataset.chep](); let ok = true;
  try { await navigator.clipboard.writeText(x); } catch (e) { const a = document.createElement('textarea'); a.value = x; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); }
  const s = B.querySelector('span'), cu = s.dataset.cu || (s.dataset.cu = s.textContent); s.textContent = ok ? 'Đã sao chép' : 'Chưa chép được'; clearTimeout(B.hen); B.hen = setTimeout(() => { s.textContent = cu; }, 2500);
}
function hien() {
  phats.forEach(p => p.huy()); phats = []; const p = T[i], S = $('#sl');
  S.innerHTML = p.bia ? trang.bia() : `<div class="pg"><h1><small>Phần ${i}</small>${p.ten}</h1><p class="sub">${p.mota}</p><div class="rule"></div><div class="bd">${p.b ? trang.buoc(p) : trang[p.loai](p)}</div></div>`; S.scrollTop = 0;
  if (p.bia) vong($('#ph'), VONG);
  if (p.loai === 'pr') { document.querySelectorAll('[data-o]').forEach(e => { e.value = DIEN[e.dataset.o] || ''; e.oninput = () => { DIEN[e.dataset.o] = e.value; vePrompt(); }; }); vePrompt(); }
  if (p.loai === 'mau') veMau();
  if (p.b) { phats.push(new Phat($('#ph'))); thaotac(); }
  let cuoi = ''; T.slice(0, i + 1).forEach(x => { if (NGAN[x.id]) cuoi = x.id; });
  $('#ft').innerHTML = `<a class="nha" href="../" aria-label="Trang chủ AFB">${ic('arrow-left')}AFB</a>` + Object.entries(NGAN).map(([k, v]) => `<button class="nv ${k === cuoi ? 'on' : ''}" data-m="${k}">${v}</button>`).join('') + `<span class="sp"></span><button class="nv ml2" data-ml>${ic('list-checks')}Mục lục</button><button class="bt" data-d="-1" aria-label="Phần trước">${ic('arrow-left')}</button><button class="bt" data-d="1" aria-label="Phần sau">${ic('arrow-right')}</button><span class="so">${i + 1} / ${T.length}</span>`;
  $('#pr').style.width = (i + 1) / T.length * 100 + '%';
}
/* mục lục đầy đủ, dùng nhiều nhất trên điện thoại */
function mucLuc(mo) { let e = $('#mluc'); if (e) e.remove(); if (!mo || e) return; e = document.createElement('div'); e.id = 'mluc'; e.innerHTML = `<div role="dialog" aria-label="Mục lục">${T.map((x, k) => `<button data-k="${k}" class="${k === i ? 'on' : ''}"><i>${k || ''}</i>${x.bia ? 'Trang đầu' : x.ten}</button>`).join('')}</div>`; document.body.append(e); e.querySelector('.on').scrollIntoView({ block: 'center' }); }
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
function moHash() { const [k, x, y] = decodeURIComponent(location.hash.slice(1)).split('.'); i = Math.max(0, T.findIndex(p => p.id === k)); const B = T[i].b; b = B ? Math.min(B.length, Math.max(1, +x || 1)) - 1 : 0; t = B ? Math.min(B[b].tt.length, Math.max(1, +y || 1)) - 1 : 0; hien(); }
document.addEventListener('click', e => {
  const q = s => e.target.closest(s); let x;
  if ((x = q('[data-chep]'))) chep(x);
  else if (q('[data-ml]')) mucLuc(1);
  else if ((x = q('[data-k]'))) { i = +x.dataset.k; b = t = 0; mucLuc(0); hien(); ghi(); }
  else if (q('#mluc')) mucLuc(0);
  else if ((x = q('[data-mau]'))) { mauDang = +x.dataset.mau; veMau(); if (innerWidth < 821) $('.mph').scrollIntoView({ behavior: 'smooth' }); }
  else if ((x = q('[data-t2]'))) { t = +x.dataset.t2; phats[0].dung = false; thaotac(); }
  else if ((x = q('[data-b]'))) { b = +x.dataset.b; t = 0; phats[0].dung = false; thaotac(); }
  else if ((x = q('[data-p]'))) { const d = +x.dataset.p; if (d) sang(d); else { chayTD = !chayTD; phats[0].dung = !chayTD; nutPhat(); if (chayTD && !phats[0].dangchay) thaotac(); } }
  else if (q('[data-toc]')) { TOCDO = TOCDO === 1 ? 1.5 : TOCDO === 1.5 ? 2 : TOCDO === 2 ? .75 : 1; q('[data-toc]').textContent = String(TOCDO).replace('.', ',') + '×'; }
  else if ((x = q('[data-m]'))) { i = T.findIndex(p => p.id === x.dataset.m); b = t = 0; hien(); ghi(); }
  else if ((x = q('[data-d]'))) trangKe(+x.dataset.d);
});
addEventListener('keydown', e => { if (e.key === 'Escape') mucLuc(0); if (e.target.closest('input,pre')) return; if (e.key === ' ' && T[i].b && !e.target.closest('button,a')) { e.preventDefault(); $('[data-p="0"]').click(); } else if (['ArrowRight', 'PageDown'].includes(e.key)) { e.preventDefault(); sang(1); } else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); sang(-1); } });
let X0 = null, Y0 = 0; addEventListener('touchstart', e => { X0 = e.target.closest('pre,input') ? null : e.touches[0].clientX; Y0 = e.touches[0].clientY; }, { passive: true });
addEventListener('touchend', e => { if (X0 === null) return; const dx = e.changedTouches[0].clientX - X0, dy = e.changedTouches[0].clientY - Y0; X0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > 2 * Math.abs(dy)) trangKe(dx < 0 ? 1 : -1); }, { passive: true });
addEventListener('hashchange', moHash); moHash();
