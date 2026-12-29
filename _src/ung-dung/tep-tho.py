# Từ tam/tho.json dựng tệp Excel thô (đúng dạng tải về từ cổng đấu thầu) vào tam/cu và tam/moi
import json, os, shutil
from openpyxl import Workbook
from openpyxl.styles import Font
O = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tam'); T = json.load(open(O + '/tho.json'))
for k in ('cu', 'moi'):
    shutil.rmtree(f'{O}/{k}', ignore_errors=True); os.makedirs(f'{O}/{k}')
    for t in T[k]:
        w = Workbook(); s = w.active; s.title = t['sheet']; s.append([t['dau']]); s.append(t['cot']); [s.append(r) for r in t['dong']]
        for c in s[2]: c.font = Font(bold=True)
        for i, c in enumerate(t['cot'], 1): s.column_dimensions[s.cell(2, i).column_letter].width = min(40, max(10, len(c) * .9))
        s.freeze_panes = 'A3'; w.save(f'{O}/{k}/{t["ten"]}')
print(sorted(os.listdir(O + '/cu')), sorted(os.listdir(O + '/moi')))
