"""splice.py: thay câu "Mỗi ứng dụng…" (đoạn 8) trong bản A bằng câu thu lại riêng
⇒ voice4.wav + words4.json cập nhật mốc."""
import json, subprocess, wave, numpy as np
SR = 44100
def rd(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
import sys
# python3 splice.py c.mp3 c_words.json  (bản A gốc: a.mp3 + words4_A.json)
a, c = rd('a.mp3'), rd(sys.argv[1])
W = json.load(open('words4_A.json'))
i0 = next(i for i, w in enumerate(W) if w[0] == 'Mỗi' and w[1] > 29)       # đầu câu cũ
i1 = next(i for i, w in enumerate(W) if w[0] == 'Kèm')                     # câu kế tiếp
def quiet(x, t0, t1):
    best, bt = 9, t0
    for t in np.arange(t0, t1, .005):
        s = x[int((t - .015) * SR):int((t + .015) * SR)]; r = np.sqrt((s ** 2).mean())
        if r < best: best, bt = r, t
    return bt
p1 = quiet(a, W[i0 - 1][2] - .05, W[i0][1] + .02)
p2 = quiet(a, W[i1 - 1][2] - .05, W[i1][1] + .02)
# câu mới: bỏ lặng đầu / cuối, giữ 60 ms
CW = json.load(open(sys.argv[2]))
env = np.abs(c) > .01; s0 = max(0, np.argmax(env) - int(.06 * SR)); s1 = min(len(c), len(c) - np.argmax(env[::-1]) + int(.06 * SR))
c = c[s0:s1]; sh = s0 / SR
# cân âm lượng theo phần bị thay
seg = a[int(p1 * SR):int(p2 * SR)]
rms = lambda x: np.sqrt((x[np.abs(x) > .02] ** 2).mean())
c *= rms(seg) / rms(c)
lead = W[i0][1] - p1            # giữ khoảng lặng trước câu như bản gốc
tail = p2 - W[i1 - 1][2]
fade = lambda x, n: (x.__setitem__(slice(0, n), x[:n] * np.linspace(0, 1, n)), x.__setitem__(slice(len(x) - n, None), x[-n:] * np.linspace(1, 0, n)), x)[2]
c = fade(c.copy(), int(.01 * SR))
gap_a = np.zeros(int(max(0, lead - .06) * SR), np.float32); gap_b = np.zeros(int(max(0, tail - .06) * SR), np.float32)
out = np.concatenate([a[:int(p1 * SR)], gap_a, c, gap_b, a[int(p2 * SR):]])
t_new0 = p1 + len(gap_a) / SR - sh                        # mốc 0 của câu mới trên dòng thời gian mới
new = [[w[0], round(w[1] + t_new0, 3), round(w[2] + t_new0, 3)] for w in CW]
d = (len(out) - len(a)) / SR
W2 = W[:i0] + new + [[w[0], round(w[1] + d, 3), round(w[2] + d, 3)] for w in W[i1:]]
json.dump(W2, open('words4.json', 'w'), ensure_ascii=False)
with wave.open('voice4.wav', 'wb') as f:
    f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(out, -1, 1) * 32767).astype(np.int16).tobytes())
print('p1', round(p1, 3), 'p2', round(p2, 3), 'độ dài', round(len(out) / SR, 2), 'lệch', round(d, 2))
