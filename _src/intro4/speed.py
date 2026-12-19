"""speed.py [hệ số]: đọc nhanh hơn (người dùng 19/12/2026: "đọc nhanh hơn một chút, đang hơi dề dà").
voice4.wav + words4.json ⇒ voice4f.wav + words4f.json (giữ cao độ, ffmpeg atempo)."""
import sys, json, subprocess
k = float(sys.argv[1]) if len(sys.argv) > 1 else 1.1
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', 'voice4.wav', '-af', 'atempo=%g' % k, 'voice4f.wav'], check=True)
W = json.load(open('words4.json'))
json.dump([[w[0], round(w[1] / k, 3), round(w[2] / k, 3)] for w in W], open('words4f.json', 'w'), ensure_ascii=False)
print('x', k)
