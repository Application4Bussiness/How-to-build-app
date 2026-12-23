/* Trang ẩn: đổi dữ liệu tệp thành địa chỉ blob để Chrome lưu xuống máy (phần chạy nền không tự tạo được blob). */
const U = {};
chrome.runtime.onMessage.addListener((m, s, reply) => {
  if (m.to !== 'luu') return;
  if (m.b64 !== undefined) {
    const s1 = atob(m.b64), u8 = new Uint8Array(s1.length);
    for (let i = 0; i < s1.length; i++) u8[i] = s1.charCodeAt(i);
    const u = URL.createObjectURL(new Blob([u8], { type: m.mime || 'application/octet-stream' }));
    U[u] = 1; reply({ u });
  } else if (m.bo && U[m.bo]) { URL.revokeObjectURL(m.bo); delete U[m.bo]; reply({}); }
});
