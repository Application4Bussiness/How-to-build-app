// Xuất toàn bộ lời hướng dẫn ra bản chữ để sửa câu:  node _src/tien-ich/loi.cjs > loi-huong-dan.md
const fs = require('fs'), path = require('path'); const { BIA, P, PROMPT, dienPrompt } = new Function(fs.readFileSync(path.join(__dirname, 'ext/hd-loi.js'), 'utf8') + ';return {BIA,P,PROMPT,dienPrompt}')();
const L = [`# ${BIA.ten}`, BIA.mota, '']; P.forEach((p, i) => { L.push(`## Phần ${i + 1}. ${p.ten}`, p.mota, '');
  (p.the || p.sau || []).forEach(x => { const y = x.slice(1); L.push(`- ${y[0]}\n  ${Array.isArray(y[1]) ? y[1].map(t => t[0] === '*' ? t.slice(1) + ' (cần VNeGP Agent)' : t).join('; ') : y[1]}${p.loai === 'tuy' ? '\n  Khuyến nghị. ' + y[2] : ''}`); }); if (p.the || p.sau) L.push('');
  (p.b || []).forEach((b, k) => { L.push(`### Bước ${i + 1}.${k + 1}. ${b.ten}`); b.tt.forEach((t, j) => L.push(`${j + 1}. ${t[0]}`)); if (b.ly) L.push(`Lưu ý. ${b.ly}`); L.push(''); }); });
L.push('### Prompt cho Claude Code (Phần Tùy chỉnh)', '', '```text', dienPrompt({}), '```', ''); process.stdout.write(L.join('\n'));
