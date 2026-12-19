"""retime4.py voice.mp3 words.json script.txt out.json
Chèn khoảng nghỉ cho đỡ dồn dập (người dùng 19/12/2026):
 - giữa các đoạn: GAP[i] giây sau đoạn i
 - trong đoạn, sau dấu . ? : IN[i] giây (đoạn liệt kê "Bán cho ai. Bán sản phẩm nào…", "Thu thập. Lưu trữ…")
 - sau dấu phẩy: COMMA giây
Điểm chèn = chỗ lặng nhất giữa hai chữ. Ghi {paras, cuts} cho score6.py và film.js."""
import sys, json, subprocess, numpy as np
src, wf, sf, out = sys.argv[1:5]
SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
W = json.load(open(wf)); paras = [p.strip() for p in open(sf, encoding='utf8').read().split('\n\n') if p.strip()]
#      0    1    2    3    4    5    6    7    8    9    10
# 19/12/2026 (2): người dùng thấy dề dà ⇒ giảm khoảng nghỉ, giọng đã nhanh 1,1 lần (speed.py)
GAP = [.4, .4, .35, .35, .5, .3, .5, .35, .3, .4, .55]
IN = {1: .15, 4: .16, 8: .2, 10: .2, 11: .25}
COMMA = .06
rms = lambda c: 20 * np.log10(np.sqrt((x[int((c - .015) * SR):int((c + .015) * SR)] ** 2).mean()) + 1e-9)
P, k = [], 0
for t in paras:
    n = len(t.split()); ws = W[k:k + n]; k += n
    assert len(ws) == n and [w[0] for w in ws] == t.split(), (t, [w[0] for w in ws])
    P.append({'text': t, 'w': [w[1] for w in ws], 'end': ws[-1][2], 'tok': [w[0] for w in ws], 'e': [w[2] for w in ws]})
assert k == len(W), (k, len(W))
cuts = []
def cut(a_end, b_start, g):
    a, b = a_end - .12, b_start + .05
    c = min(np.arange(a, b, .005), key=rms)
    cuts.append([round(float(c), 3), g])
for i, p in enumerate(P):
    for j in range(len(p['tok']) - 1):
        tk = p['tok'][j]
        if tk.endswith('...'): continue
        if tk[-1] in '.?' and i in IN: cut(p['e'][j], p['w'][j + 1], IN[i])
        elif tk[-1] == ',': cut(p['e'][j], p['w'][j + 1], COMMA)
    if i + 1 < len(P): cut(p['end'], P[i + 1]['w'][0], GAP[i])
for p in P: del p['e']
json.dump({'paras': P, 'cuts': cuts}, open(out, 'w'), ensure_ascii=False, indent=0)
print(len(cuts), 'cuts, thêm', round(sum(c[1] for c in cuts), 2), 's')
