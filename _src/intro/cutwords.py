"""cutwords.py — bỏ chữ "miễn phí" khỏi giọng đọc: voice2 ⇒ voice3 + words3.json + script3.txt (nối có làm mềm 12 ms)"""
import json, subprocess, numpy as np
SR = 44100
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'voice2.mp3', '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout, np.int16).astype(np.float32) / 32768
W = json.load(open('words2.json'))
cut = []  # [a, b) giây cần bỏ: từ đầu "miễn" tới đầu "cho"
for i, w in enumerate(W):
    if w[0] == 'miễn' and W[i + 1][0] == 'phí':
        cut.append((w[1] - .02, W[i + 2][1] - .02))
print('cắt', cut)
F = int(.012 * SR); parts = []; prev = 0
for a, b in cut:
    i, j = int(a * SR), int(b * SR)
    seg = x[prev:i].copy(); seg[-F:] *= np.linspace(1, 0, F); parts.append(seg)
    nxt = x[j:j + F].copy(); prev = j
    x[j:j + F] = nxt * np.linspace(0, 1, F)
parts.append(x[prev:]); y = np.concatenate(parts)
pcm = (np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', 'voice3.flac'], input=pcm, check=True)
def sh(t):
    s = 0
    for a, b in cut:
        if t >= b: s += b - a
    return round(t - s, 3)
W3 = [[w[0], sh(w[1]), sh(w[2])] for w in W if not any(a <= w[1] < b for a, b in cut)]
json.dump(W3, open('words3.json', 'w'), ensure_ascii=False)
open('script3.txt', 'w', encoding='utf8').write(open('script2.txt', encoding='utf8').read().replace(' miễn phí', ''))
print(len(W), '⇒', len(W3))
