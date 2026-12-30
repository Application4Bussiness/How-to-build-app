/* HÌNH SẢN PHẨM VÀ LOGO HÃNG
   Tab Nhóm hàng, cột Hình: ghi lọ, túi, vỉ, nang, hộp thì dùng hình vẽ sẵn bên dưới; dán địa chỉ một tấm ảnh thì hiện đúng tấm ảnh đó.
   Tab Hãng, cột Logo: dán địa chỉ ảnh logo. Để trống thì hiện chữ cái đầu của tên hãng. */
const MAU_HINH = ['#D9480F', '#1C7ED6', '#7048E8', '#0B7285', '#2B8A3E', '#C2255C', '#E67700', '#364FC7', '#087F5B', '#A61E4D', '#5F3DC4', '#495057'];
const VE_HINH = {
  /* lọ bột pha tiêm: nắp màu, đai nhôm, thân thủy tinh, nhãn */
  lo: m => `<ellipse cx="48" cy="65" rx="22" ry="3" fill="#0F2536" opacity=".12"/><rect x="38" y="3" width="20" height="8" rx="2.5" fill="${m}"/><rect x="36.5" y="10" width="23" height="8" rx="1.5" fill="#C3CDD6"/><path d="M39 10v8M44 10v8M49 10v8M54 10v8" stroke="#97A6B3" stroke-width=".9"/><path d="M40 18h16v4c0 3 7 4 7 10v27a6 6 0 0 1-6 6H39a6 6 0 0 1-6-6V32c0-6 7-7 7-10z" fill="#EAF2F8" stroke="#A9BCCB" stroke-width="1.2"/><path d="M33.6 56c8-3 20-3 28.8 0v3a5.4 5.4 0 0 1-5.4 5.4H39a5.4 5.4 0 0 1-5.4-5.4z" fill="#fff"/><rect x="33.6" y="34" width="28.8" height="20" fill="#fff"/><rect x="33.6" y="34" width="28.8" height="5" fill="${m}"/><path d="M38 44h18M38 48.5h12" stroke="#8FA3B3" stroke-width="1.8" stroke-linecap="round"/><path d="M36.5 29v28" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>`,
  /* túi dịch truyền */
  tui: m => `<ellipse cx="48" cy="66" rx="20" ry="2.6" fill="#0F2536" opacity=".1"/><path d="M32 6h32a4 4 0 0 1 4 4v38c0 6-5 9-11 9H39c-6 0-11-3-11-9V10a4 4 0 0 1 4-4z" fill="#DDEBF5" stroke="#9FB6C8" stroke-width="1.2"/><path d="M29 24c7-3 11 2 19 0s12-2 19 0v24c0 5-4 8-10 8H39c-6 0-10-3-10-8z" fill="#B9D7EC"/><rect x="43" y="9" width="10" height="3.4" rx="1.7" fill="#fff" stroke="#9FB6C8"/><rect x="35" y="21" width="26" height="23" rx="2.5" fill="#fff"/><rect x="35" y="21" width="26" height="6" rx="2.5" fill="${m}"/><path d="M39 32.5h18M39 37h12" stroke="#8FA3B3" stroke-width="1.8" stroke-linecap="round"/><path d="M43 57v6M53 57v7" stroke="#8FA3B3" stroke-width="3.4" stroke-linecap="round"/><path d="M53 62v3" stroke="${m}" stroke-width="4.6" stroke-linecap="round"/>`,
  /* vỉ viên nén */
  vi: m => `<g transform="rotate(-11 48 36)"><rect x="13" y="16" width="70" height="42" rx="5" fill="#0F2536" opacity=".12"/><rect x="12" y="13" width="70" height="42" rx="5" fill="#CFD9E1" stroke="#A9BCCB"/><rect x="12" y="13" width="70" height="7" rx="3.5" fill="${m}"/>${[0, 1, 2, 3, 4].map(i => [0, 1].map(j => `<ellipse cx="${20.5 + i * 13.3}" cy="${29.5 + j * 15}" rx="5.3" ry="6" fill="#fff" stroke="#9FB1BF"/><path d="M${17.6 + i * 13.3} ${28 + j * 15}a4 4 0 0 1 3-3.2" stroke="#DCE5EC" fill="none"/>`).join('')).join('')}</g>`,
  /* viên nang */
  nang: m => `<ellipse cx="50" cy="61" rx="30" ry="3" fill="#0F2536" opacity=".1"/><g transform="rotate(-24 48 36)"><rect x="8" y="16" width="52" height="19" rx="9.5" fill="#F7F3E8" stroke="#C9BFA5"/><path d="M34 16h16.5a9.5 9.5 0 0 1 0 19H34z" fill="${m}"/><path d="M15 20.5h32" stroke="#fff" stroke-width="2.6" opacity=".55" stroke-linecap="round"/></g><g transform="rotate(12 58 46)"><rect x="34" y="39" width="50" height="18" rx="9" fill="#F7F3E8" stroke="#C9BFA5"/><path d="M59 39h16a9 9 0 0 1 0 18H59z" fill="${m}"/><path d="M41 43.3h31" stroke="#fff" stroke-width="2.6" opacity=".55" stroke-linecap="round"/></g>`,
  /* hộp thuốc */
  hop: m => `<ellipse cx="48" cy="64" rx="32" ry="3" fill="#0F2536" opacity=".12"/><path d="M14 22l12-9h56l-10 9z" fill="#E7EEF3"/><path d="M72 22l10-9v38l-10 11z" fill="#B7C6D2"/><rect x="14" y="22" width="58" height="40" fill="#fff" stroke="#C5D1DB"/><rect x="14" y="22" width="58" height="11" fill="${m}"/><path d="M21 42h30M21 48h20" stroke="#8FA3B3" stroke-width="2.2" stroke-linecap="round"/><rect x="56" y="40" width="10" height="15" rx="2" fill="${m}" opacity=".25"/>`
};
const LOAI_HINH = { lo: 'lo', tui: 'tui', chai: 'tui', vi: 'vi', nang: 'nang', hop: 'hop' };
function hinhSP(i, lop = '') {
  const x = DL.U.nh[i], h = x && x[2] || 'hộp', t = x ? x[1] : '';
  if (/^(https?:|data:|[\w./-]+\.(png|jpe?g|webp|svg)$)/i.test(h)) return `<img class="sp ${lop}" src="${H(h)}" alt="${H(t)}" loading="lazy">`;
  return `<svg class="sp ${lop}" viewBox="0 0 96 70" role="img" aria-label="${H(t)}">${VE_HINH[LOAI_HINH[gon(h)] || 'hop'](MAU_HINH[i % MAU_HINH.length])}</svg>`;
}
function logo(i, lop = '') { const x = DL.U.hg[i] || ['?']; return x[2] ? `<img class="lg ${lop}" src="${H(x[2])}" alt="" loading="lazy">` : `<i class="lg t ${lop}">${H((x[0].replace(/^(công ty|dược)\s+/i, '')[0] || '?').toUpperCase())}</i>`; }
