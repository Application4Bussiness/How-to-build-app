"""retime.py voice.mp3 words.json script.txt out.json — chia đoạn, tìm điểm lặng, ghi mốc thời gian"""
import sys, json, subprocess, numpy as np
src, wf, sf, out = sys.argv[1:5]
SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16) / 32768
W = json.load(open(wf)); paras = [p.strip() for p in open(sf, encoding='utf8').read().split('\n\n') if p.strip()]
GAP = [0, .35, .5, .4, .35, 1.3, .6, .4, .45, .4, .8, 1.1]
rms = lambda c: 20 * np.log10(np.sqrt((x[int((c - .015) * SR):int((c + .015) * SR)] ** 2).mean()) + 1e-9)
P, k = [], 0
for t in paras:
    n = len(t.split()); ws = W[k:k + n]; k += n
    assert len(ws) == n, (t, len(ws))
    P.append({'text': t, 'w': [w[1] for w in ws], 'end': ws[-1][2], 'tok': [w[0] for w in ws]})
assert k == len(W), (k, len(W))
cuts = []
for i in range(1, len(P)):
    if i - 1 >= len(GAP) or not GAP[i - 1]: continue
    a, b = P[i - 1]['end'] - .12, P[i]['w'][0] + .05
    c = min(np.arange(a, b, .005), key=rms)
    cuts.append([round(float(c), 3), GAP[i - 1], round(float(rms(c)), 1)])
json.dump({'paras': P, 'cuts': [[c[0], c[1]] for c in cuts]}, open(out, 'w'), ensure_ascii=False, indent=0)
print(cuts)
