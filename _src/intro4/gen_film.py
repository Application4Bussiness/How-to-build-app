"""gen_film.py: dựng phần đầu assets/js/film.js (mốc lời đọc + cảnh) từ timing4.json cho intro 19/12/2026.
Chạy lại khi thu giọng mới: python3 gen_film.py (sau retime4.py)."""
import json, re, os
H = os.path.dirname(os.path.abspath(__file__))
TM = json.load(open(os.path.join(H, 'timing4.json')))
F = os.path.join(H, '..', '..', 'assets', 'js', 'film.js')
s = open(F, encoding='utf8').read()
# ẩn phụ đề khi chữ đã hiện trên cảnh
NS = [1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1]  # đoạn 8: chữ đã hiện trên cảnh (tiêu đề + 2 nhãn) ⇒ không phụ đề
SUBT = {7: 'AFB · Kho ứng dụng cho doanh nghiệp.', 11: 'AFB · Ứng dụng thật, cho công việc thật.'}
L = []
for i, p in enumerate(TM['paras']):
    L.append([SUBT.get(i, p['text'].replace('...', '…')), [round(w, 3) for w in p['w']], round(p['end'], 3), NS[i]])
head = '''  const OFF = 1.2;
  const CUTS = ''' + json.dumps(TM['cuts']) + ''';
  const at = t => { let s = t; for (const c of CUTS) if (c[0] < t) s += c[1]; return s + OFF; };

  // lời đọc: [câu, mốc bắt đầu từng từ, mốc kết thúc, ẩn phụ đề vì chữ đã hiện trên cảnh] · sinh bằng _src/intro4/gen_film.py
  const L = [
''' + ',\n'.join('    ' + json.dumps(l, ensure_ascii=False) for l in L) + '''
  ].map(l => ({ text: l[0], w: l[1].map(at), end: at(l[2]), ns: l[3] }));
  const W = (i, k) => L[i].w[k];
'''
a = s.index('  const OFF = ')
b = s.index('  const W = (i, k) => L[i].w[k];\n') + len('  const W = (i, k) => L[i].w[k];\n')
s = s[:a] + head + s[b:]
open(F, 'w', encoding='utf8').write(s)
print('ok', len(L), 'đoạn, dài', round(L[-1][2] + sum(c[1] for c in TM['cuts']) + 1.2, 2), 's')
