"""score6 (intro mới 19/12/2026): như score5, mốc nhạc theo kịch bản 12 đoạn. Nhạc nền + trộn giọng cho intro. python3 score.py voice.mp3 out.mp3 offset"""
import sys, subprocess, wave, numpy as np
SR = 44100
GAIN = float(__import__("os").environ.get("GAIN", ".5"))
src, out, OFF = sys.argv[1], sys.argv[2], float(sys.argv[3])
import json
TM = json.load(open(sys.argv[4]))
CUTS = TM["cuts"]
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
voice = np.frombuffer(raw, np.int16).astype(np.float32) / 32768
parts, prev = [], 0
for c, g in CUTS:
    i = int(c * SR); parts += [voice[prev:i], np.zeros(int(g * SR), np.float32)]; prev = i
parts.append(voice[prev:]); voice = np.concatenate(parts)
def deess(v, fc=4800, thr=.035, ratio=.35):
    # tách dải cao (> fc), nén dải cao khi âm gió "x / s / ch" vượt ngưỡng ⇒ bớt chói
    X = np.fft.rfft(v); fr = np.fft.rfftfreq(len(v), 1 / SR)
    hi = np.fft.irfft(X * (fr >= fc), len(v)).astype(np.float32); lo = v - hi
    k = int(.008 * SR); env = np.sqrt(np.convolve(hi ** 2, np.ones(k) / k, 'same'))
    g = np.where(env > thr, (thr + (env - thr) * ratio) / np.maximum(env, 1e-9), 1).astype(np.float32)
    g = np.convolve(g, np.ones(k) / k, 'same')
    return lo + hi * g
voice = deess(voice)
DUR = OFF + len(voice) / SR + 3.2
N = int(DUR * SR); t = np.arange(N) / SR
L = np.zeros(N, np.float32); R = np.zeros(N, np.float32)
rng = np.random.default_rng(7)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
def m(s):  # 'A2' -> midi
    return 12 * (int(s[-1]) + 1) + NOTE[s[0]] + (1 if '#' in s else 0)

def env(n, a, r):
    e = np.ones(n, np.float32); ai = min(n, int(a * SR)); ri = min(n, int(r * SR))
    if ai: e[:ai] = np.linspace(0, 1, ai) ** 2
    if ri: e[-ri:] *= np.linspace(1, 0, ri) ** 1.5
    return e

def add(buf, start, sig, pan=0.0, gain=1.0):
    i = int(start * SR); j = min(N, i + len(sig)); sig = sig[:j - i] * gain
    L[i:j] += sig * (1 - pan) * .5 * 2 ** .5; R[i:j] += sig * (1 + pan) * .5 * 2 ** .5

def pad(start, dur, notes, bright=.5, gain=.06):
    n = int(dur * SR); tt = np.arange(n) / SR; e = env(n, min(1.6, dur * .45), min(1.8, dur * .5))
    for k, nn in enumerate(notes):
        f = hz(m(nn))
        for side, det in ((-.55, -.0035), (.55, .0035)):
            s = np.zeros(n, np.float32)
            for h in range(1, 6):
                s += np.sin(2 * np.pi * f * h * (1 + det) * tt + rng.random() * 6) * (bright ** (h - 1)) / h
            trem = 1 + .06 * np.sin(2 * np.pi * (.18 + k * .03) * tt)
            add(L, start, s * e * trem, side, gain / len(notes))

def boom(at, gain=.55):
    n = int(2.6 * SR); tt = np.arange(n) / SR
    f = 30 + 34 * np.exp(-tt * 7); ph = 2 * np.pi * np.cumsum(f) / SR
    s = np.sin(ph) * np.exp(-tt * 2.2); s[:200] *= np.linspace(0, 1, 200)
    add(L, at, s.astype(np.float32), 0, gain)
    nz = rng.standard_normal(int(.5 * SR)).astype(np.float32) * np.exp(-np.arange(int(.5 * SR)) / SR * 9)
    add(L, at, lp(nz, 900), 0, .12)

def lp(x, fc):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fr / fc) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)

def hp(x, fc):
    X = np.fft.rfft(x); fr = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (fc / np.maximum(fr, 1)) ** 4); return np.fft.irfft(X, len(x)).astype(np.float32)

def riser(end, dur=1.6, gain=.16):
    n = int(dur * SR); nz = rng.standard_normal(n).astype(np.float32)
    seg = 8; out = np.zeros(n, np.float32)
    for s in range(seg):  # quét dần lên cao
        a, b = s * n // seg, (s + 1) * n // seg
        out[a:b] = lp(nz[a:b], 600 + 5200 * (s / seg) ** 2)
    out *= np.linspace(0, 1, n) ** 2.4
    add(L, end - dur, out, -.3, gain); add(L, end - dur, out[::-1][::-1], .3, gain * .6)

def kick(at, gain=.22):
    n = int(.35 * SR); tt = np.arange(n) / SR
    f = 48 + 90 * np.exp(-tt * 40); s = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 11)
    add(L, at, s.astype(np.float32), 0, gain)

def tick(at, gain=.035, pan=0):
    n = int(.06 * SR); s = hp(rng.standard_normal(n).astype(np.float32), 7000) * np.exp(-np.arange(n) / SR * 70)
    add(L, at, s, pan, gain)

def bell(at, note, gain=.05, pan=0):
    n = int(2.2 * SR); tt = np.arange(n) / SR; f = hz(m(note))
    s = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(2 * np.pi * f * 2.76 * tt) * np.exp(-tt * 3)) * np.exp(-tt * 1.6)
    s[:80] *= np.linspace(0, 1, 80); add(L, at, s.astype(np.float32), pan, gain)

o = OFF
import os
SFX = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'intro')
def load(n):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(SFX, n + '.mp3'), '-ac', '2', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True).stdout
    a = np.frombuffer(r, np.int16).astype(np.float32).reshape(-1, 2) / 32768
    return a / max(1e-6, np.sqrt((a ** 2).mean()))
def addf(a, at, gain, fin=.05, fout=.05, dur=None):
    if dur: a = a[:int(dur * SR)]
    a = a.copy(); n = len(a); fi = max(1, int(fin * SR)); fo = max(1, int(fout * SR))
    a[:fi] *= np.linspace(0, 1, fi)[:, None]; a[-fo:] *= np.linspace(1, 0, fo)[:, None]
    i = int(at * SR); j = min(N, i + n)
    if i < 0: a = a[-i:]; j = min(N, len(a)); i = 0
    L[i:j] += a[:j - i, 0] * gain; R[i:j] += a[:j - i, 1] * gain
def at(t):
    s = t
    for c, g in CUTS:
        if c < t: s += g
    return s + OFF
PW = [[at(w) for w in p["w"]] for p in TM["paras"]]
PS = [p[0] for p in PW]
w = lambda i, k: PW[i][k]
dark, hope, bm, rs = load('dark'), load('hope'), load('boom'), load('riser')
addf(dark, 0, .11, 1.2, 1.4, PS[7] + .9)   # nền trầm tới lúc AFB xuất hiện (đoạn 7)
hl = len(hope) / SR; t = PS[7] - .15
while t < DUR:
    addf(hope, t, .12, .9 if t < PS[7] + 1 else 2.0, 2.0, min(hl, DUR - t + 2)); t += hl - 2.0
# bỏ riser (tiếng ồn quét lên) và boom.mp3 (có nhiễu): đây là các tiếng "xoẹt" người dùng nghe thấy
for i, k in enumerate([0, 2, 4, 6, 8, 10]): bell(w(4, k), ['C5', 'D5', 'E5', 'G5', 'A5', 'C6'][i], .028, (-1) ** i * .45)   # sáu bài toán
for kk in [0, 6]: bell(w(10, kk), 'E5', .025)   # thông tin được xử lý đúng · quyết định
for i, nn in enumerate(['C5', 'E5', 'G5', 'C6']): bell(PS[11] + .1 + i * .16, nn, .03, (-1) ** i * .5)

# trộn giọng, hạ nhạc khi có lời
v = np.zeros(N, np.float32); i0 = int(OFF * SR); v[i0:i0 + len(voice)] = voice
e = np.convolve(np.abs(v), np.ones(int(.12 * SR)) / int(.12 * SR), 'same')
duck = 1 - .38 * np.clip(e / .05, 0, 1)
fade = np.ones(N, np.float32); fi = int(1.6 * SR); fade[-fi:] = np.linspace(1, 0, fi) ** 1.3
mus = np.stack([L, R]) * duck * fade
mus *= GAIN / max(1e-6, np.percentile(np.abs(mus), 99.5))
mix = mus + np.stack([v, v]) * (0 if __import__("os").environ.get("MONLY") else 1.0)
mix /= max(1.0, np.abs(mix).max() / .97)
pcm = (np.clip(mix.T, -1, 1) * 32767).astype(np.int16).tobytes()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '128k', out], input=pcm, check=True)
print('ok', round(DUR, 2))
