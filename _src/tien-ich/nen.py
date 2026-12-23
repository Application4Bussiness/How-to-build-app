import glob, os
from PIL import Image
D = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'ext/anh')
for f in glob.glob(D + '/*.png'):
    i = Image.open(f).convert('RGB'); i.resize((1500, round(1500 * i.height / i.width)), Image.LANCZOS).save(f[:-3] + 'webp', quality=80, method=6); os.remove(f)
# 2 màn hình muasamcong thật đã có trong hướng dẫn tender/
for a, b in (('e02', 's1'), ('e03', 's2')):
    Image.open(D + '/../../../../tender/media/%s.webp' % a).convert('RGB').save(D + '/%s.webp' % b, quality=80, method=6)
print({os.path.basename(f): os.path.getsize(f) // 1024 for f in sorted(glob.glob(D + '/*'))})
