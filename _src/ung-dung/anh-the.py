# Ảnh thẻ trang chủ: assets/img/apps/ket-qua-thau.webp (ghép ảnh ứng dụng thật trên máy tính và điện thoại)
from PIL import Image, ImageDraw, ImageFilter
import os
G = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); A = G + '/ung-dung-thau/anh/'; W, H = 1800, 1128
nen = Image.new('RGB', (W, H)); d = ImageDraw.Draw(nen)
for y in range(H): d.line([(0, y), (W, y)], fill=tuple(int(a + (b - a) * y / H) for a, b in zip((242, 186, 118), (188, 122, 52))))
def dan(im, x, y, w, r, vien=0):
    im = im.resize((w, int(im.height * w / im.width)), Image.LANCZOS); m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, im.width - 1, im.height - 1], r, fill=255)
    if vien:
        k = Image.new('RGB', (im.width + 2 * vien, im.height + 2 * vien), (20, 28, 34)); km = Image.new('L', k.size, 0); ImageDraw.Draw(km).rounded_rectangle([0, 0, k.width - 1, k.height - 1], r + vien, fill=255); k.paste(im, (vien, vien), m); im, m = k, km
    bg = Image.new('L', (W, H), 0); bg.paste(m.point(lambda v: int(v * .45)), (x, y + 26)); nen.paste((60, 34, 10), (0, 0), bg.filter(ImageFilter.GaussianBlur(34))); nen.paste(im, (x, y), m)
dan(Image.open(A + 'tq.webp').convert('RGB'), 110, 110, 1440, 26); dan(Image.open(A + 'p_tq.webp').convert('RGB'), 1318, 250, 350, 44, 12)
nen.resize((900, 564), Image.LANCZOS).save(G + '/assets/img/apps/ket-qua-thau.webp', quality=86, method=6)
