"""Dựng ext/csyt.js (danh mục cơ sở y tế công lập) từ tệp csyt.js của bản đồ.  python3 -I csyt.py <csyt.js>
Nguồn: OpenStreetMap (ODbL) + tên bên mời thầu công khai trên muasamcong. Chỉ giữ tên, loại, tỉnh."""
import json, re, sys, os, unicodedata
VUNG = [["Trung du và miền núi phía Bắc", ["Cao Bằng","Điện Biên","Lai Châu","Lạng Sơn","Lào Cai","Phú Thọ","Sơn La","Thái Nguyên","Tuyên Quang"]],
 ["Đồng bằng sông Hồng", ["Hà Nội","Bắc Ninh","Hải Phòng","Hưng Yên","Ninh Bình","Quảng Ninh"]], ["Bắc Trung Bộ", ["Hà Tĩnh","Huế","Nghệ An","Quảng Trị","Thanh Hóa"]],
 ["Nam Trung Bộ và Tây Nguyên", ["Đà Nẵng","Đắk Lắk","Gia Lai","Khánh Hòa","Lâm Đồng","Quảng Ngãi"]], ["Đông Nam Bộ", ["Hồ Chí Minh","Đồng Nai","Tây Ninh"]],
 ["Đồng bằng sông Cửu Long", ["An Giang","Cà Mau","Cần Thơ","Đồng Tháp","Vĩnh Long"]]]
t = open(sys.argv[1], encoding="utf-8").read(); d = json.loads(t[t.index("{"):t.rindex("}") + 1]); C = d["cols"]
nk = lambda s: re.sub(r"[^a-z0-9]+", " ", "".join(c for c in unicodedata.normalize("NFD", s.lower().replace("đ", "d")) if unicodedata.category(c) != "Mn")).strip()
seen, rows = set(), []
for r in d["rows"]:
    r = dict(zip(C, r))
    if r["own"] != "cl" or r["t"] not in ("bv", "ttyt", "pkkv"): continue
    n = re.sub(r"\s+", " ", unicodedata.normalize("NFC", r["n"])).strip(); n = re.sub(r"^Bệnh Viện", "Bệnh viện", n); n = re.sub(r"^Trung Tâm Y [Tt]ế", "Trung tâm Y tế", n)
    k = (nk(n), r["p"])
    if k in seen: continue
    seen.add(k); rows.append([n, {"bv": 0, "ttyt": 1, "pkkv": 2}[r["t"]], r["p"], r["o"] if r["o"] != r["p"] else ""])
ps = [p for v in VUNG for p in v[1]]; assert len(ps) == 34 and {r[2] for r in rows} <= set(ps)
rows.sort(key=lambda r: (ps.index(r[2]), r[1], nk(r[0])))
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ext/csyt.js"), "w", encoding="utf-8").write("/* Cơ sở y tế công lập. Nguồn: © OpenStreetMap contributors (ODbL) và tên bên mời thầu công khai. Dựng bằng _src/tien-ich/csyt.py */\nconst VUNG=" + json.dumps(VUNG, ensure_ascii=False, separators=(",", ":")) + ";\nconst CSYT=" + json.dumps(rows, ensure_ascii=False, separators=(",", ":")) + ";\n")
print(len(rows))
