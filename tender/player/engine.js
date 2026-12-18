
/* Bộ dựng màn hình mô phỏng — mọi khung 960×540 */
const KIT = (function () {
  const st = (x, y, w, h) => 'left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%';
  const W = (url, body, cls) => '<div class="mw ' + (cls || '') + '"><div class="mbar"><i></i><i></i><i></i><span class="murl">' + url + '</span></div><div class="mbody">' + body + '</div></div>';
  const IMG = (src, inner, shift) => '<div class="imgw"' + (shift ? ' style="transform:translateY(-' + shift + '%)"' : '') + '><img alt="" src="' + src + '">' + (inner || '') + '</div>';
  const HOT = (k, x, y, w, h, cls) => '<span class="hot ' + (cls || '') + '" data-k="' + k + '" style="' + st(x, y, w, h) + '"></span>';
  const BOX = (k, x, y, w, h, ph) => '<span class="hot tbox" style="' + st(x, y, w, h) + '"><span class="inp" data-k="' + k + '">' + (ph ? '<span class="ph">' + ph + '</span>' : '') + '</span></span>';
  const TAG = (k, x, y, t, cls) => '<span class="tag2 ' + (cls || '') + '" data-k="' + k + '" style="left:' + x + '%;top:' + y + '%">' + t + '</span>';
  const F = (k, label, ph, val) => '<div class="fld"><label>' + label + '</label><div class="inp" data-k="' + k + '">' + (val || (ph ? '<span class="ph">' + ph + '</span>' : '')) + '</div></div>';
  const B = (k, label, c) => '<span class="btn ' + (c || 'w') + '" data-k="' + k + '">' + label + '</span>';
  const TG = (k, label, on) => '<div class="tgrow"><span>' + label + '</span><span class="tg' + (on ? ' on' : '') + '" data-k="' + k + '" data-tg></span></div>';
  const SIDE = (items, act) => '<div class="side">' + items.map((x, i) => '<div class="si' + (x === act ? ' on' : '') + '" data-k="si' + i + '">' + x + '</div>').join('') + '</div>';
  const GH = (body, user) => '<div class="ghh"><svg class="gl"><use href="#l-github"/></svg><span class="ghs">Type / to search</span><span class="ghp" data-k="plus">＋ ▾</span><span class="gha">' + (user || 'T') + '</span></div><div class="ghb">' + body + '</div>';
  const REPO = (repo, tab, body) => GH('<div class="rph"><svg class="ri"><use href="#i-book"/></svg><b>congty-thau / ' + repo + '</b><span class="pill">' + (repo === 'thau-app' ? 'Public' : 'Private') + '</span></div><div class="rtabs">' +
    ['Code', 'Pull requests', 'Actions', 'Settings'].map(t => '<span class="rt' + (t === tab ? ' on' : '') + '" data-k="rt-' + t.replace(' ', '') + '">' + t + '</span>').join('') + '</div><div class="rbody">' + body + '</div>');
  const GG = (app, logo, body, extra) => '<div class="ggh">' + (logo ? '<svg class="gl"><use href="#l-' + logo + '"/></svg>' : '<span class="glg">G</span>') + '<b>' + app + '</b>' + (extra || '') + '<span class="gav">H</span></div><div class="ggb">' + body + '</div>';
  const TERM = (k, lines) => '<div class="term"><div class="tbar">PowerShell</div>' + lines.map((l, i) => '<div class="tl' + (l[1] ? ' hid' : '') + '" data-k="' + k + i + '">' + l[0] + '</div>').join('') + '</div>';
  const DLG = (k, title, body, hid) => '<div class="dlgw' + (hid ? ' hid' : '') + '" data-k="' + k + '"><div class="dlg"><div class="dlt">' + title + '</div>' + body + '</div></div>';
  const MENU = (k, items, x, y) => '<div class="menu hid" data-k="' + k + '" style="left:' + x + 'px;top:' + y + 'px">' + items.map((t, i) => '<div class="mi" data-k="mi' + i + '">' + t + '</div>').join('') + '</div>';
  /* Claude Code: mục prompt + câu trả lời */
  const CL = (repo, prompt, replies, opt) => {
    opt = opt || {};
    const ans = (replies || []).map((r, i) => { const t = r[0], ok = t[0] === '✓'; return '<div class="cr hid" data-k="r' + i + '"><span class="cdot' + (ok ? ' ok' : '') + '">' + (ok ? '✓' : '●') + '</span>' + t.slice(1) + '</div>'; }).join('');
    return W('claude.ai/code', '<div class="ccw"><div class="ccs"><div class="ccl"><svg><use href="#l-claude"/></svg>Claude Code</div><div class="ccn">＋ Phiên mới</div><div class="ccx on">' + (opt.title || 'Theo dõi gói thầu') + '</div><div class="ccx">Cài đặt máy chủ</div></div>' +
      '<div class="ccm">' + (opt.sent ? '<div class="cu">' + prompt + '</div>' : '') + '<div class="cans">' + ans + (opt.pr ? '<div class="cpr hid" data-k="pr"><svg><use href="#l-github"/></svg><div><b>' + opt.pr + '</b><small>congty-thau/' + repo + '</small></div><span class="btn g sm" data-k="viewpr">Xem đề xuất</span></div>' : '') + '</div>' +
      (opt.sent ? '' : '<div class="ccomp"><div class="inp big" data-k="p"><span class="ph">Mô tả việc cần làm…</span></div><div class="cbar"><span class="pl">＋</span><span class="rp"><svg><use href="#l-github"/></svg>' + repo + '</span><span class="go" data-k="send"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></span></div></div>') + '</div></div>');
  };
  /* bảng tính */
  const SHEET = (title, tabs, act, head, rows, newFrom) => W('docs.google.com/spreadsheets/d/1AbC…xyz/edit',
    '<div class="shh"><svg class="gl"><use href="#l-googlesheets"/></svg><b>' + title + '</b></div><div class="shm">Tệp&nbsp; Chỉnh sửa&nbsp; Xem&nbsp; Chèn&nbsp; Định dạng&nbsp; Dữ liệu&nbsp; Công cụ&nbsp; Tiện ích mở rộng</div>' +
    '<table class="sht"><tr><th></th>' + head.map((h, i) => '<th>' + String.fromCharCode(65 + i) + '</th>').join('') + '</tr><tr><td>1</td>' + head.map(h => '<td class="hd">' + h + '</td>').join('') + '</tr>' +
    rows.map((r, i) => '<tr class="' + (newFrom !== undefined && i >= newFrom ? 'hid nr' : '') + '" data-k="row' + i + '"><td>' + (i + 2) + '</td>' + r.map(c => '<td>' + c + '</td>').join('') + '</tr>').join('') + '</table>' +
    '<div class="sttabs">' + tabs.map(t => '<span class="' + (t === act ? 'on' : '') + '">' + t + '</span>').join('') + '</div>');
  /* thư mục Drive */
  const DRIVE = (path, items, newFrom) => W('drive.google.com/drive/folders/…', GG('Drive', 'googledrive',
    '<div class="two"><div class="dside"><span class="btn w" data-k="gnew">＋ Mới</span><div class="si on">Drive của tôi</div><div class="si">Được chia sẻ với tôi</div></div><div class="dmain"><div class="dpath">' + path + '</div><div class="dlist">' + items.map((it, i) => '<div class="di' + (newFrom !== undefined && i >= newFrom ? ' hid' : '') + '" data-k="f' + i + '"><span class="fi ' + it[0] + '"></span><b>' + it[1] + '</b><small>' + (it[2] || '') + '</small></div>').join('') + '</div></div></div>',
    '<span class="gsearch">Tìm trong Drive</span>'));
  return { st, W, IMG, HOT, BOX, TAG, F, B, TG, SIDE, GH, REPO, GG, TERM, DLG, MENU, CL, SHEET, DRIVE };
})();

/* 9 hạng mục cài đặt — từng bước A–Z */
const SETUP = (function () {
  const { W, F, B, TG, SIDE, GH, REPO, GG, TERM, DLG, MENU, CL, SHEET, DRIVE } = KIT;
  const sec = (h, p) => '<div class="pg"><div class="h1">' + h + '</div>' + (p ? '<p class="pp">' + p + '</p>' : '');
  const end = '</div>';
  const S = [];

  /* 1 — Tài khoản Google */
  S.push({ t: 'Tài khoản Google', ic: 'l-gmail', steps: [
    { s: W('accounts.google.com/signup', GG('Google', '', '<div class="card1">' + sec('Tạo Tài khoản Google', 'Nhập tên của bạn') + F('ho', 'Họ', 'Họ') + F('ten', 'Tên', 'Tên') + '<div class="right">' + B('n1', 'Tiếp theo', 'b') + '</div>' + end + '</div>')),
      a: [['t', 'ho', 'Hệ thống'], ['t', 'ten', 'Thầu'], ['c', 'n1']],
      c: 'Mở <b>accounts.google.com/signup</b> và tạo một tài khoản Google <b>mới, chỉ dùng cho hệ thống</b>. Ví dụ đặt tên “Hệ thống Thầu”. Công ty dùng Google Workspace thì nhờ quản trị viên tạo, ví dụ thau@congty.vn.' },
    { s: W('accounts.google.com/signup', GG('Google', '', '<div class="card1">' + sec('Chọn địa chỉ Gmail', 'Đây là địa chỉ đăng nhập của hệ thống') + F('mail', 'Địa chỉ Gmail', 'tên@gmail.com') + F('pw', 'Mật khẩu', '') + '<div class="right">' + B('n2', 'Tiếp theo', 'b') + '</div>' + end + '</div>')),
      a: [['t', 'mail', 'thau.congty@gmail.com'], ['t', 'pw', '••••••••••••'], ['c', 'n2']],
      c: 'Chọn địa chỉ, ví dụ <b>thau.congty@gmail.com</b>. Tài khoản này sẽ đứng tên mọi bảng tính, thư mục và chương trình, nên nhân viên nghỉ việc cũng không ảnh hưởng tới hệ thống.' },
    { s: W('myaccount.google.com/security', GG('Tài khoản Google', '', '<div class="two">' + SIDE(['Trang chủ', 'Thông tin cá nhân', 'Bảo mật', 'Quyền riêng tư'], 'Bảo mật') + sec('Bảo mật', 'Cách bạn đăng nhập vào Google') + '<div class="row1" data-k="v2"><b>Xác minh 2 bước</b><span class="mut">Đang tắt</span></div>' + TG('tg2', 'Bật Xác minh 2 bước', false) + end + '</div>')),
      a: [['c', 'v2'], ['c', 'tg2']],
      c: 'Vào <b>myaccount.google.com</b> ▸ <b>Bảo mật</b> ▸ <b>Xác minh 2 bước</b> và bật lên (Google sẽ gửi mã qua điện thoại). Bước này bắt buộc để tạo được mật khẩu ứng dụng ở bước sau.' },
    { s: W('myaccount.google.com/apppasswords', GG('Tài khoản Google', '', '<div class="card1">' + sec('Mật khẩu ứng dụng', 'Dùng cho ứng dụng cần gửi email bằng tài khoản này') + F('app', 'Tên ứng dụng', 'Ví dụ: Email báo cáo') + '<div class="right">' + B('cr', 'Tạo', 'b') + '</div>' + end + '</div>')),
      a: [['t', 'app', 'Email bao cao thau'], ['c', 'cr']],
      c: 'Mở <b>myaccount.google.com/apppasswords</b>, nhập tên gợi nhớ, ví dụ “Email bao cao thau”, rồi bấm <b>Tạo</b>.' },
    { s: W('myaccount.google.com/apppasswords', GG('Tài khoản Google', '', DLG('d', 'Mật khẩu ứng dụng đã được tạo', '<div class="code16" data-k="code">abcd efgh ijkl mnop</div><p class="pp">Dùng mật khẩu này thay cho mật khẩu tài khoản. Bạn sẽ không xem lại được.</p><div class="right">' + B('ok', 'Xong', 'b') + '</div>'))),
      a: [['h', 'code'], ['w', 800], ['c', 'ok']],
      c: 'Google hiện <b>mật khẩu 16 ký tự</b>. Chép và cất vào nơi an toàn. Lát nữa bạn dán nó vào khoá bí mật <b>NOTIFY_SMTP_PASS</b> (hạng mục 7) để hệ thống tự gửi email. Không gửi mật khẩu này qua chat.' }
  ] });

  /* 2 — GitHub */
  S.push({ t: 'GitHub', ic: 'l-github', steps: [
    { s: W('github.com/signup', '<div class="ghdark"><div class="card1 dk">' + sec('Welcome to GitHub!', 'Let’s begin the adventure') + F('em', 'Enter your email', '') + F('pw', 'Create a password', '') + F('un', 'Enter a username', '') + '<div class="right">' + B('ct', 'Continue', 'g') + '</div>' + end + '</div></div>'),
      a: [['t', 'em', 'it@congty.vn'], ['t', 'pw', '••••••••••••'], ['t', 'un', 'congty-admin'], ['c', 'ct']],
      c: 'Mở <b>github.com/signup</b> và tạo tài khoản GitHub bằng email công ty. Giao diện GitHub bằng tiếng Anh; cẩm nang ghi đúng tên nút để bạn tìm.' },
    { s: W('github.com', GH('<div class="pg"><div class="h1">Home</div><p class="pp">Chào mừng tới GitHub.</p></div>' + MENU('m', ['New repository', 'Import repository', 'New codespace', 'New organization'], 690, 40))),
      a: [['c', 'plus'], ['s', 'm'], ['c', 'mi3']],
      c: 'Bấm dấu <b>＋</b> ở góc trên ▸ <b>New organization</b>. “Tổ chức” (organization) là một tài khoản đứng tên công ty; các kho mã của hệ thống nằm trong tổ chức này, nhiều người cùng quản lý được.' },
    { s: W('github.com/account/organizations/new', GH('<div class="pg">' + '<div class="h1">Set up your organization</div>' + F('on', 'Organization name', '') + F('oe', 'Contact email', '') + '<div class="row1"><b>This organization belongs to:</b> <span class="mut">My personal account</span></div><div class="right">' + B('nx', 'Next', 'g') + '</div></div>')),
      a: [['t', 'on', 'congty-thau'], ['t', 'oe', 'it@congty.vn'], ['c', 'nx']],
      c: 'Chọn gói <b>Free</b>, đặt tên tổ chức, ví dụ <b>congty-thau</b>, nhập email liên hệ, bấm <b>Next</b>.' },
    { s: W('github.com/new', GH('<div class="pg"><div class="h1">Create a new repository</div>' + F('own', 'Owner', '', 'congty-thau') + F('rn', 'Repository name', '') + '<div class="radio"><span class="rb" data-k="pub">○ Public</span><span class="rb" data-k="pri">○ Private</span></div><div class="right">' + B('cr', 'Create repository', 'g') + '</div></div>')),
      a: [['t', 'rn', 'thau-backend'], ['c', 'pri'], ['c', 'cr']],
      c: 'Bấm ＋ ▸ <b>New repository</b> để tạo <b>kho mã</b> (repository, nơi chứa các tệp chương trình). Kho thứ nhất tên <b>thau-backend</b>, chọn <b>Private</b> (riêng tư): chứa máy chủ và các bot.' },
    { s: W('github.com/new', GH('<div class="pg"><div class="h1">Create a new repository</div>' + F('own', 'Owner', '', 'congty-thau') + F('rn', 'Repository name', '') + '<div class="radio"><span class="rb" data-k="pub">○ Public</span><span class="rb" data-k="pri">○ Private</span></div><div class="right">' + B('cr', 'Create repository', 'g') + '</div></div>')),
      a: [['t', 'rn', 'thau-app'], ['c', 'pub'], ['c', 'cr']],
      c: 'Tạo kho thứ hai tên <b>thau-app</b>, chọn <b>Public</b> (công khai): chứa ứng dụng Tender Result. Kho công khai thì ai cũng đọc được mã, vì vậy kho này <b>không bao giờ chứa dữ liệu hay mật khẩu</b>.' },
    { s: W('github.com/congty-thau/thau-app/settings/pages', REPO('thau-app', 'Settings', '<div class="two">' + SIDE(['General', 'Collaborators', 'Actions', 'Secrets and variables', 'Pages'], 'Pages') + '<div class="pg"><div class="h1">GitHub Pages</div><div class="row1"><b>Source</b><span class="sel">Deploy from a branch</span></div><div class="row1"><b>Branch</b><span class="sel" data-k="br">None ▾</span><span class="sel">/ (root) ▾</span>' + B('sv', 'Save') + '</div><div class="okbar hid" data-k="live">Your site is live at https://congty-thau.github.io/thau-app/</div></div></div>')),
      a: [['c', 'br'], ['t', 'br', 'main ▾'], ['c', 'sv'], ['s', 'live']],
      c: 'Vào kho <b>thau-app</b> ▸ <b>Settings</b> ▸ <b>Pages</b>. Ở <b>Branch</b> chọn <b>main</b>, bấm <b>Save</b>. Sau 1–2 phút GitHub báo địa chỉ của ứng dụng, ví dụ <b>congty-thau.github.io/thau-app</b>.' }
  ] });

  /* 3 — Claude Code */
  S.push({ t: 'Claude Code', ic: 'l-claude', steps: [
    { s: W('claude.ai/upgrade', '<div class="pg cen"><div class="h1">Chọn gói Claude</div><div class="plans"><div class="plan" data-k="pro"><b>Pro</b><small>Cá nhân · có Claude Code</small></div><div class="plan"><b>Max</b><small>Dùng nhiều</small></div><div class="plan"><b>Team</b><small>Cho doanh nghiệp</small></div></div></div>'),
      a: [['c', 'pro']],
      c: 'Đăng ký một gói Claude có <b>Claude Code</b> (Pro, Max hoặc Team) bằng tài khoản của người phụ trách hệ thống.' },
    { s: W('claude.ai/code', '<div class="pg cen"><svg class="bigl"><use href="#l-claude"/></svg><div class="h1">Claude Code</div><p class="pp">Kết nối GitHub để Claude làm việc trên kho mã của bạn.</p>' + B('cg', 'Connect GitHub', 'o') + '</div>'),
      a: [['c', 'cg']],
      c: 'Mở <b>claude.ai/code</b>, bấm <b>Connect GitHub</b> và đăng nhập GitHub để cho phép Claude truy cập.' },
    { s: W('github.com/apps/claude/installations/new', GH('<div class="pg"><div class="h1">Install Claude</div><p class="pp">Install on your organization <b>congty-thau</b></p><div class="radio"><span class="rb">○ All repositories</span><span class="rb" data-k="only">○ Only select repositories</span></div><div class="chips hid" data-k="rs"><span class="chip">thau-backend ✓</span><span class="chip">thau-app ✓</span></div><div class="right">' + B('in', 'Install', 'g') + '</div></div>')),
      a: [['c', 'only'], ['s', 'rs'], ['c', 'in']],
      c: 'GitHub hỏi cài <b>Claude GitHub App</b> cho tổ chức. Chọn <b>Only select repositories</b>, tích 2 kho <b>thau-backend</b> và <b>thau-app</b>, bấm <b>Install</b>. Từ giờ Claude đọc và ghi được đúng 2 kho này.' },
    { s: CL('thau-backend', '', []),
      a: [['t', 'p', 'Đây là kho mã của hệ thống theo dõi gói thầu. Hãy tạo tệp CLAUDE.md ghi quy tắc làm việc: trả lời bằng tiếng Việt, luôn chạy thử trước khi gửi, không ghi mật khẩu vào mã.'], ['c', 'send']],
      c: 'Chọn kho <b>thau-backend</b> và gõ yêu cầu đầu tiên (gọi là <b>prompt</b>). Ví dụ: nhờ Claude tạo tệp <b>CLAUDE.md</b>, là “sổ tay quy tắc” Claude tự đọc lại ở mọi lần làm việc sau.' },
    { s: CL('thau-backend', 'Đây là kho mã của hệ thống theo dõi gói thầu. Hãy tạo tệp CLAUDE.md ghi quy tắc làm việc…', [['●Đọc kho mã (kho trống)'], ['●Viết tệp CLAUDE.md: 12 quy tắc'], ['✓Đã gửi đề xuất thay đổi để bạn duyệt']], { sent: 1, pr: 'Đề xuất thay đổi #1 · Thêm CLAUDE.md' }),
      a: [['s', 'r0'], ['s', 'r1'], ['s', 'r2'], ['s', 'pr'], ['c', 'viewpr']],
      c: 'Claude làm xong sẽ gửi một <b>đề xuất thay đổi</b> (pull request): bản mã mới kèm mô tả, <b>chưa được áp dụng</b> cho tới khi bạn đồng ý. Bấm <b>Xem đề xuất</b>.' },
    { s: W('github.com/congty-thau/thau-backend/pull/1', REPO('thau-backend', 'Pull requests', '<div class="pg"><div class="h1">Thêm CLAUDE.md <span class="mut">#1</span></div><p class="pp">Claude muốn gộp 1 thay đổi vào nhánh main.</p><div class="mbox"><b>Không có xung đột</b><div class="right">' + B('mg', 'Merge pull request', 'g') + B('cf', 'Confirm merge', 'g hid') + '</div></div><div class="okbar hid pur" data-k="mgd">Pull request successfully merged</div></div>')),
      a: [['c', 'mg'], ['s', 'cf'], ['c', 'cf'], ['s', 'mgd']],
      c: 'Đọc mô tả, bấm <b>Merge pull request</b> ▸ <b>Confirm merge</b> để áp dụng (gọi là <b>gộp</b>). Đây là thao tác bạn lặp lại sau mỗi việc Claude làm: Claude đề xuất, bạn duyệt.' }
  ] });

  /* 4 — Drive + Sheet */
  S.push({ t: 'Drive và bảng tính', ic: 'l-googledrive', steps: [
    { s: DRIVE('Drive của tôi', [['fd', 'Tài liệu cũ']]) .replace('</div></div></div>', '</div></div></div>') + MENU('nm', ['Thư mục mới', 'Tải tệp lên', 'Google Trang tính'], 30, 120).replace('class="menu hid"', 'class="menu hid abs"'),
      a: [['c', 'gnew'], ['s', 'nm'], ['c', 'mi0']],
      c: 'Đăng nhập <b>drive.google.com</b> bằng <b>tài khoản hệ thống</b> (hạng mục 1). Bấm <b>Mới</b> ▸ <b>Thư mục mới</b>.' },
    { s: DRIVE('Drive của tôi', [['fd', 'Tài liệu cũ'], ['fd', 'Tự động tải thông tin thầu', 'vừa tạo']], 1) + DLG('d', 'Thư mục mới', '<div class="inp" data-k="fn"><span class="ph">Thư mục không có tiêu đề</span></div><div class="right">' + B('ok', 'Tạo', 'b') + '</div>'),
      a: [['t', 'fn', 'Tự động tải thông tin thầu'], ['c', 'ok'], ['x', 'd'], ['s', 'f1']],
      c: 'Đặt tên <b>Tự động tải thông tin thầu</b>, bấm <b>Tạo</b>. Đây là tủ hồ sơ: mỗi gói thầu tải về sẽ có một thư mục con ở trong.' },
    { s: SHEET('Bảng tính không có tiêu đề', ['Trang tính1'], 'Trang tính1', ['', '', '', ''], [['', '', '', ''], ['', '', '', '']]).replace('<b>Bảng tính không có tiêu đề</b>', '<b class="inp" data-k="tt">Bảng tính không có tiêu đề</b>'),
      a: [['c', 'tt'], ['t', 'tt', 'Dữ liệu thầu']],
      c: 'Trong thư mục vừa tạo, bấm <b>Mới</b> ▸ <b>Google Trang tính</b>. Đổi tên bảng tính thành <b>Dữ liệu thầu</b>. Đây là sổ cái: mỗi gói thầu, mỗi mặt hàng là một dòng.' },
    { s: W('docs.google.com/spreadsheets/d/<span class="hlid" data-k="id">1AbCdEfGh…xyz</span>/edit', '<div class="pg cen"><div class="h1">Lấy ID của bảng tính</div><p class="pp">Phần chữ nằm giữa <b>/d/</b> và <b>/edit</b> trên thanh địa chỉ là ID (mã nhận dạng) của bảng tính.</p></div>'),
      a: [['h', 'id']],
      c: 'Nhìn thanh địa chỉ: đoạn chữ giữa <b>/d/</b> và <b>/edit</b> là <b>ID của bảng tính</b>. Chép lại; ở hạng mục 5 bạn đưa ID này cho Claude.' },
    { s: SHEET('Dữ liệu thầu', ['Kế hoạch', 'Mời thầu', 'Kết quả', 'Theo dõi', 'Gói tìm thấy'], 'Mời thầu', ['Số TBMT', 'Tên gói', 'Chủ đầu tư', 'Đóng thầu'], [['', '', '', '']]),
      a: [],
      c: 'Sau hạng mục 5, Claude tạo sẵn <b>5 trang tính</b> (Kế hoạch · Mời thầu · Kết quả · Theo dõi · Gói tìm thấy) cùng dòng tiêu đề. Bạn không phải tự kẻ bảng.' }
  ] });

  /* 5 — Apps Script */
  const ED = (body, extra) => W('script.google.com/home/projects/1XyZ…/edit', '<div class="ase"><div class="ash"><svg class="gl"><use href="#l-googleappsscript"/></svg><b>Máy chủ thầu</b><span class="sp"></span>' + B('dep', 'Triển khai ▾', 'b') + '</div><div class="two">' + SIDE(['Tổng quan', 'Trình chỉnh sửa', 'Trình kích hoạt', 'Cài đặt dự án'], extra || 'Trình chỉnh sửa') + body + '</div></div>');
  S.push({ t: 'Máy chủ Apps Script', ic: 'l-googleappsscript', steps: [
    { s: W('script.google.com/home/usersettings', GG('Apps Script', 'googleappsscript', '<div class="card1">' + sec('Cài đặt', '') + TG('api', 'Google Apps Script API', false) + end + '</div>')),
      a: [['c', 'api']],
      c: 'Mở <b>script.google.com/home/usersettings</b> (bằng tài khoản hệ thống) và bật <b>Google Apps Script API</b>. Nhờ đó GitHub được phép đưa mã lên Apps Script.' },
    { s: SHEET('Dữ liệu thầu', ['Trang tính1'], 'Trang tính1', ['', '', '', ''], [['', '', '', '']]).replace('Tiện ích mở rộng</div>', '<span data-k="ext">Tiện ích mở rộng</span></div>') + MENU('m', ['Tiện ích bổ sung', 'Macro', 'Apps Script'], 470, 96).replace('class="menu hid"', 'class="menu hid abs"'),
      a: [['c', 'ext'], ['s', 'm'], ['c', 'mi2']],
      c: 'Mở bảng tính <b>Dữ liệu thầu</b> ▸ menu <b>Tiện ích mở rộng</b> ▸ <b>Apps Script</b>. Google tạo một dự án Apps Script gắn với bảng tính: đây sẽ là <b>máy chủ</b> của hệ thống.' },
    { s: ED('<div class="pg"><div class="h1">Cài đặt dự án</div><div class="row1"><b>ID tập lệnh</b><span class="code1" data-k="sid">1XyZaBcD…pQr</span>' + B('cp', 'Sao chép') + '</div></div>', 'Cài đặt dự án'),
      a: [['c', 'si3'], ['h', 'sid'], ['c', 'cp']],
      c: 'Bấm biểu tượng bánh răng <b>Cài đặt dự án</b> và sao chép <b>ID tập lệnh</b>. Gửi ID này cùng ID bảng tính cho Claude (xem prompt ở bước sau).' },
    { s: CL('thau-backend', '', []),
      a: [['t', 'p', 'Bảng tính Dữ liệu thầu có ID 1AbCdEfGh…xyz, dự án Apps Script có ID 1XyZaBcD…pQr. Hãy viết mã máy chủ: tạo 5 trang tính có dòng tiêu đề và lệnh kiểm tra hoạt động wPing. Gửi tôi đoạn mã khởi đầu để dán lần đầu.'], ['c', 'send']],
      c: 'Gõ prompt cho Claude, kèm 2 ID. Claude viết mã máy chủ. <b>Lần đầu</b> bạn dán đoạn mã khởi đầu vào tệp <b>Mã.gs</b> và bấm Lưu; từ lần sau mã được đưa lên tự động (hạng mục 6).' },
    { s: ED('<div class="code"><span class="ln">1</span>function doGet(e) {<br><span class="ln">2</span>&nbsp;&nbsp;return route_(e.parameter);<br><span class="ln">3</span>}<br><span class="ln">4</span>…</div>') + MENU('m', ['Tùy chọn triển khai mới', 'Quản lý các lần triển khai'], 760, 70).replace('class="menu hid"', 'class="menu hid abs"'),
      a: [['c', 'dep'], ['s', 'm'], ['c', 'mi0']],
      c: 'Bấm <b>Triển khai</b> ▸ <b>Tùy chọn triển khai mới</b>. “Triển khai” nghĩa là đưa máy chủ lên chạy và nhận một địa chỉ để bot, ứng dụng gọi tới.' },
    { s: ED('<div class="code"></div>') + DLG('d', 'Tùy chọn triển khai mới', '<div class="row1"><b>Chọn loại</b><span class="sel" data-k="ty">⚙ ▾</span></div>' + F('ds', 'Nội dung mô tả', '') + '<div class="row1"><b>Thực thi dưới dạng</b><span class="sel" data-k="ex">Tôi (thau.congty@gmail.com)</span></div><div class="row1"><b>Người có quyền truy cập</b><span class="sel" data-k="ac">Chỉ mình tôi ▾</span></div><div class="right">' + B('go', 'Triển khai', 'b') + '</div>'),
      a: [['c', 'ty'], ['t', 'ty', 'Ứng dụng web'], ['t', 'ds', 'May chu thau'], ['h', 'ex'], ['c', 'ac'], ['t', 'ac', 'Bất kỳ ai'], ['c', 'go']],
      c: 'Chọn loại <b>Ứng dụng web</b>. <b>Thực thi dưới dạng</b>: Tôi (tài khoản hệ thống). <b>Người có quyền truy cập</b>: Bất kỳ ai, vì bot trên GitHub không đăng nhập Google; an toàn được giữ bằng khoá bot ở hạng mục 7. Bấm <b>Triển khai</b>.' },
    { s: W('accounts.google.com/signin/oauth', GG('Google', '', '<div class="card1">' + sec('Google chưa xác minh ứng dụng này', 'Ứng dụng này do chính tài khoản của bạn tạo.') + '<span class="lnk" data-k="adv">Nâng cao</span><div class="hid" data-k="go2"><span class="lnk" data-k="go3">Chuyển tới Máy chủ thầu (không an toàn)</span></div><div class="right">' + B('al', 'Cho phép', 'b hid') + '</div>' + end + '</div>')),
      a: [['c', 'adv'], ['s', 'go2'], ['c', 'go3'], ['s', 'al'], ['c', 'al']],
      c: 'Google xin cấp quyền. Vì đây là chương trình <b>do chính bạn tạo</b>, Google ghi “chưa xác minh”: bấm <b>Nâng cao</b> ▸ <b>Chuyển tới Máy chủ thầu</b> ▸ <b>Cho phép</b>.' },
    { s: ED('<div class="code"></div>') + DLG('d', 'Đã cập nhật lần triển khai', '<div class="row1"><b>URL ứng dụng web</b></div><div class="code1" data-k="url">https://script.google.com/macros/s/AKfycb…/exec</div><div class="right">' + B('cp', 'Sao chép') + B('ok', 'Xong', 'b') + '</div>'),
      a: [['h', 'url'], ['c', 'cp']],
      c: 'Google trả về <b>URL ứng dụng web</b>. Đây là địa chỉ của máy chủ. Sao chép và cất lại: bạn dùng nó cho khoá <b>WT_URL</b> ở hạng mục 7.' },
    { s: W('script.google.com/macros/s/AKfycb…/exec<b data-k="q">?action=wPing</b>', '<div class="json" data-k="js">{"ok":true,"time":"2026-12-18 08:15"}</div>'),
      a: [['h', 'q'], ['h', 'js']],
      c: 'Kiểm tra: mở URL đó trên trình duyệt, thêm <b>?action=wPing</b> vào cuối. Thấy <b>{"ok":true}</b> là máy chủ đã chạy.' }
  ] });

  /* 6 — Nối GitHub với Apps Script */
  S.push({ t: 'Nối GitHub ↔ Apps Script', ic: 'l-nodedotjs', steps: [
    { s: W('nodejs.org', '<div class="pg cen"><svg class="bigl"><use href="#l-nodedotjs"/></svg><div class="h1">Node.js</div><p class="pp">Phần mềm chạy được các công cụ dòng lệnh.</p>' + B('dl', 'Tải Node.js (LTS)', 'gr') + '</div>'),
      a: [['c', 'dl']],
      c: 'Việc này làm <b>một lần</b> trên một máy tính bất kỳ. Tải và cài <b>Node.js</b> bản LTS từ <b>nodejs.org</b> (bấm Tiếp tục tới khi xong).' },
    { s: TERM('t', [['PS C:\\> <span class="inp" data-k="c1"></span>'], ['added 1 package in 6s', 1]]),
      a: [['t', 'c1', 'npm install -g @google/clasp'], ['s', 't1']],
      c: 'Mở <b>PowerShell</b> (Windows) hoặc <b>Terminal</b> (Mac). Gõ <b>npm install -g @google/clasp</b> và Enter. <b>clasp</b> là công cụ của Google để đưa mã lên Apps Script.' },
    { s: TERM('t', [['PS C:\\> <span class="inp" data-k="c1"></span>'], ['Đang mở trình duyệt để đăng nhập…', 1], ['Logged in! Authorization successful.', 1]]),
      a: [['t', 'c1', 'clasp login'], ['s', 't1'], ['w', 900], ['s', 't2']],
      c: 'Gõ <b>clasp login</b>. Trình duyệt mở ra: đăng nhập <b>tài khoản hệ thống</b> và bấm <b>Cho phép</b>. Màn hình đen báo “Logged in” là xong.' },
    { s: TERM('t', [['PS C:\\> <span class="inp" data-k="c1"></span>'], ['<span class="hlid" data-k="js">{"token":{"access_token":"ya29…","refresh_token":"1//0g…"},"oauth2ClientSettings":{…}}</span>', 1]]),
      a: [['t', 'c1', 'type $HOME\\.clasprc.json'], ['s', 't1'], ['h', 'js']],
      c: 'Gõ <b>type $HOME\\.clasprc.json</b> (Mac: <b>cat ~/.clasprc.json</b>) để xem tệp chứa “vé đăng nhập”. Bôi đen và sao chép <b>toàn bộ</b> nội dung.' },
    { s: W('github.com/congty-thau/thau-backend/settings/secrets/actions/new', REPO('thau-backend', 'Settings', '<div class="two">' + SIDE(['General', 'Actions', 'Secrets and variables', 'Pages'], 'Secrets and variables') + '<div class="pg"><div class="h1">New secret</div>' + F('n', 'Name', '') + F('v', 'Secret', '') + '<div class="right">' + B('add', 'Add secret', 'g') + '</div></div></div>')),
      a: [['t', 'n', 'CLASPRC_JSON'], ['t', 'v', '{"token":{"access_token":"ya29…'], ['c', 'add']],
      c: 'Vào kho <b>thau-backend</b> ▸ <b>Settings</b> ▸ <b>Secrets and variables</b> ▸ <b>Actions</b> ▸ <b>New repository secret</b>. Tên <b>CLASPRC_JSON</b>, dán nội dung vừa chép, bấm <b>Add secret</b>. GitHub cất kín, không ai xem lại được.' },
    { s: CL('thau-backend', '', []),
      a: [['t', 'p', 'Viết quy trình tự chạy “Deploy backend”: mỗi khi tôi gộp đề xuất thay đổi vào nhánh main, dùng clasp và khoá CLASPRC_JSON đưa mã lên dự án Apps Script 1XyZaBcD…pQr, cập nhật đúng lần triển khai hiện có để URL không đổi, rồi gọi thử ?action=wPing.'], ['c', 'send']],
      c: 'Nhờ Claude viết <b>quy trình tự chạy</b> (workflow): mỗi lần bạn gộp, GitHub tự đưa mã lên Apps Script, giữ nguyên URL và gọi thử.' },
    { s: W('github.com/congty-thau/thau-backend/actions', REPO('thau-backend', 'Actions', '<div class="pg"><div class="h1">All workflows</div><div class="run" data-k="rn"><span class="rs y" data-k="ry">●</span><b>Deploy backend</b><small>Merge pull request #4 · main</small></div><div class="run hid" data-k="rok"><span class="rs g">✓</span><b>Deploy backend</b><small>Đưa mã lên Apps Script · gọi thử {"ok":true} · 48s</small></div></div>')),
      a: [['h', 'rn'], ['w', 1200], ['x', 'rn'], ['s', 'rok']],
      c: 'Từ đây: Claude sửa mã ▸ bạn gộp ▸ thẻ <b>Actions</b> hiện “Deploy backend” chạy và chuyển <b>dấu tích xanh</b>. Bạn không phải dán mã thủ công nữa.' }
  ] });

  /* 7 — Khoá bí mật */
  const SECP = (list, form) => W('github.com/congty-thau/thau-backend/settings/secrets/actions', REPO('thau-backend', 'Settings', '<div class="two">' + SIDE(['General', 'Actions', 'Secrets and variables', 'Pages'], 'Secrets and variables') + '<div class="pg">' +
    (form ? '<div class="h1">New secret</div>' + F('n', 'Name', '') + F('v', 'Secret', '') + '<div class="right">' + B('add', 'Add secret', 'g') + '</div>' : '<div class="h1">Actions secrets</div>' + list.map((x, i) => '<div class="secr' + (x[1] ? ' hid' : '') + '" data-k="s' + i + '"><svg><use href="#i-lock"/></svg><b>' + x[0] + '</b><small>vừa cập nhật</small></div>').join('') + '<div class="right">' + B('new', 'New repository secret', 'g') + '</div>') + '</div></div>'));
  S.push({ t: 'Khoá bí mật', ic: 'i-lock', steps: [
    { s: SECP([['CLASPRC_JSON']]), a: [['c', 'new']],
      c: '<b>Khoá bí mật</b> (secret) là mật khẩu, địa chỉ mà bot cần dùng nhưng <b>không được ghi vào mã</b>. Vào kho thau-backend ▸ Settings ▸ Secrets and variables ▸ Actions ▸ <b>New repository secret</b>.' },
    { s: SECP(0, 1), a: [['t', 'n', 'WT_URL'], ['t', 'v', 'https://script.google.com/macros/s/AKfycb…/exec'], ['c', 'add']],
      c: 'Thêm <b>WT_URL</b> = URL ứng dụng web ở hạng mục 5. Bot dùng địa chỉ này để gửi dữ liệu về máy chủ.' },
    { s: SECP(0, 1), a: [['t', 'n', 'WT_BOT_KEY'], ['t', 'v', 'Kx7…(ít nhất 24 ký tự ngẫu nhiên)'], ['c', 'add']],
      c: 'Thêm <b>WT_BOT_KEY</b> = một chuỗi ngẫu nhiên dài ít nhất 24 ký tự (có thể dùng trình tạo mật khẩu). Bot gửi khoá này kèm mỗi lệnh; máy chủ từ chối lệnh không có khoá đúng.' },
    { s: SECP(0, 1), a: [['t', 'n', 'NOTIFY_SMTP_PASS'], ['t', 'v', 'abcd efgh ijkl mnop'], ['c', 'add']],
      c: 'Thêm <b>NOTIFY_SMTP_PASS</b> = mật khẩu ứng dụng 16 ký tự ở hạng mục 1, để hệ thống gửi email báo cáo.' },
    { s: ED('<div class="pg"><div class="h1">Thuộc tính tập lệnh</div>' + F('pk', 'Thuộc tính', '') + F('pv', 'Giá trị', '') + '<div class="right">' + B('sv', 'Lưu thuộc tính tập lệnh', 'b') + '</div></div>', 'Cài đặt dự án'),
      a: [['t', 'pk', 'WT_BOT_KEY'], ['t', 'pv', 'Kx7…(cùng chuỗi ở GitHub)'], ['c', 'sv']],
      c: 'Lưu <b>cùng khoá bot</b> ở máy chủ: Apps Script ▸ <b>Cài đặt dự án</b> ▸ <b>Thuộc tính tập lệnh</b> ▸ thêm <b>WT_BOT_KEY</b> với đúng chuỗi vừa đặt. Máy chủ so 2 khoá; khớp mới nhận lệnh.' },
    { s: SECP([['CLASPRC_JSON'], ['WT_URL'], ['WT_BOT_KEY'], ['NOTIFY_SMTP_PASS']]), a: [['h', 's1'], ['h', 's2'], ['h', 's3']],
      c: 'Kho có đủ 4 khoá. Muốn Claude đọc hồ sơ mời thầu bằng trí tuệ nhân tạo thì thêm <b>ANTHROPIC_API_KEY</b> (tuỳ chọn, có phí; ước tính chi phí ở mục II.1, nên đặt trần chi phí).' }
  ] });

  /* 8 — Máy văn phòng */
  S.push({ t: 'Máy văn phòng', ic: 'l-googlechrome', steps: [
    { s: W('github.com/congty-thau/thau-app', REPO('thau-app', 'Code', '<div class="pg"><div class="flist"><div>📁 app</div><div class="hlrow" data-k="zip">🗜 tien-ich.zip <small>Tiện ích Chrome</small></div><div>📄 index.html</div></div>' + B('raw', 'Download raw file') + '</div>')),
      a: [['c', 'zip'], ['c', 'raw']],
      c: 'Trên <b>máy văn phòng</b> (máy Windows bật trong giờ làm việc), tải tệp <b>tien-ich.zip</b> mà Claude đã đóng gói trong kho thau-app, rồi <b>giải nén</b> ra một thư mục.' },
    { s: W('chrome://extensions', '<div class="cext"><div class="ceh"><b>Tiện ích</b><span class="sp"></span>' + TG('dev', 'Chế độ dành cho nhà phát triển', false) + '</div><div class="cebar hid" data-k="bar">' + B('lu', 'Tải tiện ích đã giải nén') + B('x', 'Đóng gói tiện ích') + '</div><div class="ecard hid" data-k="card"><span class="eico"></span><div><b>Tải hồ sơ thầu 1.0</b><small>Tải hồ sơ gói thầu cho Tender Result</small></div></div></div>'),
      a: [['c', 'dev'], ['s', 'bar'], ['c', 'lu'], ['w', 700], ['s', 'card']],
      c: 'Mở Chrome, gõ <b>chrome://extensions</b> vào thanh địa chỉ. Bật <b>Chế độ dành cho nhà phát triển</b> ▸ bấm <b>Tải tiện ích đã giải nén</b> ▸ chọn thư mục vừa giải nén. Thẻ tiện ích hiện ra là đã cài.' },
    { s: W('congty-thau.github.io/thau-app', '<div class="pg cen"><div class="h1">Tender Result</div><p class="pp">Đăng nhập bằng email công ty</p>' + F('em', 'Email', '') + B('code', 'Gửi mã đăng nhập', 'b') + '<div class="extpop hid" data-k="pop"><b>Tải hồ sơ thầu</b><span class="ok1">● Đã kết nối · đang chờ việc</span></div></div>'),
      a: [['t', 'em', 'nv.kinhdoanh@congty.vn'], ['c', 'code'], ['w', 800], ['s', 'pop']],
      c: 'Trên máy đó, mở ứng dụng Tender Result và đăng nhập một lần. Tiện ích tự nhận đăng nhập và báo <b>Đã kết nối</b>. Từ giờ, mỗi phút tiện ích hỏi máy chủ có gói nào cần tải.' },
    { s: W('muasamcong.mof.gov.vn', '<div class="pg cen"><div class="h1">VNeGP Client Agent</div><p class="pp">Phần mềm của Hệ thống mạng đấu thầu quốc gia, cài trên máy Windows, dùng để tải tệp đính kèm.</p>' + B('ag', 'Tải bộ cài', 'b') + '<div class="extpop hid" data-k="pop"><b>Tải hồ sơ thầu</b><span class="ok1">● VNeGP Agent đang chạy · tải được mọi tệp</span></div></div>'),
      a: [['c', 'ag'], ['w', 900], ['s', 'pop']],
      c: '<b>Tuỳ chọn:</b> cài <b>VNeGP Client Agent</b> từ trang muasamcong (mục Hướng dẫn / Tải phần mềm) và để chạy. Khi đó tiện ích tải thêm <b>tệp đính kèm</b> như Chương V hồ sơ mời thầu (yêu cầu kỹ thuật), quyết định phê duyệt, báo cáo đánh giá.' }
  ] });

  /* 9 — Chạy thử */
  S.push({ t: 'Chạy thử', ic: 'i-test', steps: [
    { s: CL('thau-backend', '', []),
      a: [['t', 'p', 'Chạy thử bot tải hồ sơ với 2 gói IB2600504027 và IB2600620456, chưa ghi lên máy chủ. Gửi tôi nhật ký chạy và danh sách tệp tải được.'], ['c', 'send']],
      c: 'Trước khi để hệ thống chạy tự động, nhờ Claude <b>chạy thử</b> với 2 gói và <b>chưa ghi lên máy chủ</b>.' },
    { s: W('github.com/congty-thau/thau-backend/actions/runs/…', REPO('thau-backend', 'Actions', TERM('t', [['▶ Bot tải hồ sơ · chạy thử'], ['IB2600504027 · mở trang gói', 1], ['  ✓ Thông báo mời thầu.pdf', 1], ['  ✓ Danh sách hàng hóa.xlsx · Nhà thầu tham dự.xlsx', 1], ['  · Chương V HSMT: cần VNeGP Agent (đã ghi lại)', 1], ['✓ Hoàn tất · 2 gói · 7 tệp · 1 phút 20 giây', 1]]))),
      a: [['s', 't1'], ['s', 't2'], ['s', 't3'], ['s', 't4'], ['s', 't5']],
      c: 'Xem nhật ký ở thẻ <b>Actions</b>: từng gói, từng tệp tải được, tệp nào phải chờ máy văn phòng có VNeGP Agent.' },
    { s: CL('thau-backend', '', []),
      a: [['t', 'p', 'Kết quả đúng. Bật lịch chạy tự động: tìm gói lúc 6:00 và 12:30, tải hồ sơ 5 phút một lần, gộp dữ liệu 15 phút một lần, gửi email 7:20 sáng thứ Hai đến thứ Bảy.'], ['c', 'send']],
      c: 'Kết quả đúng thì nhờ Claude <b>bật lịch chạy tự động</b>. Từ đó hệ thống tự động làm việc mỗi ngày.' },
    { s: DRIVE('Tự động tải thông tin thầu ▸ Kết quả trúng thầu ▸ IB2600504027 - Bệnh viện đa khoa Đồng Nai', [['pdf', 'IB2600504027 - Thông báo mời thầu.pdf'], ['sh', 'IB2600504027 - Danh sách hàng hóa', 'Google Trang tính'], ['sh', 'IB2600504027 - Nhà thầu tham dự', 'Google Trang tính'], ['pdf', 'IB2600504027 - Biên bản mở thầu.pdf']], 0),
      a: [['s', 'f0'], ['s', 'f1'], ['s', 'f2'], ['s', 'f3']],
      c: 'Hồ sơ nằm đúng thư mục trên Drive, tệp Excel đã chuyển sang Google Trang tính. Hệ thống đã sẵn sàng.' }
  ] });
  return S;
})();

/* Video giới thiệu · prompt theo luồng · tiện ích Chrome · tham quan Tender Result */
const FLOWS = (function () {
  const { W, IMG, HOT, BOX, TAG, B, TERM, CL, SHEET, DRIVE, GH, REPO } = KIT;
  const clock = (t, who) => '<div class="clk"><b>' + t + '</b><span>' + who + '</span></div>';
  const MSC = 'muasamcong.mof.gov.vn';

  /* ---------- 1. Video giới thiệu: một ngày của hệ thống ---------- */
  const INTRO = [{ t: 'Luồng làm việc hằng ngày', steps: [
    { s: W('github.com/congty-thau/thau-backend/actions', REPO('thau-backend', 'Actions', '<div class="pg"><div class="h1">Lịch chạy hôm nay</div>' +
        '<div class="run" data-k="a"><span class="rs y">●</span><b>Bot tìm gói thầu</b><small>06:00 · đang chạy · 40 bệnh viện</small></div>' +
        '<div class="run"><span class="rs n">○</span><b>Bot tải hồ sơ</b><small>5 phút một lần</small></div><div class="run"><span class="rs n">○</span><b>Gộp và làm sạch dữ liệu</b><small>15 phút một lần</small></div><div class="run"><span class="rs n">○</span><b>Email buổi sáng</b><small>07:20</small></div></div>')) + clock('06:00', 'GitHub Actions tự bật bot'),
      a: [['h', 'a']], d: 2600,
      c: '<b>6 giờ sáng</b>, GitHub Actions tự khởi động <b>bot tìm gói thầu</b> theo lịch đã hẹn.' },
    { s: W(MSC, IMG('media/e01.webp', BOX('q', 1.4, 24.6, 38, 4.8) + HOT('go', 39.9, 24.4, 4, 5) + '<div class="cover2" style="left:67.8%;top:53.5%;width:31.5%;height:47%"><div class="cvh"><svg><use href="#bot-fig"/></svg><b>Bot đang quét</b></div><div class="cvl">Bệnh viện đa khoa Đồng Nai</div><div class="cvp"><i></i></div><div class="cvl s">12 / 40 bệnh viện</div></div>')) + clock('06:01', 'Bot mở muasamcong'),
      a: [['t', 'q', 'Bệnh viện đa khoa Đồng Nai'], ['c', 'go']],
      c: 'Bot mở <b>muasamcong</b> và tìm theo tên từng bệnh viện cần theo dõi, giống thao tác của người dùng.' },
    { s: W(MSC, IMG('media/e02.webp', HOT('r1', 0.5, 69.5, 22, 9) + HOT('r2', 0.5, 80.5, 98, 19, 'dim'), 16)) + clock('06:02', 'Bot đọc kết quả'),
      a: [['h', 'r1'], ['h', 'r2']],
      c: 'Trang trả về danh sách gói của bệnh viện. Bot đọc từng gói: <b>số gói, tên gói, ngày đăng, thời điểm đóng thầu</b>, đã có kết quả hay chưa.' },
    { s: SHEET('Dữ liệu thầu', ['Kế hoạch', 'Mời thầu', 'Kết quả', 'Theo dõi', 'Gói tìm thấy'], 'Mời thầu', ['Số TBMT', 'Tên gói', 'Chủ đầu tư', 'Đóng thầu', 'Nguồn'],
        [['IB2600604507', 'Mua sắm vật tư tiêu hao 2026', 'Bệnh viện Mắt Trung ương', '05/12/2026', 'Bản tin'],
         ['IB2600637219', 'Mua sắm vật tư y tế tiêu hao năm 2026', 'Bệnh viện đa khoa Đồng Nai', '22/12/2026', 'Bot quét'],
         ['IB2600634524', 'Mua sắm in ấn biểu mẫu 2027', 'Bệnh viện đa khoa Đồng Nai', '18/12/2026', 'Bot quét']], 1) + clock('06:03', 'Ghi vào Google Sheets'),
      a: [['s', 'row1'], ['s', 'row2']],
      c: 'Gói <b>chưa có trong bảng</b> được ghi thành dòng mới trong Google Sheets, kèm nguồn “Bot quét”. Gói đã có thì bỏ qua, không ghi trùng.' },
    { s: W(MSC + '/…/IB2600504027', IMG('media/e03.webp', HOT('tb', 67.5, 49.5, 6.5, 3.6) + HOT('tabs', 2, 39.5, 38, 4.2))) + clock('06:10', 'Bot tải hồ sơ'),
      a: [['h', 'tabs'], ['c', 'tb']],
      c: 'Tiếp theo, <b>bot tải hồ sơ</b> mở từng gói mới. Trang gói có ba thẻ: Thông báo mời thầu, Biên bản mở thầu và Kết quả. Bot bấm <b>Tải TBMT</b> để lấy thông báo mời thầu.' },
    { s: W(MSC + '/…/IB2600504027', IMG('media/e04.webp', HOT('xl', 75.8, 15.6, 7.4, 3.8) + HOT('tbl', 1.5, 20, 97, 63, 'dim'))) + clock('06:11', 'Xuất Excel hàng hóa'),
      a: [['h', 'tbl'], ['c', 'xl']],
      c: 'Ở thẻ <b>Kết quả</b>, bảng <b>danh sách hàng hóa trúng thầu</b> ghi từng mặt hàng: tên, ký mã hiệu, hãng, xuất xứ, cấu hình. Bot bấm <b>Xuất Excel</b> để lấy cả bảng.' },
    { s: W(MSC + '/…/IB2600504027', IMG('media/e05.webp', HOT('xl', 76, 8.5, 7, 3.6) + HOT('tbl', 2, 15, 81, 68, 'dim'))) + clock('06:11', 'Xuất Excel nhà thầu'),
      a: [['h', 'tbl'], ['c', 'xl']],
      c: 'Bảng <b>nhà thầu tham dự</b> gồm mã định danh, tên công ty, giá dự thầu và giá sau giảm giá. Bot cũng xuất bảng này ra tệp Excel.' },
    { s: DRIVE('Tự động tải thông tin thầu ▸ Kết quả trúng thầu ▸ IB2600504027 - Bệnh viện đa khoa Đồng Nai', [['pdf', 'IB2600504027 - Thông báo mời thầu.pdf'], ['sh', 'IB2600504027 - Danh sách hàng hóa', 'Excel → Google Trang tính'], ['sh', 'IB2600504027 - Nhà thầu tham dự', 'Excel → Google Trang tính'], ['ag', 'Chương V - Yêu cầu kỹ thuật.pdf', 'chờ máy văn phòng (VNeGP Agent)']], 0) + clock('06:12', 'Lưu vào Google Drive'),
      a: [['s', 'f0'], ['s', 'f1'], ['s', 'f2'], ['s', 'f3'], ['h', 'f3']],
      c: 'Các tệp được gửi về máy chủ Apps Script và lưu vào <b>Google Drive</b>, mỗi gói một thư mục; tệp Excel được chuyển sang Google Trang tính để đọc. Riêng hồ sơ mời thầu và quyết định phê duyệt được ghi lại để máy văn phòng tải sau.' },
    { s: W('Máy văn phòng · Chrome', '<div class="office"><img class="pop" alt="" src="media/e06.webp"><div class="ofx"><div class="ofl" data-k="l1"><b>Tiện ích Chrome</b> hỏi máy chủ: “có tệp nào cần tải?”</div><div class="ofl hid" data-k="l2">Mở muasamcong trong <b>cửa sổ thu nhỏ</b></div><div class="ofl hid" data-k="l3">Gọi <b>VNeGP Agent</b> trên chính máy này để tải tệp đính kèm</div><div class="ofl hid" data-k="l4">Gửi tệp về đúng thư mục gói trên Drive ✓</div></div></div>') + clock('08:30', 'Máy văn phòng bật'),
      a: [['h', 'l1'], ['s', 'l2'], ['w', 500], ['s', 'l3'], ['w', 500], ['s', 'l4']],
      c: '<b>Tiện ích Chrome</b> nhận việc từ máy chủ và nhờ <b>VNeGP Agent</b> tải hồ sơ mời thầu (gồm Chương V, yêu cầu kỹ thuật) và quyết định phê duyệt, những tệp bot trên mạng không tải được.' },
    { s: W('docs.google.com/spreadsheets/…', IMG('media/e07.webp')) + clock('Mỗi 15 phút', 'Gộp và làm sạch'),
      a: [],
      c: 'Mỗi 15 phút, mọi danh sách hàng hóa được <b>gộp vào một bảng tổng</b> (thêm tỉnh, chủ đầu tư, số gói), rồi <b>làm sạch</b> bằng cách thống nhất tên hãng, đổi đơn vị, xếp nhóm sản phẩm.' },
    { s: '<div class="phonew"><div class="phone"><div class="pnh">Gmail · 07:20</div><img alt="" src="media/e08.webp"></div><div class="phx"><div class="ofl"><b>Email buổi sáng</b></div><div class="ofl">Mỗi nhân viên kinh doanh nhận tin của <b>tỉnh mình phụ trách</b></div><div class="ofl">Kết quả mới · gói đang dự · hồ sơ mời thầu mới · kế hoạch mới</div><div class="ofl">Không có tin thì không gửi</div></div></div>' + clock('07:20', 'Email báo cáo'),
      a: [],
      c: '<b>7 giờ 20</b>, mỗi nhân viên kinh doanh nhận một email gồm tin thầu mới của tỉnh mình phụ trách. Bấm vào gói là mở thẳng hồ sơ.' },
    { s: W('congty-thau.github.io/thau-app', IMG('media/e09.webp')) + clock('Cả ngày', 'Tender Result'),
      a: [],
      c: 'Trong ngày, nhân viên mở ứng dụng <b>Tender Result</b> trên máy tính hoặc điện thoại để xem thị trường, bản đồ, tiến độ thầu và đối thủ. Dữ liệu cập nhật 2 giờ một lần.' }
  ] }];

  /* ---------- 2. Sơ đồ kiến trúc (làm sáng từng khối) ---------- */
  const ARCH = [{ t: 'Kiến trúc', root: '#archx', steps: [
    { on: ['pr'], type: ['ptx', 'Xây hệ thống theo dõi gói thầu vật tư y tế cho 40 bệnh viện: mỗi sáng lấy gói mới trên muasamcong, tải hồ sơ về Google Drive, tổng hợp kết quả trúng thầu và gửi email cho nhân viên kinh doanh theo tỉnh.'], c: '<b>Bạn</b> gõ yêu cầu bằng tiếng Việt (gọi là <b>prompt</b>) vào Claude Code.' },
    { on: ['cc'], e: ['a1'], c: '<b>Claude Code</b> viết mã chương trình và tự chạy thử.' },
    { on: ['gh'], e: ['a2'], c: 'Mã được lưu ở <b>GitHub</b> dưới dạng <b>đề xuất thay đổi</b>. Bạn đọc mô tả và bấm Gộp để đồng ý.' },
    { on: ['as', 'ga', 'gp'], e: ['a3'], c: 'Sau khi gộp, GitHub tự đưa mã tới đúng nơi: <b>máy chủ Apps Script</b>, <b>các bot</b> và <b>ứng dụng Tender Result</b>.' },
    { on: ['ms', 'bt', 'ex'], e: ['b1'], c: 'Mỗi ngày, <b>bot trên mạng</b> và <b>tiện ích Chrome ở văn phòng</b> vào muasamcong lấy tin thầu và hồ sơ.' },
    { on: ['as2'], e: ['b2'], c: 'Dữ liệu được gửi về <b>máy chủ Apps Script</b>.' },
    { on: ['sd'], e: ['b3'], c: 'Máy chủ ghi tin thầu vào <b>Google Sheets</b> và lưu hồ sơ vào <b>Google Drive</b>.' },
    { on: ['tr'], e: ['b4'], c: '<b>Tender Result</b> đọc dữ liệu để hiển thị thị trường, tiến độ thầu, đối thủ.' },
    { on: ['em'], e: ['b5'], c: '<b>7 giờ 20</b>, mỗi nhân viên kinh doanh nhận email tin thầu của tỉnh mình.' }
  ] }];

  /* ---------- 3. Prompt theo luồng ---------- */
  const chat = (t, ic, repo, prompt, replies, pr) => ({ t: t, ic: ic, steps: [
    { s: CL(repo, '', []), a: [['t', 'p', prompt], ['c', 'send']], d: 1800, c: 'Gõ prompt vào Claude Code (chọn đúng kho <b>' + repo + '</b>) rồi bấm gửi.' },
    { s: CL(repo, prompt.replace(/\n/g, '<br>'), replies, { sent: 1, pr: pr }), a: replies.map((_, i) => ['s', 'r' + i]).concat([['s', 'pr'], ['h', 'pr']]), d: 3200, c: 'Claude làm từng việc, chạy thử, báo kết quả và gửi <b>đề xuất thay đổi</b>. Bạn xem lại rồi bấm Gộp.' }
  ], prompt: prompt });

  const P = {};
  P.list = chat('Prompt tạo bot tìm gói mới', 'l-githubactions', 'thau-backend',
    'Bối cảnh: tôi cần biết mỗi ngày các bệnh viện trong trang “Theo dõi” có kế hoạch, thông báo mời thầu hay kết quả mới nào.\n\nViệc cần làm:\n1. Nếu công ty đã mua gói dịch vụ thông tin của Báo Đấu thầu (bản tin, có phí): lúc 17:00 đọc email bản tin, ghi các gói vào 3 trang Kế hoạch, Mời thầu, Kết quả.\n2. Nếu không có bản tin: viết bot chạy lúc 6:00 và 12:30, mở muasamcong bằng trình duyệt thật, tìm theo mã định danh của từng bệnh viện (chưa có mã thì tìm theo tên), đọc tin trong 150 ngày gần nhất.\n3. Chỉ ghi gói hàng hóa và chỉ ghi số gói chưa có trong bảng. Mỗi dòng ghi rõ nguồn và giờ đăng tin.\n\nCách kiểm tra: chạy thử với 2 bệnh viện, chưa ghi vào bảng tính, báo tôi số gói mới tìm được theo từng loại tin.',
    [['●Viết bot tìm gói theo từng bệnh viện'], ['●Chạy thử 2 bệnh viện (chưa ghi): đọc 264 gói'], ['✓Gói mới: kế hoạch 18 · mời thầu 12 · kết quả 9']], 'Đề xuất thay đổi #5 · Bot tìm gói theo bệnh viện');
  P.dl = chat('Prompt tạo bot tải hồ sơ', 'l-githubactions', 'thau-backend',
    'Bối cảnh: các gói trong trang “Gói tìm thấy” cần được tải hồ sơ về Google Drive để đọc và phân tích.\n\nViệc cần làm:\n1. Viết bot chạy trên GitHub Actions, 5 phút một lần, hỏi máy chủ những gói đang chờ tải.\n2. Với mỗi gói: mở trang gói trên muasamcong, tải thông báo mời thầu và biên bản mở thầu, bấm Xuất Excel danh sách hàng hóa và danh sách nhà thầu.\n3. Lưu vào thư mục “Tự động tải thông tin thầu”, mỗi gói một thư mục tên “Số gói - Tên bệnh viện”. Tệp Excel chuyển thành Google Trang tính.\n4. Tệp chỉ tải được bằng VNeGP Agent thì ghi tên lại để tiện ích Chrome tải sau.\n5. Lỗi mạng thì thử lại tối đa 3 lần; gói không có tệp thì ghi trạng thái “Không có tệp”.\n\nCách kiểm tra: chạy thử với gói IB2600504027, chưa ghi lên máy chủ, gửi tôi nhật ký chạy.',
    [['●Bot mở gói IB2600504027'], ['●Tải 4 tệp: thông báo mời thầu, biên bản, 2 tệp Excel'], ['✓1 tệp cần VNeGP Agent: đã ghi tên để tiện ích tải']], 'Đề xuất thay đổi #7 · Bot tải hồ sơ');
  P.ext = chat('Prompt tạo tiện ích Chrome tải tệp đính kèm', 'l-googlechrome', 'thau-app',
    'Bối cảnh: văn phòng có một máy tính luôn bật trong giờ làm việc. Tôi muốn máy này cũng tải hồ sơ, và tải được tệp đính kèm khi có cài VNeGP Agent.\n\nViệc cần làm:\n1. Viết tiện ích Chrome. Tiện ích nhận đăng nhập khi tôi mở ứng dụng Tender Result trên máy đó.\n2. Mỗi phút, tiện ích hỏi máy chủ việc cần làm và mở muasamcong trong một cửa sổ thu nhỏ để không làm phiền người dùng máy.\n3. Tải giống bot: thông báo mời thầu, biên bản mở thầu, tệp Excel. Việc này không cần VNeGP Agent.\n4. Nếu VNeGP Agent đang chạy: tải thêm tệp đính kèm (Chương V hồ sơ mời thầu, quyết định phê duyệt, báo cáo đánh giá).\n5. Gửi tệp về đúng thư mục của gói; hiện trạng thái “Đang chạy” và “VNeGP Agent: đang chạy / chưa chạy”.\n\nCách kiểm tra: đóng gói thành tệp tien-ich.zip trong kho thau-app và hướng dẫn tôi cài.',
    [['●Viết tiện ích: 6 tệp'], ['●Đóng gói tien-ich.zip vào kho thau-app'], ['✓Hướng dẫn cài: chrome://extensions ▸ Tải tiện ích đã giải nén']], 'Đề xuất thay đổi #9 · Tiện ích tải hồ sơ');
  P.merge = chat('Prompt tạo bảng tổng và làm sạch dữ liệu', 'l-googlesheets', 'thau-backend',
    'Bối cảnh: mỗi gói có kết quả sẽ có một tệp Danh sách hàng hóa. Tôi cần một bảng tổng để xem thị trường.\n\nViệc cần làm:\n1. 15 phút một lần, gộp mọi tệp Danh sách hàng hóa vào bảng “Kết quả trúng thầu - Tổng hợp”, thêm cột khu vực, tỉnh, chủ đầu tư, số thông báo mời thầu.\n2. Mỗi gói là một nhóm dòng; khi gộp lại gói đó thì thay cả nhóm, không để trùng. Tệp không thay đổi thì bỏ qua.\n3. Làm sạch: thống nhất tên hãng (ví dụ “Hãng A” và “HANG A Co., Ltd” là một hãng), đổi đơn vị hộp sang cái, cộng số lượng ghi kiểu “240, 240”, đánh dấu đơn giá lệch quá 10 lần so với mức thường.\n4. Xếp mỗi mặt hàng vào nhóm sản phẩm theo trang “Từ khoá”; tính thị phần theo hãng, theo nhà thầu và nhu cầu mỗi năm theo thời gian thực hiện hợp đồng.\n5. Mọi quy tắc làm sạch để ở trang riêng để tôi tự sửa được.\n\nCách kiểm tra: gửi tôi đường dẫn bảng tổng và 10 dòng đã làm sạch kèm giải thích.',
    [['●Gộp 312 tệp: 18.402 dòng hàng hóa'], ['●Thống nhất 1.140 tên hãng · đổi đơn vị 86 dòng'], ['✓Đã tạo trang Quy tắc và Từ khoá để bạn sửa']], 'Đề xuất thay đổi #11 · Bảng tổng và làm sạch');
  P.mail = chat('Prompt tạo email báo cáo buổi sáng', 'l-gmail', 'thau-backend',
    'Bối cảnh: nhân viên kinh doanh cần biết tin thầu mới của tỉnh mình mà không phải mở bảng tính.\n\nViệc cần làm:\n1. Tạo trang “Người nhận”: tên, email, các tỉnh phụ trách, nhóm sản phẩm quan tâm.\n2. 7:20 sáng thứ Hai đến thứ Bảy, gửi mỗi người một email gồm 4 phần: kết quả trúng thầu mới, gói đang dự chưa có kết quả, hồ sơ mời thầu mới, kế hoạch lựa chọn nhà thầu mới — chỉ tỉnh và nhóm sản phẩm của người đó.\n3. Mỗi gói ghi chủ đầu tư, tên gói, giá gói, hạn đóng thầu; bấm vào là mở thẳng hồ sơ trên Drive.\n4. Chỉ đưa gói đã đọc được danh mục hàng hóa. Không có tin thì không gửi. Không gửi ngoài giờ làm việc.\n5. Gửi bằng Gmail của tài khoản hệ thống (khoá NOTIFY_SMTP_PASS).\n\nCách kiểm tra: gửi thử email ngày hôm nay cho riêng tôi.',
    [['●Tạo trang Người nhận'], ['●Dựng email 4 phần theo tỉnh, nhóm sản phẩm'], ['✓Đã gửi thử 1 email tới bạn (12 gói)']], 'Đề xuất thay đổi #13 · Email buổi sáng');
  P.app1 = chat('Prompt tạo khung ứng dụng và đăng nhập', 'l-github', 'thau-app',
    'Bối cảnh: nhân viên kinh doanh cần xem thị trường trên máy tính và điện thoại. Kho thau-app là công khai nên không được chứa dữ liệu.\n\nViệc cần làm:\n1. Dựng ứng dụng Tender Result trong kho thau-app, đăng bằng GitHub Pages.\n2. Đăng nhập bằng email công ty: nhập email, nhận mã 6 số qua email, mỗi máy chỉ đăng nhập một lần.\n3. Máy chủ Apps Script mỗi 2 giờ nén dữ liệu đã làm sạch thành một “gói dữ liệu”; ứng dụng chỉ tải gói này sau khi đăng nhập.\n4. Ứng dụng cài được lên điện thoại như một ứng dụng thông thường.\n\nCách kiểm tra: gửi tôi ảnh chụp màn hình đăng nhập và trang đầu trên máy tính và điện thoại.',
    [['●Dựng khung ứng dụng, đăng nhập mã 6 số'], ['●Máy chủ: gói dữ liệu nén, 2 giờ một lần'], ['✓Ảnh chụp máy tính và điện thoại đã đính kèm']], 'Đề xuất thay đổi #14 · Khung Tender Result');
  P.app2 = chat('Prompt tạo 8 màn hình phân tích', 'i-mk', 'thau-app',
    'Bối cảnh: ứng dụng đã có khung và đăng nhập. Giờ cần các màn hình phân tích.\n\nViệc cần làm:\n1. Làm 8 chức năng trên thanh trên cùng: Thị trường sản phẩm, Bản đồ, Tiến độ thầu, Theo dõi gói thầu, Chủ đầu tư, Nhà thầu, Đối thủ, Thông số kỹ thuật.\n2. Mọi màn hình có ô chọn nhóm sản phẩm và khoảng thời gian (từ ngày – đến ngày); đổi ô chọn thì số liệu đổi theo.\n3. Thị trường sản phẩm: dung lượng, thị phần hãng và nhà thầu, phân khúc giá, theo tỉnh. Bản đồ: 34 tỉnh tô màu theo giá trị trúng thầu.\n4. Theo dõi gói thầu: thêm bệnh viện theo dõi, dán số gói để tải ngay, xem tiến trình tải.\n5. Hãng của công ty tôi luôn được tô vàng để dễ so sánh.\n\nCách kiểm tra: gửi tôi ảnh chụp 8 màn hình với dữ liệu thật.',
    [['●Dựng 8 màn hình, bộ lọc dùng chung'], ['●Bản đồ 34 tỉnh, thị phần, phân khúc giá'], ['✓8 ảnh chụp với dữ liệu thật']], 'Đề xuất thay đổi #15 · Tám chức năng');

  /* ---------- 4. Tiện ích Chrome làm việc thế nào ---------- */
  const EXT = [{ t: 'Tiện ích Chrome', steps: [
    { s: W('chrome://extensions', IMG('media/e10.webp', HOT('c', 26, 29.5, 33, 33) + HOT('lu', 2.8, 9.5, 8.6, 4))), a: [['h', 'lu'], ['h', 'c']],
      c: 'Tiện ích được cài trong Chrome của máy văn phòng và hiện thành thẻ “Tải hồ sơ thầu” trong trang <b>chrome://extensions</b>. Với Chrome tiếng Anh, nút “Tải tiện ích đã giải nén” có tên <b>Load unpacked</b>.' },
    { s: W('Tiện ích · Tải hồ sơ thầu', '<div class="office"><img class="pop" alt="" src="media/e11.webp"><div class="ofx"><div class="ofl" data-k="a"><b>Trạng thái</b> · VNeGP Agent đang chạy — tải được mọi tệp</div><div class="ofl" data-k="b"><b>Đang tải</b>: số gói và tên bệnh viện</div><div class="ofl" data-k="c"><b>Tải ngay</b> / <b>Tạm dừng</b> / mở ứng dụng</div></div></div>'),
      a: [['h', 'a'], ['h', 'b'], ['h', 'c']],
      c: 'Bấm biểu tượng tiện ích để xem trạng thái: có VNeGP Agent hay không, đang tải gói nào, tải ngay hoặc tạm dừng.' },
    { s: W('Máy văn phòng', '<div class="pipe"><div class="pn" data-k="a"><svg><use href="#l-googleappsscript"/></svg><b>Máy chủ</b><small>“Gói IB2600604507 cần Chương V”</small></div><span class="pa">→</span><div class="pn" data-k="b"><svg><use href="#l-googlechrome"/></svg><b>Tiện ích</b><small>mở gói trong cửa sổ thu nhỏ</small></div><span class="pa">→</span><div class="pn" data-k="c"><svg style="fill:none;stroke:#b25d00;stroke-width:1.9"><use href="#i-puzzle"/></svg><b>VNeGP Agent</b><small>chạy trên máy này, tải tệp đính kèm</small></div><span class="pa">→</span><div class="pn" data-k="d"><svg><use href="#l-googledrive"/></svg><b>Drive</b><small>đúng thư mục gói</small></div></div>'),
      a: [['h', 'a'], ['h', 'b'], ['h', 'c'], ['h', 'd']],
      c: '<b>Máy chủ</b> giao việc, tiện ích mở gói trên muasamcong, trang muasamcong nhờ <b>VNeGP Agent</b> trên chính máy đó tải tệp, rồi tiện ích gửi tệp về <b>Drive</b>.' }
  ] }];

  /* ---------- 5. Tham quan Tender Result ---------- */
  const T = (t, ic, img, steps) => ({ t: t, ic: ic, img: img, steps: steps.map(s => ({ r: s[1], c: s[0] })) });
  const TOUR = [
    T('Thị trường sản phẩm', 'i-mk', 'media/e12.webp', [
      ['<b>Thị trường sản phẩm</b>. Một nhóm hàng được mua bao nhiêu, của hãng nào, ở đâu — tính từ kết quả trúng thầu công khai.'],
      ['Thanh trên cùng có <b>8 chức năng</b>. Bấm để chuyển màn hình.', [0, 5, 82, 7]],
      ['Chọn <b>nhóm sản phẩm</b> và <b>khoảng thời gian</b>. Mọi số liệu bên dưới đổi theo.', [16, 15, 52, 6]],
      ['Danh sách nhóm sản phẩm, kèm tổng giá trị trúng thầu từng nhóm.', [0, 22, 20, 34]],
      ['<b>Dung lượng thị trường</b>. Tổng giá trị trúng thầu, số gói, số chủ đầu tư, số mặt hàng, so với năm trước.', [0, 56, 20, 26]],
      ['Giá trị trúng thầu <b>theo tháng</b>: thấy mùa mua sắm của bệnh viện.', [21, 22, 42, 21]],
      ['<b>Thị phần hãng</b>. Mỗi hãng chiếm bao nhiêu phần trăm giá trị. Hãng của bạn được tô vàng.', [21, 43, 42, 28]],
      ['<b>Phân khúc giá</b>. Đơn giá trúng thấp nhất, mức phổ biến và cao nhất — tham khảo khi định giá dự thầu.', [21, 71, 42, 13]],
      ['<b>Theo tỉnh</b>. Tỉnh mua nhiều nhất. Bấm vào tỉnh để xem chi tiết.', [63, 22, 37, 40]],
      ['<b>Nhà thầu trúng nhiều nhất</b>. Các công ty đang bán nhóm hàng này cho bệnh viện.', [63, 62, 37, 24]]]),
    T('Bản đồ', 'i-map', 'media/e13.webp', [
      ['<b>Bản đồ</b>. Nhìn toàn quốc, tỉnh nào mua nhiều, ai đang bán ở đó.'],
      ['Chọn tô màu theo <b>giá trị trúng</b>, <b>số gói</b> hoặc <b>gói đang mời thầu</b>.', [46, 15, 22, 5]],
      ['Tỉnh màu đậm là nơi mua nhiều. Bấm vào tỉnh để xem.', [0, 22, 25, 74]],
      ['<b>Xếp hạng tỉnh</b> theo giá trị và số gói.', [25, 22, 38, 50]],
      ['Tỉnh đang chọn: tổng giá trị trúng thầu và số gói.', [64, 22, 36, 14]],
      ['<b>Chủ đầu tư mua nhiều nhất</b> trong tỉnh.', [64, 35, 36, 18]],
      ['<b>Hãng dẫn đầu</b> tại tỉnh; hãng của bạn tô vàng.', [64, 54, 36, 13]],
      ['<b>Gói đang mời thầu</b>, kèm số ngày còn lại trước khi đóng thầu.', [64, 67, 36, 15]]]),
    T('Tiến độ thầu', 'i-flow', 'media/e14.webp', [
      ['<b>Tiến độ thầu</b>. Mỗi gói đi qua 4 bước, từ kế hoạch đến kết quả.'],
      ['<b>Cảnh báo</b>. Gói sắp đóng thầu có hàng thuộc nhóm bạn theo dõi.', [0, 11, 100, 5]],
      ['Xem tất cả hoặc chỉ <b>bệnh viện bạn theo dõi</b>.', [50, 15, 17, 6]],
      ['<b>Kế hoạch lựa chọn nhà thầu</b>. Bệnh viện dự kiến mua gì, khi nào.', [0, 23, 25, 62]],
      ['<b>Đang mời thầu</b>. Hạn đóng thầu; số dòng hàng trong hồ sơ mời thầu khớp nhóm của bạn.', [25, 23, 25, 62]],
      ['<b>Đã mở thầu</b>. Số nhà thầu tham dự, thứ hạng giá của bạn.', [50, 23, 25, 62]],
      ['<b>Có kết quả</b>. Nhà thầu trúng, giá trúng. Bấm vào gói để xem hồ sơ.', [75, 23, 25, 62]]]),
    T('Theo dõi gói thầu', 'i-down', 'media/e15.webp', [
      ['<b>Theo dõi gói thầu</b>. Chọn bệnh viện cần theo dõi; hệ thống tự tải hồ sơ về Google Drive.'],
      ['Các thẻ phụ: tài liệu đã tải, hàng hóa, từ khoá, độ phủ dữ liệu.', [0, 20, 100, 6]],
      ['<b>Trạng thái máy tải</b>. Tiện ích Chrome đang bật, VNeGP Agent đang chạy.', [5, 28, 90, 5]],
      ['Bốn con số: bệnh viện theo dõi, tin mới 7 ngày, gói đã có hồ sơ, gói đang chờ tải.', [0, 35, 100, 8]],
      ['Danh sách <b>bệnh viện đang theo dõi</b>. Bấm <b>Thêm</b> để thêm bệnh viện và chọn loại tin.', [0, 44, 25, 27]],
      ['<b>Tiến trình tải</b>. Gói nào đang chờ, đang tải, đã lên Drive.', [25, 44, 75, 34]],
      ['<b>Tải ngay</b>. Dán một hoặc nhiều số gói (bắt đầu bằng IB hoặc PL), bấm Tải ngay.', [26, 77, 72, 13]]]),
    T('Chủ đầu tư', 'i-inv', 'media/e16.webp', [
      ['<b>Chủ đầu tư</b>. Một bệnh viện mua gì, của hãng nào, qua các năm.'],
      ['Chọn bệnh viện, khoảng năm; xem <b>cả hợp đồng</b> hoặc <b>trung bình mỗi năm</b>.', [10, 14, 56, 6]],
      ['Tổng giá trị trúng thầu và số gói.', [0, 22, 50, 13]],
      ['<b>Hãng trúng qua các năm</b> theo từng nhóm sản phẩm: thấy bệnh viện đổi hãng lúc nào.', [0, 33, 50, 25]],
      ['<b>Hãng có giá trị trúng lớn nhất</b> tại bệnh viện.', [0, 57, 50, 20]],
      ['<b>Gói gần đây</b>. Ngày có kết quả, giá trị, nhà thầu trúng, số nhà thầu tham dự.', [50, 22, 50, 30]],
      ['<b>Mặt hàng mua nhiều nhất</b>. Số lượng, đơn giá, tháng.', [50, 53, 50, 30]]]),
    T('Nhà thầu', 'i-win', 'media/e17.webp', [
      ['<b>Nhà thầu</b>. Các công ty đang trúng thầu, họ bán hàng của hãng nào, ở đâu.'],
      ['Tìm nhà thầu theo tên; chọn năm; xếp theo giá trị hoặc số gói.', [8, 15, 32, 5]],
      ['<b>Bảng xếp hạng</b> nhà thầu. Bấm một dòng để xem hồ sơ.', [0, 22, 23, 46]],
      ['<b>Hồ sơ nhà thầu</b>. Giá trị trúng, số gói, số chủ đầu tư, số tỉnh.', [23, 22, 57, 10]],
      ['Giá trị trúng <b>theo từng năm</b>.', [23, 31, 57, 15]],
      ['<b>Hãng</b> mà nhà thầu này phân phối.', [23, 45, 57, 11]],
      ['Các <b>gói trúng gần đây</b>.', [23, 57, 57, 23]],
      ['<b>Bản đồ địa bàn</b> hoạt động.', [79, 22, 21, 68]]]),
    T('Đối thủ', 'i-star', 'media/e18.webp', [
      ['<b>Đối thủ</b>. So sánh một hãng với hãng của bạn; bot tự nghiên cứu khi bạn bấm Cập nhật.'],
      ['Chọn hãng đối thủ và khoảng năm.', [7, 15, 25, 5]],
      ['<b>Thị phần theo năm</b>. Hãng đối thủ và hãng của bạn.', [0, 22, 46, 32]],
      ['<b>Điểm chính</b>. Nơi đối thủ thay bạn, lý do trượt.', [0, 53, 46, 13]],
      ['<b>Tỉnh mua nhiều nhất</b> hàng của đối thủ.', [0, 65, 46, 20]],
      ['<b>Cập nhật nghiên cứu</b>. Bot chạy nền (dùng Claude API, có phí). <b>Tải Excel</b>: lấy toàn bộ bảng.', [76, 14, 24, 6]],
      ['Bot làm lần lượt: đọc kết quả trúng thầu, mở trang hãng, tải catalogue, tra chứng nhận, đọc hồ sơ mời thầu, dựng bảng so sánh.', [47, 22, 26, 60]],
      ['Kết quả có <b>đường dẫn nguồn</b> để kiểm tra lại.', [73, 22, 27, 57]]]),
    T('Thông số kỹ thuật', 'i-spec', 'media/e19.webp', [
      ['<b>Thông số kỹ thuật</b>. Thông số của bạn so với từng hãng đã trúng thầu.'],
      ['Chọn nhóm sản phẩm, năm; xem bảng so sánh hoặc từng hãng.', [14, 15, 38, 5]],
      ['Mỗi dòng là một <b>yêu cầu kỹ thuật</b> thường gặp trong hồ sơ mời thầu; mỗi cột là một hãng.', [0, 22, 100, 37]],
      ['Cột <b>hãng của bạn</b>.', [22, 22, 10, 37]],
      ['Ô đỏ: hãng đó <b>không đáp ứng</b> — lợi thế của bạn khi bệnh viện yêu cầu thông số này.', [0, 49, 100, 9]],
      ['Đếm <b>số hãng không đáp ứng</b> từng yêu cầu.', [83, 22, 17, 37]]])
  ];
  return { INTRO, ARCH, P, EXT, TOUR };
})();

/* Hình bot, nhãn nơi chạy, sơ đồ dữ liệu chạy, máy văn phòng bật */
const AUTO = (function () {
  const { W, IMG, HOT, REPO, SHEET, DRIVE } = KIT;
  const icon = (n, c) => n.indexOf('l-') === 0 ? '<svg><use href="#' + n + '"/></svg>' : '<svg style="fill:none;stroke:' + (c || '#2C4A5E') + ';stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"><use href="#' + n + '"/></svg>';
  /* nhãn nơi chạy */
  const WH = {
    gh: ['i-cloud', 'Máy chủ GitHub', 'tự động theo lịch', 'c'],
    gg: ['i-cloud', 'Máy chủ Google', 'tự động', 'c'],
    gp: ['i-cloud', 'GitHub Pages', 'mở được 24/7', 'c'],
    pc: ['i-pc', 'Máy văn phòng', 'khi máy bật, mở Chrome', 'o']
  };
  const badge = k => { const w = WH[k]; return '<div class="wh wh-' + w[3] + '">' + icon(w[0], w[3] === 'o' ? '#b25d00' : '#0f7a5a') + '<span><b>' + w[1] + '</b><small>' + w[2] + '</small></span></div>'; };

  /* màn mở đầu có con bot */
  const BOT = (title, sub, chips) => '<div class="botw"><svg class="botfig"><use href="#bot-fig"/></svg><div class="bott"><div class="botk">TỰ ĐỘNG</div><div class="botn">' + title + '</div><div class="bots">' + sub + '</div>' +
    '<div class="botc">' + (chips || []).map((c, i) => '<span class="bchip hid ' + c[0] + '" data-k="c' + i + '">' + icon(c[0] === 'o' ? 'i-pc' : 'i-cloud', c[0] === 'o' ? '#b25d00' : '#0f7a5a') + c[1] + '</span>').join('') + '</div></div></div>';
  const CH = [['c', 'Bot tự tải thông báo mời thầu, biên bản mở thầu, kết quả trúng thầu'], ['c', 'Google tự ghi bảng tính, lưu Drive, gộp dữ liệu'], ['o', 'Máy văn phòng tải hồ sơ mời thầu, quyết định phê duyệt']];

  /* sơ đồ dữ liệu chạy */
  const N = {
    ga: [150, 150, 'l-githubactions', 'Bot', 'trên máy chủ GitHub'],
    ms: [470, 150, 'i-globe', 'muasamcong', 'trang đấu thầu quốc gia'],
    as: [470, 305, 'l-googleappsscript', 'Apps Script', 'máy chủ Google'],
    sd: [150, 305, 'l-googlesheets', 'Sheets · Drive', 'bảng tính, hồ sơ'],
    gm: [150, 455, 'l-gmail', 'Gmail hệ thống', 'gửi email'],
    tr: [470, 455, 'i-mk', 'Tender Result', 'trên GitHub Pages'],
    pc: [800, 150, 'l-googlechrome', 'Máy văn phòng', 'Chrome + VNeGP Agent'],
    ph: [800, 445, 'i-phone', 'Nhân viên', 'điện thoại, máy tính']
  };
  const L = {
    L1: ['ms', 'ga', 'thông báo, biên bản, kết quả', 0, -14],
    L2: ['ga', 'as', 'gửi dữ liệu về', -40, -6],
    L3: ['as', 'sd', 'ghi bảng, lưu tệp', 0, -14],
    L4: ['ms', 'pc', 'hồ sơ mời thầu, quyết định', 0, -14],
    L5: ['pc', 'as', 'gửi về máy chủ', 42, 4],
    L6: ['sd', 'gm', 'bot email đọc dữ liệu', -78, 0],
    L7: ['gm', 'ph', 'email 7:20', 0, 26, [470, 540]],
    L8: ['sd', 'tr', 'gói dữ liệu, 2 giờ/lần', -40, 18],
    L9: ['tr', 'ph', 'mở ứng dụng', 0, -14]
  };
  const ROUTE = (on, hi, title) => {
    on = on || Object.keys(L); hi = hi || Object.keys(N);
    let svg = '<svg class="rsvg" viewBox="0 0 960 540">';
    Object.keys(L).forEach(id => {
      const l = L[id], a = N[l[0]], b = N[l[1]], act = on.indexOf(id) >= 0, off = id === 'L4' || id === 'L5';
      const d = l[5] ? 'M' + a[0] + ' ' + a[1] + ' Q' + l[5][0] + ' ' + l[5][1] + ' ' + b[0] + ' ' + b[1] : 'M' + a[0] + ' ' + a[1] + ' L' + b[0] + ' ' + b[1];
      const mx = l[5] ? (a[0] + 2 * l[5][0] + b[0]) / 4 : (a[0] + b[0]) / 2, my = l[5] ? (a[1] + 2 * l[5][1] + b[1]) / 4 : (a[1] + b[1]) / 2;
      svg += '<path d="' + d + '" class="rl' + (act ? ' on' : '') + (off ? ' of' : '') + '"/>';
      if (act) for (let k = 0; k < 3; k++) svg += '<circle r="7" class="pk' + (off ? ' of' : '') + '"><animateMotion dur="2.4s" begin="' + (k * 0.8) + 's" repeatCount="indefinite" path="' + d + '"/></circle>';
      if (act) svg += '<text x="' + (mx + l[3]) + '" y="' + (my + l[4]) + '" class="rt2">' + l[2] + '</text>';
    });
    svg += '</svg>';
    const nodes = Object.keys(N).map(id => { const n = N[id]; return '<div class="rn' + (hi.indexOf(id) >= 0 ? ' on' : '') + '" data-k="n-' + id + '" style="left:' + n[0] + 'px;top:' + n[1] + 'px">' + icon(n[2], '#0b5d8f') + '<b>' + n[3] + '</b><small>' + n[4] + '</small></div>'; }).join('');
    return '<div class="route">' + (title ? '<div class="rtitle">' + title + '</div>' : '') +
      '<div class="rz c" style="left:18px;top:62px;width:612px;height:462px"><span>TỰ ĐỘNG · chạy liên tục</span></div>' +
      '<div class="rz o" style="left:650px;top:62px;width:294px;height:190px"><span>MÁY VĂN PHÒNG · khi bật, mở Chrome</span></div>' +
      '<div class="rz u" style="left:650px;top:334px;width:294px;height:190px"><span>NHÂN VIÊN</span></div>' + svg + nodes + '</div>';
  };

  /* vì sao tự chạy được */
  const WHY = '<div class="why3"><div class="wt">Vì sao hệ thống tự chạy được</div>' +
    '<div class="wc hid" data-k="w0">' + icon('l-githubactions') + '<b>Lịch hẹn giờ trên GitHub</b><span>Lịch chạy bot được lưu trong kho mã. Đến giờ, GitHub tự cấp một máy chủ, chạy bot, xong tự tắt.</span></div>' +
    '<div class="wc hid" data-k="w1">' + icon('l-googleappsscript') + '<b>Trình kích hoạt của Google</b><span>Apps Script có hẹn giờ riêng (ví dụ gộp dữ liệu 15 phút một lần), chạy ngay trên máy chủ Google bằng tài khoản hệ thống.</span></div>' +
    '<div class="wc o hid" data-k="w2">' + icon('i-pc', '#b25d00') + '<b>Hồ sơ mời thầu và quyết định phê duyệt cần máy văn phòng</b><span>Đây là tệp chủ đầu tư đính kèm; muasamcong chỉ cho tải loại tệp này qua VNeGP Agent cài trên máy Windows. Máy tắt thì việc này chờ lần bật sau.</span></div></div>';

  /* máy văn phòng được bật */
  const BOOT = '<div class="pcw"><div class="mon"><div class="moff" data-k="off"><span class="pw">⏻</span></div>' +
    '<div class="desk hid" data-k="desk"><div class="tbar2"><span class="win">⊞</span><span class="tchr">' + icon('l-googlechrome') + '</span></div>' +
    '<div class="chw hid" data-k="chr"><div class="mbar"><i></i><i></i><i></i><span class="murl">Chrome</span><span class="exb hid" data-k="ex">' + icon('i-down', '#fff') + '</span></div><div class="chb"><div class="expop hid" data-k="pop"><b>Tải hồ sơ thầu</b><span>● Đã kết nối · đang chờ việc</span><span>● VNeGP Agent đang chạy</span></div></div></div></div></div>' +
    '<div class="stand"></div><span class="pbtn" data-k="pb">⏻ Bật máy</span></div>';

  /* video giới thiệu */
  const F = FLOWS.INTRO[0].steps; // các khung cũ theo thứ tự
  const intro = [
    { s: BOT('Hệ thống chạy tự động', 'Từ 6 giờ sáng, các bot tự chạy theo lịch đã hẹn.', CH), a: [['s', 'c0'], ['s', 'c1'], ['s', 'c2']], d: 3200,
      c: 'Các bước dưới đây đều do <b>bot</b> tự thực hiện. Phần lớn chạy <b>tự động</b> trên máy chủ của GitHub và Google; riêng hồ sơ mời thầu và quyết định phê duyệt chỉ tải được khi máy văn phòng bật.' },
    { s: ROUTE(null, null, 'Dữ liệu chạy từ đâu về đâu'), a: [], d: 5200,
      c: 'Dữ liệu đi từ <b>muasamcong</b> về <b>Google</b>, rồi tới <b>ứng dụng</b> và <b>email</b>. Bot trong khung xanh tự tải <b>thông báo mời thầu, biên bản mở thầu, danh sách nhà thầu, kết quả trúng thầu</b>. Máy văn phòng trong khung cam tải <b>hồ sơ mời thầu và quyết định phê duyệt</b>, vì đây là tệp chủ đầu tư đính kèm, muasamcong chỉ cho tải qua VNeGP Agent.' },
    { s: WHY, a: [['s', 'w0'], ['w', 400], ['s', 'w1'], ['w', 400], ['s', 'w2']], d: 4200,
      c: 'Hệ thống tự chạy được nhờ <b>lịch hẹn giờ</b>: đến giờ, GitHub và Google tự bật máy chủ của họ để chạy bot. Máy văn phòng chỉ cần để tải hồ sơ mời thầu và quyết định phê duyệt.' },
    Object.assign({}, F[0], { w: 'gh' }),
    Object.assign({}, F[1], { w: 'gh', bot: 1 }),
    Object.assign({}, F[2], { w: 'gh', bot: 1 }),
    Object.assign({}, F[3], { w: 'gg', c: 'Bot gửi gói mới về <b>máy chủ Google</b> (Apps Script). Máy chủ ghi thành dòng mới trong bảng tính, kèm nguồn “Bot quét”. Gói đã có thì bỏ qua.' }),
    Object.assign({}, F[4], { w: 'gh', bot: 1 }),
    Object.assign({}, F[5], { w: 'gh', bot: 1 }),
    Object.assign({}, F[6], { w: 'gh', bot: 1 }),
    Object.assign({}, F[7], { w: 'gg' }),
    { s: W('Máy văn phòng', BOOT), w: 'pc', a: [['c', 'pb'], ['x', 'off'], ['s', 'desk'], ['w', 500], ['c', 'tchr'], ['s', 'chr'], ['w', 400], ['s', 'ex'], ['s', 'pop']], d: 2600,
      c: '<b>8 giờ 30</b>, nhân viên bật máy văn phòng và mở Chrome. <b>Tiện ích tự khởi động</b>, tự kết nối với máy chủ; không cần thao tác gì thêm.' },
    Object.assign({}, F[8], { w: 'pc', bot: 1 }),
    Object.assign({}, F[9], { w: 'gg', c: 'Mỗi 15 phút, <b>máy chủ Google tự gộp</b> mọi danh sách hàng hóa vào một bảng tổng (thêm tỉnh, chủ đầu tư, số gói), rồi làm sạch: thống nhất tên hãng, đổi đơn vị, xếp nhóm sản phẩm.' }),
    { s: ROUTE(['L6', 'L7'], ['sd', 'gm', 'ph'], 'Email buổi sáng'), w: 'gh', a: [], d: 4200,
      c: '<b>7 giờ 20</b>, bot email chạy trên <b>máy chủ GitHub</b>: đọc dữ liệu mới trong bảng tính, lọc theo tỉnh của từng người, gửi qua Gmail của hệ thống.' },
    Object.assign({}, F[10], { w: 'gh' }),
    Object.assign({}, F[11], { w: 'gp' })
  ];

  /* sơ đồ từng luồng */
  const R1 = [{ t: 'Luồng 1', steps: [
    { s: BOT('Luồng 1 · Thu thập dữ liệu', 'Bot tìm gói và tải hồ sơ theo giờ hẹn.', [CH[0], CH[1], CH[2]]), a: [['s', 'c0'], ['s', 'c1'], ['s', 'c2']], d: 2800,
      c: 'Luồng này gồm 3 việc: <b>tìm gói</b> mới, <b>tải hồ sơ</b>, <b>gộp và làm sạch</b> dữ liệu.' },
    { s: ROUTE(['L1', 'L2', 'L3'], ['ms', 'ga', 'as', 'sd'], 'Tìm gói và tải hồ sơ'), w: 'gh', a: [], d: 5200,
      c: 'Lúc 6:00 và 12:30, bot trên <b>máy chủ GitHub</b> vào muasamcong tìm gói mới; cứ 5 phút một lần, bot tải hồ sơ của các gói này. Dữ liệu được gửi về <b>máy chủ Google</b> để ghi vào bảng tính và lưu vào Drive.' },
    { s: W('Máy văn phòng', BOOT), w: 'pc', a: [['c', 'pb'], ['x', 'off'], ['s', 'desk'], ['w', 400], ['c', 'tchr'], ['s', 'chr'], ['s', 'ex'], ['s', 'pop']], d: 2400,
      c: 'Riêng <b>hồ sơ mời thầu và quyết định phê duyệt</b> cần máy văn phòng <b>bật</b> và <b>mở Chrome</b>. Tiện ích tự khởi động cùng Chrome.' },
    { s: ROUTE(['L4', 'L5'], ['ms', 'pc', 'as'], 'Tải hồ sơ mời thầu, quyết định'), w: 'pc', a: [], d: 5200,
      c: 'Tiện ích nhận việc từ máy chủ, mở gói trên muasamcong, nhờ <b>VNeGP Agent</b> tải hồ sơ mời thầu, quyết định phê duyệt, rồi gửi về máy chủ Google. <b>Máy tắt</b> thì việc này chờ lần bật sau; mọi việc khác vẫn chạy.' },
    { s: ROUTE(['L3'], ['as', 'sd'], 'Gộp và làm sạch'), w: 'gg', a: [], d: 4200,
      c: '15 phút một lần, <b>máy chủ Google</b> tự gộp các danh sách hàng hóa và làm sạch dữ liệu trong bảng tính.' }
  ] }];
  const R2 = [{ t: 'Luồng 2', steps: [
    { s: BOT('Luồng 2 · Email báo cáo', '7 giờ 20 sáng, thứ Hai đến thứ Bảy.', [['c', 'Tự động trên GitHub, 7:20 mỗi sáng'], ['c', 'Gửi qua Gmail của tài khoản hệ thống']]), a: [['s', 'c0'], ['s', 'c1']], d: 2600,
      c: 'Bot email tự chạy mỗi sáng, không cần ai bấm gửi.' },
    { s: ROUTE(['L6', 'L7'], ['sd', 'gm', 'ph'], 'Email buổi sáng'), w: 'gh', a: [], d: 5200,
      c: 'Bot đọc dữ liệu mới trong bảng tính, lọc theo tỉnh và nhóm sản phẩm của từng người, gửi qua <b>Gmail hệ thống</b> tới điện thoại, máy tính của nhân viên.' },
    Object.assign({}, F[10], { w: 'gh', c: 'Mỗi người nhận một email riêng. Bấm vào gói là mở thẳng hồ sơ trên Drive. Không có tin thì không gửi.' })
  ] }];
  const R3 = [{ t: 'Luồng 3', steps: [
    { s: BOT('Luồng 3 · Ứng dụng Tender Result', 'Dữ liệu tự cập nhật 2 giờ một lần.', [['c', 'Gói dữ liệu: máy chủ Google tự dựng'], ['c', 'Ứng dụng: GitHub Pages, mở được 24/7']]), a: [['s', 'c0'], ['s', 'c1']], d: 2600,
      c: 'Ứng dụng chạy trên GitHub Pages, dữ liệu tự cập nhật.' },
    { s: ROUTE(['L8', 'L9'], ['sd', 'tr', 'ph'], 'Ứng dụng nhận dữ liệu'), w: 'gg', a: [], d: 5200,
      c: '2 giờ một lần, máy chủ Google nén dữ liệu đã làm sạch thành <b>gói dữ liệu</b>. Khi nhân viên mở ứng dụng và đăng nhập, ứng dụng tải gói này về.' },
    Object.assign({}, F[11], { w: 'gp' })
  ] }];
  return { badge, intro, R1, R2, R3, BOOT };
})();
FLOWS.INTRO[0].steps = AUTO.intro;
FLOWS.EXT[0].steps.unshift({ s: KIT.W('Máy văn phòng', AUTO.BOOT), w: 'pc', a: [['c', 'pb'], ['x', 'off'], ['s', 'desk'], ['w', 400], ['c', 'tchr'], ['s', 'chr'], ['s', 'ex'], ['s', 'pop']], d: 2400,
  c: 'Khi máy văn phòng bật và Chrome mở, tiện ích <b>tự khởi động</b> và kết nối với máy chủ.' });
FLOWS.EXT[0].steps.forEach(s => { if (!s.w) s.w = 'pc'; });

/* ---------- hiệu quả: số liệu tăng dần (ví dụ 40 bệnh viện) ---------- */
(function () {
  const { W } = KIT;
  const C = (k, n, label, sub, ic) => '<div class="kc"><svg class="kci"><use href="#' + ic + '"/></svg><b class="kn" data-k="' + k + '" data-n="' + n + '">0</b><span>' + label + '</span><small>' + sub + '</small></div>';
  const DAY = '<div class="gain"><div class="gt">Khối lượng xử lý mỗi ngày <small>ví dụ: theo dõi 40 bệnh viện</small></div><div class="kgrid">' +
    C('k0', 40, 'bệnh viện được quét', 'lúc 6:00 và 12:30', 'i-inv') + C('k1', 1300, 'gói được kiểm tra', 'đọc từ muasamcong', 'i-search') + C('k2', 35, 'gói mới', 'ghi vào bảng tính', 'i-plus') +
    C('k3', 140, 'tệp hồ sơ tải về', 'lưu đúng thư mục Drive', 'i-file') + C('k4', 2400, 'dòng hàng hóa được gộp', 'đã làm sạch, xếp nhóm', 'i-merge') + C('k5', 12, 'email gửi đi', 'mỗi người đúng tỉnh mình', 'i-mail') + '</div></div>';
  const bar = (k, lb, h, w, cls) => '<div class="br"><span class="bl">' + lb + '</span><div class="bt"><i class="bf ' + cls + '" data-k="' + k + '" style="--w:' + w + '%"></i></div><b>' + h + '</b></div>';
  const TIME = '<div class="gain"><div class="gt">Thời gian nhân viên phải bỏ ra mỗi ngày</div><div class="cmp">' +
    '<div class="cg"><div class="ch2">Làm thủ công</div>' + bar('b0', 'Tìm gói ở 40 bệnh viện', '2 giờ', 24, 'm') + bar('b1', 'Tải hồ sơ 35 gói', '3,5 giờ', 41, 'm') + bar('b2', 'Gộp, làm sạch số liệu', '2 giờ', 24, 'm') + bar('b3', 'Soạn, gửi email cho nhóm', '1 giờ', 12, 'm') +
    '<div class="tot">Tổng: <b>khoảng 8,5 giờ / ngày</b></div></div>' +
    '<div class="cg a"><div class="ch2">Hệ thống tự động</div>' + bar('b4', 'Bot tự thực hiện', 'không mất thời gian', 2, 'a') +
    '<div class="tot a hid" data-k="ok">Xong <b>trước 7:20</b> mỗi sáng · nhân viên chỉ đọc email</div></div></div></div>';
  const MON = '<div class="gain"><div class="gt">Một tháng (26 ngày làm việc)</div><div class="kgrid k3">' +
    C('m0', 220, 'giờ công tiết kiệm', 'tương đương hơn 1 người làm cả tháng', 'i-clock') + C('m1', 3600, 'tệp hồ sơ trên Drive', 'tra lại bất cứ lúc nào', 'i-file') + C('m2', 60000, 'dòng hàng hóa trúng thầu', 'nền cho phân tích thị trường', 'i-sheet') + '</div></div>';
  const GAIN = [{ t: 'Hiệu quả', steps: [
    { s: W('Bảng theo dõi', DAY), w: 'gh', a: [['n', 'k0'], ['n', 'k1'], ['n', 'k2'], ['n', 'k3'], ['n', 'k4'], ['n', 'k5']], d: 3200,
      c: 'Ví dụ với 40 bệnh viện: mỗi ngày bot kiểm tra khoảng <b>1.300 gói</b>, tìm ra khoảng <b>35 gói mới</b>, tải <b>140 tệp</b> hồ sơ và gộp <b>2.400 dòng</b> hàng hóa trúng thầu.' },
    { s: W('So sánh', TIME), a: [['g', 'b0'], ['g', 'b1'], ['g', 'b2'], ['g', 'b3'], ['g', 'b4'], ['s', 'ok']], d: 3600,
      c: 'Nếu làm thủ công, khối lượng này mất <b>khoảng 8,5 giờ mỗi ngày</b>. Với hệ thống, mọi việc hoàn tất trước 7 giờ 20 mà nhân viên <b>không phải làm thêm bước nào</b>.' },
    { s: W('Một tháng', MON), w: 'gh', a: [['n', 'm0'], ['n', 'm1'], ['n', 'm2']], d: 3600,
      c: 'Sau một tháng: khoảng <b>220 giờ công</b> được giải phóng, <b>3.600 tệp</b> hồ sơ và <b>60.000 dòng</b> hàng hóa sẵn sàng để phân tích.' }
  ] }];
  AUTO.GAIN = GAIN;
  AUTO.intro.splice(AUTO.intro.length - 1, 0, GAIN[0].steps[0], GAIN[0].steps[1]);
  AUTO.R1[0].steps.push(Object.assign({}, GAIN[0].steps[0], { c: 'Ví dụ với 40 bệnh viện, mỗi ngày luồng này kiểm tra khoảng <b>1.300 gói</b>, tìm ra <b>35 gói mới</b>, tải <b>140 tệp</b> và gộp <b>2.400 dòng</b> hàng hóa.' }));
})();

/* Khoanh vùng nhóm hàng của công ty */
const SCOPE = (function () {
  const { W, CL, SHEET } = KIT;
  const KW = SHEET('Dữ liệu thầu', ['Nhóm sản phẩm', 'Từ khoá', 'Theo dõi', 'Gói tìm thấy'], 'Từ khoá', ['Nhóm sản phẩm', 'Từ khoá', 'Từ loại trừ', 'Ví dụ dòng hàng khớp'],
    [['Găng tay y tế', 'găng tay, gang tay, glove', 'găng tay lò, găng tay hàn', 'Găng tay phẫu thuật tiệt trùng số 7'],
     ['Bơm kim tiêm', 'bơm tiêm, bơm kim tiêm, syringe', 'bơm tiêm điện, máy bơm', 'Bơm tiêm nhựa 5 ml dùng một lần'],
     ['Dây truyền dịch', 'dây truyền dịch, bộ truyền dịch, infusion set', 'máy truyền dịch', 'Bộ dây truyền dịch 20 giọt/ml'],
     ['Băng, gạc', 'băng, gạc, gauze', 'băng tần, băng ghi hình', 'Gạc phẫu thuật 10 × 10 cm 8 lớp']], 0);
  const TEST = '<div class="gain"><div class="gt">Chạy thử bộ từ khoá <small>10 bệnh viện · kết quả trúng thầu 3 tháng gần nhất</small></div>' +
    '<div class="kgrid k3" style="margin-top:6px"><div class="kc"><b class="kn" data-k="t0" data-n="2418">0</b><span>dòng hàng hóa đã rà</span><small>đọc từ danh sách hàng hóa trúng thầu</small></div>' +
    '<div class="kc"><b class="kn" data-k="t1" data-n="312">0</b><span>dòng khớp nhóm hàng của bạn</span><small>đưa vào thống kê, email</small></div>' +
    '<div class="kc"><b class="kn" data-k="t2" data-n="18">0</b><span>dòng cần bạn xem lại</span><small>khớp từ khoá nhưng có thể nhầm</small></div></div>' +
    '<table class="mt"><tr><th>Dòng hàng</th><th>Nhóm</th><th>Kết quả</th></tr>' +
    '<tr><td>Găng tay khám nitrile không bột cỡ M</td><td>Găng tay y tế</td><td class="y">✓ khớp</td></tr>' +
    '<tr><td>Bơm tiêm điện 1 kênh</td><td>—</td><td class="n">✗ bị loại (từ loại trừ “bơm tiêm điện”)</td></tr>' +
    '<tr><td>Băng dính lụa 2,5 cm</td><td>Băng, gạc</td><td class="q">? cần xem lại</td></tr></table></div>';
  const HOSP = '<div class="gain"><div class="gt">Gợi ý bệnh viện nên theo dõi <small>mua nhiều nhóm hàng của bạn trong 12 tháng</small></div>' +
    '<table class="mt big"><tr><th>Chủ đầu tư</th><th>Tỉnh</th><th>Số gói</th><th>Giá trị trúng thầu</th><th></th></tr>' +
    [['Bệnh viện đa khoa tỉnh A', 'Hà Nội', 14, '9,2 tỷ đ'], ['Bệnh viện Nhi B', 'TP Hồ Chí Minh', 11, '7,8 tỷ đ'], ['Trung tâm y tế huyện C', 'Nghệ An', 9, '3,1 tỷ đ'], ['Bệnh viện Sản D', 'Cần Thơ', 8, '2,6 tỷ đ']]
      .map((r, i) => '<tr><td>' + r[0] + '</td><td>' + r[1] + '</td><td>' + r[2] + '</td><td>' + r[3] + '</td><td><span class="btn g sm" data-k="h' + i + '">＋ Theo dõi</span></td></tr>').join('') + '</table>' +
    '<div class="okbar hid" data-k="ok">Đã thêm 4 bệnh viện vào trang Theo dõi · bot quét từ 6:00 sáng mai</div></div>';

  const PB = 'Bối cảnh: công ty tôi bán vật tư tiêu hao: găng tay y tế, bơm kim tiêm, dây truyền dịch, băng gạc. Tôi chưa có danh sách từ khoá hay dữ liệu trúng thầu cũ.\n\nViệc cần làm:\n1. Đề xuất các nhóm sản phẩm cho đúng hàng công ty bán.\n2. Mỗi nhóm: liệt kê từ khoá thường gặp trong hồ sơ thầu (cách viết khác, viết không dấu, tên tiếng Anh, tên viết tắt) và từ loại trừ (để không nhận nhầm, ví dụ “bơm tiêm điện” là máy, không phải vật tư).\n3. Ghi vào 2 trang “Nhóm sản phẩm” và “Từ khoá” của bảng tính, mỗi dòng kèm một ví dụ tên hàng khớp.\n4. Chạy thử trên danh sách hàng hóa trúng thầu 3 tháng gần nhất của 10 bệnh viện lớn: báo số dòng khớp, số dòng cần tôi xem lại, kèm 20 dòng mẫu.\n\nCách kiểm tra: tôi đọc 20 dòng mẫu; dòng nào sai tôi sửa trực tiếp trang Từ khoá rồi nhờ bạn chạy thử lại.';
  const PA = 'Bối cảnh: công ty tôi đã có danh mục sản phẩm đang bán (tệp “Danh muc san pham.xlsx”, cột Tên hàng, Mã, Nhóm) và kết quả trúng thầu cũ của công ty (tệp “Trung thau 2025.xlsx”).\n\nViệc cần làm:\n1. Đọc 2 tệp, gom thành các nhóm sản phẩm.\n2. Từ tên hàng trong kết quả trúng thầu cũ, rút ra từ khoá mà bệnh viện hay dùng cho từng nhóm (thường khác tên trong danh mục của công ty), thêm từ loại trừ.\n3. Ghi vào trang “Nhóm sản phẩm” và “Từ khoá”.\n4. Chạy thử như trên và báo kết quả.\n\nCách kiểm tra: ít nhất 95% dòng trong kết quả trúng thầu cũ của công ty phải được xếp đúng nhóm.';
  const PH = 'Bối cảnh: đã có trang Từ khoá. Tôi chưa biết nên theo dõi bệnh viện nào.\n\nViệc cần làm:\n1. Dùng từ khoá, tìm trong kết quả trúng thầu công khai 12 tháng gần nhất trên muasamcong các chủ đầu tư đã mua nhóm hàng của công ty tôi.\n2. Xếp theo giá trị trúng thầu, ghi kèm tỉnh, số gói, nhà thầu đang trúng.\n3. Gửi tôi 50 chủ đầu tư đứng đầu để tôi chọn đưa vào trang Theo dõi.\n\nCách kiểm tra: mỗi chủ đầu tư có ít nhất 3 dòng hàng khớp từ khoá, kèm số gói để tôi tra lại.';

  const steps = [
    { s: CL('thau-backend', '', []), a: [['t', 'p', PB], ['c', 'send']], d: 1800,
      c: '<b>Chưa có dữ liệu gì:</b> chỉ cần liệt kê bằng lời các mặt hàng công ty đang bán. Claude đề xuất nhóm sản phẩm và bộ từ khoá.' },
    { s: KW, a: [['s', 'row0'], ['w', 300], ['s', 'row1'], ['w', 300], ['s', 'row2'], ['w', 300], ['s', 'row3'], ['h', 'row1']], d: 3600,
      c: 'Claude ghi vào trang <b>Từ khoá</b>. Mỗi nhóm có <b>từ khoá</b> (tên hàng chứa từ này thì được nhận), <b>từ loại trừ</b> (để tránh nhận nhầm, ví dụ “bơm tiêm điện” là máy) và một ví dụ tên hàng.' },
    { s: W('Chạy thử', TEST), w: 'gh', a: [['n', 't0'], ['n', 't1'], ['n', 't2']], d: 3800,
      c: 'Chạy thử trên kết quả trúng thầu thật của 10 bệnh viện. Bạn đọc các dòng <b>cần xem lại</b>, sửa trang Từ khoá, chạy lại tới khi đúng.' },
    { s: CL('thau-backend', '', []), a: [['t', 'p', PA], ['c', 'send']], d: 1800,
      c: '<b>Đã có danh mục sản phẩm hoặc kết quả trúng thầu cũ:</b> đưa tệp cho Claude. Tên hàng trong kết quả trúng thầu cũ là nguồn từ khoá tốt nhất, vì đó chính là cách bệnh viện viết.' },
    { s: W('Gợi ý bệnh viện', HOSP), w: 'gh', a: [['c', 'h0'], ['c', 'h1'], ['c', 'h2'], ['c', 'h3'], ['s', 'ok']], d: 3200,
      c: 'Chưa biết theo dõi bệnh viện nào: Claude dùng từ khoá tìm trong kết quả trúng thầu 12 tháng, gợi ý các bệnh viện <b>mua nhiều nhóm hàng của bạn</b>. Bạn chọn, thêm vào trang <b>Theo dõi</b>.' }
  ];
  return { sets: [{ t: 'Khoanh vùng nhóm hàng', steps }], prompts: [
    { t: 'Prompt tạo bộ từ khoá nhóm hàng khi chưa có dữ liệu', prompt: PB, steps: [{ s: '', a: [], c: '' }] },
    { t: 'Prompt tạo bộ từ khoá từ danh mục sản phẩm và kết quả trúng thầu cũ', prompt: PA, steps: [{ s: '', a: [], c: '' }] },
    { t: 'Prompt gợi ý danh sách bệnh viện nên theo dõi', prompt: PH, steps: [{ s: '', a: [], c: '' }] }
  ] };
})();

/* Bộ máy hoạt ảnh: màn hình mô phỏng (ui), tham quan ảnh chụp (shot), làm sáng sơ đồ (dom) */
(function () {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const sleep = ms => new Promise(r => setTimeout(r, RM ? Math.min(ms, 120) : ms));
  const fmt = n => Math.round(n).toLocaleString('vi-VN');
  const stageHTML = s => s.s + (s.w && typeof AUTO !== 'undefined' ? AUTO.badge(s.w) : '');
  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);

  /* ---------- áp trạng thái cuối của 1 bước (bản in / tua nhanh) ---------- */
  function finalize(root, acts) {
    (acts || []).forEach(a => {
      const el = a[1] && root.querySelector('[data-k="' + a[1] + '"]');
      if (!el) return;
      if (a[0] === 't') { el.innerHTML = esc(a[2]); el.classList.add('hl'); }
      else if (a[0] === 's') el.classList.remove('hid');
      else if (a[0] === 'x') el.classList.add('hid');
      else if (a[0] === 'c') { if (el.dataset.tg !== undefined) el.classList.add('on'); el.classList.add('hl'); }
      else if (a[0] === 'h') el.classList.add('hl');
      else if (a[0] === 'n') el.textContent = fmt(+el.dataset.n);
      else if (a[0] === 'g') el.classList.add('grow');
    });
  }

  /* ---------- trình phát chung ---------- */
  function Player(box, sets, kind) {
    this.box = box; this.sets = sets; this.kind = kind; this.si = 0; this.i = 0;
    this.playing = true; this.token = 0; this.visible = false;
    this.build();
  }
  Player.prototype.build = function () {
    const b = this.box, self = this;
    const tabs = this.sets.length > 1 ? '<div class="ptabs" role="tablist">' + this.sets.map((s, i) =>
      '<button role="tab" data-i="' + i + '">' + (s.ic ? '<svg class="pti"><use href="#' + s.ic + '"/></svg>' : '') + '<span>' + s.t + '</span></button>').join('') + '</div>' : '';
    b.innerHTML = tabs +
      (this.kind === 'dom' ? '<div class="pfit" hidden></div>' : '<div class="pview"><div class="pfit"></div></div>') +
      '<div class="pcap"><span class="pno"></span><span class="ptx"></span></div>' +
      '<div class="pctl"><button class="pb prev" aria-label="Bước trước">‹</button><button class="pb play" aria-label="Tạm dừng">❚❚</button><button class="pb next" aria-label="Bước sau">›</button><div class="pdots"></div><button class="pb full" aria-label="Xem toàn màn hình" title="Xem toàn màn hình"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>';
    this.view = b.querySelector('.pview'); this.fit = b.querySelector('.pfit');
    b.querySelectorAll('.ptabs button').forEach(t => t.onclick = () => self.pick(+t.dataset.i));
    b.querySelector('.prev').onclick = () => { self.stop(); self.go(self.i - 1); };
    b.querySelector('.next').onclick = () => { self.stop(); self.go(self.i + 1); };
    b.querySelector('.full').onclick = () => self.fullscreen();
    b.querySelector('.play').onclick = () => { self.playing ? self.stop() : (self.playing = true, self.setPlayBtn(), self.go(self.i)); };
    new IntersectionObserver(es => es.forEach(e => {
      self.visible = e.isIntersecting;
      if (self.visible && !self.started) { self.started = true; self.pick(self.si); }
      else if (self.visible && self.playing) self.go(self.i);
      else self.token++;
    }), { threshold: .35 }).observe(b);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => this.capFit());
    let rt = 0; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { this.scale(); this.capFit(); this.scale(); if (this.lastCam) this.cam(this.lastCam); }, 120); });
  };
  Player.prototype.setPlayBtn = function () {
    const p = this.box.querySelector('.play'); p.textContent = this.playing ? '❚❚' : '▶'; p.setAttribute('aria-label', this.playing ? 'Tạm dừng' : 'Phát');
  };
  Player.prototype.stop = function () { this.playing = false; this.token++; this.setPlayBtn(); };
  Player.prototype.pick = function (si) {
    this.si = si; this.i = 0;
    this.box.querySelectorAll('.ptabs button').forEach((t, k) => t.setAttribute('aria-selected', k === si));
    const st = this.sets[si].steps;
    this.box.querySelector('.pdots').innerHTML = st.map((_, k) => '<i data-i="' + k + '"></i>').join('');
    this.box.querySelectorAll('.pdots i').forEach(d => d.onclick = () => { this.stop(); this.go(+d.dataset.i); });
    if (this.kind === 'shot') this.fit.innerHTML = '<div class="sv"><div class="sz"><img alt="" src="' + this.sets[si].img + '"><div class="sb"></div></div></div>';
    this.capFit();
    this.go(0);
  };
  /* chú thích: giữ chiều cao bằng câu dài nhất của bộ ⇒ khung không co giãn giữa các bước (hết giật trang) */
  Player.prototype.capFit = function () {
    const cap = this.box.querySelector('.pcap'), tx = cap.querySelector('.ptx'); if (!cap.clientWidth) return;
    if (this.box.classList.contains('fside')) { cap.style.minHeight = '0px'; return; }
    const keep = tx.innerHTML; let mx = 0; cap.style.minHeight = '0px';
    this.sets[this.si].steps.forEach(s => { tx.innerHTML = s.c; mx = Math.max(mx, cap.offsetHeight); });
    tx.innerHTML = keep; cap.style.minHeight = mx + 'px';
  };
  /* màn mô phỏng 960×540 thu nhỏ vừa khung; điện thoại: máy quay phóng to theo thao tác */
  Player.prototype.scale = function () {
    if (this.kind !== 'ui' || !this.view) return;
    const w = this.view.parentNode.clientWidth;
    let k = w / 960;
    if (this.isFull) this.box.classList.add('fullm');
    if (this.isFull) {
      const side = innerWidth / innerHeight > 1.45; this.box.classList.toggle('fside', side);
      const tb = this.box.querySelector('.ptabs'), th = tb ? tb.offsetHeight + 10 : 0;
      if (side) k = Math.min((innerWidth - 28 - 250) / 960, (innerHeight - th - 28) / 540);
      else { const chrome = this.box.offsetHeight - this.view.offsetHeight; k = Math.min(k, (innerHeight - chrome - 8) / 540); }
    }
    this.k = k; this.Z = this.isFull ? 1 : (w < 520 ? 2.2 : w < 760 ? 1.6 : 1);
    this.view.style.width = this.isFull ? (960 * k) + 'px' : '';
    if (this.isFull) { this.box.style.setProperty('--vw', (960 * k) + 'px'); const tb = this.box.querySelector('.ptabs'); this.box.style.setProperty('--vt', (tb ? tb.offsetTop + tb.offsetHeight + 10 : 12) + 'px'); }
    this.view.style.height = (540 * k) + 'px';
    if (!this.lastCam) this.fit.style.transform = 'scale(' + k + ')';
  };
  Player.prototype.camOut = function () { this.lastCam = null; this.fit.style.transform = 'scale(' + this.k + ')'; };
  /* đưa điểm thao tác vào giữa khung, phóng to vừa phần tử */
  Player.prototype.cam = function (r) {
    if (!(this.Z > 1)) return;
    this.lastCam = r;
    const z = Math.max(1, Math.min(this.Z, 960 * .9 / Math.max(r.w, 1), 540 * .9 / Math.max(r.h, 1)));
    const s = this.k * z, W = 960 * this.k, H = 540 * this.k;
    const tx = Math.min(0, Math.max(W - 960 * s, W / 2 - r.x * s)), ty = Math.min(0, Math.max(H - 540 * s, H / 2 - r.y * s));
    this.fit.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s + ')';
  };
  Player.prototype.where = function (stage, el) {
    const sr = stage.getBoundingClientRect(), r = el.getBoundingClientRect(), k = sr.width / 960;
    return { x: (r.left - sr.left + r.width / 2) / k, y: (r.top - sr.top + r.height / 2) / k, w: r.width / k, h: r.height / k,
      cx: (r.left - sr.left + Math.min(r.width / 2, 60)) / k };
  };
  Player.prototype.fullscreen = function () {
    if (window.parent !== window && this.fullKey) { parent.postMessage({ a4bFull: this.fullKey, set: this.si, step: this.i }, '*'); return; }
    const el = this.box; (el.requestFullscreen || el.webkitRequestFullscreen || function () { }).call(el);
  };
  Player.prototype.go = async function (i) {
    const set = this.sets[this.si], st = set.steps, n = st.length;
    if (i < 0) i = n - 1; if (i >= n) { if (this.si + 1 < this.sets.length && this.playing && this.autoNext) { return this.pick(this.si + 1); } i = 0; }
    this.i = i; const tk = ++this.token, s = st[i];
    this.box.querySelectorAll('.pdots i').forEach((d, k) => d.classList.toggle('on', k === i));
    this.box.querySelector('.pno').textContent = 'Bước ' + (i + 1) + '/' + n;
    this.box.querySelector('.ptx').innerHTML = s.c;
    if (this.kind === 'ui') await this.runUI(s, tk);
    else if (this.kind === 'shot') await this.runShot(s, tk);
    else if (this.kind === 'dom') await this.runDom(s, tk);
    if (tk !== this.token || !this.playing || !this.visible) return;
    await sleep(s.d || (this.kind === 'shot' ? 3800 : 2600));
    if (tk !== this.token || !this.playing || !this.visible) return;
    this.go(i + 1 >= n ? (this.sets.length > 1 && this.autoNext ? n : 0) : i + 1);
  };

  /* ---------- màn hình mô phỏng ---------- */
  Player.prototype.runUI = async function (s, tk) {
    this.fit.innerHTML = '<div class="stage">' + stageHTML(s) + (s.bot ? '<div class="cur bot"><svg><use href="#bot-fig"/></svg></div>' : '<div class="cur"><svg viewBox="0 0 24 24"><path d="M5 3l14 9-6 1.5L10 20z"/></svg></div>') + '</div>';
    this.fit.classList.add('cam'); this.scale(); this.camOut();
    const stage = this.fit.firstChild, cur = stage.querySelector('.cur');
    const live = this.playing && this.visible;
    const mv = (x, y) => { cur.style.transform = 'translate(' + x + 'px,' + y + 'px)'; };
    if (!live) { finalize(stage, s.a); cur.style.display = 'none'; return; }
    cur.style.transition = 'none'; mv(880, 470); cur.offsetWidth; cur.style.transition = '';
    await sleep(this.Z > 1 ? 750 : 500);
    for (const a of (s.a || [])) {
      if (tk !== this.token) return;
      if (a[0] === 'w') { await sleep(a[1]); continue; }
      const el = stage.querySelector('[data-k="' + a[1] + '"]'); if (!el) continue;
      if (a[0] === 's') { el.classList.remove('hid'); el.classList.add('pin'); this.cam(this.where(stage, el)); await sleep(this.Z > 1 ? 700 : 450); continue; }
      if (a[0] === 'x') { el.classList.add('hid'); continue; }
      if (a[0] === 'h') { this.cam(this.where(stage, el)); el.classList.add('hl'); await sleep(900); continue; }
      if (a[0] === 'g') { this.cam(this.where(stage, el)); el.classList.add('grow'); await sleep(420); continue; }
      if (a[0] === 'n') { this.cam(this.where(stage, el)); const to = +el.dataset.n, t0 = performance.now(), dur = RM ? 1 : 1600;
        const f = t => { const p = Math.min(1, (t - t0) / dur); el.textContent = fmt(to * (1 - Math.pow(1 - p, 3))); if (p < 1 && tk === this.token) requestAnimationFrame(f); else el.textContent = fmt(to); };
        requestAnimationFrame(f); await sleep(160); continue; }
      const pos = this.where(stage, el), x = pos.cx, y = pos.y;
      this.cam(pos); mv(x, y);
      await sleep(750);
      if (tk !== this.token) return;
      if (a[0] === 'c') {
        const rp = document.createElement('i'); rp.className = 'rip'; rp.style.left = x + 'px'; rp.style.top = y + 'px'; stage.appendChild(rp);
        el.classList.add('prs'); if (el.dataset.tg !== undefined) el.classList.toggle('on');
        await sleep(380); el.classList.remove('prs'); setTimeout(() => rp.remove(), 600);
      } else if (a[0] === 't') {
        const txt = a[2], step = Math.max(1, Math.ceil(txt.length / 70));
        el.classList.add('typing'); el.textContent = '';
        for (let j = 0; j <= txt.length; j += step) { if (tk !== this.token) return; el.textContent = txt.slice(0, j); await sleep(28); }
        el.textContent = txt; el.classList.remove('typing'); await sleep(250);
      }
    }
  };

  /* ---------- tham quan ảnh chụp ---------- */
  Player.prototype.runShot = async function (s) {
    const z = this.fit.querySelector('.sz'), b = this.fit.querySelector('.sb');
    if (!s.r) { z.style.transform = 'none'; b.style.opacity = 0; return; }
    const [x, y, w, h] = s.r, sc = Math.max(1, Math.min(2.1, 82 / w, 80 / h));
    const cx = x + w / 2, cy = y + h / 2;
    let tx = 50 - cx * sc, ty = 50 - cy * sc;
    tx = Math.min(0, Math.max(100 - 100 * sc, tx)); ty = Math.min(0, Math.max(100 - 100 * sc, ty));
    z.style.transform = 'translate(' + tx + '%,' + ty + '%) scale(' + sc + ')';
    b.style.cssText = 'left:' + x + '%;top:' + y + '%;width:' + w + '%;height:' + h + '%;opacity:1';
  };

  /* ---------- làm sáng sơ đồ có sẵn ---------- */
  Player.prototype.runDom = async function (s, tk) {
    const root = document.querySelector(this.sets[this.si].root);
    root.classList.add('seqon');
    root.querySelectorAll('[data-n]').forEach(e => e.classList.toggle('lit', s.on.indexOf(e.dataset.n) >= 0));
    root.querySelectorAll('[data-e]').forEach(e => e.classList.toggle('run', (s.e || []).indexOf(e.dataset.e) >= 0));
    if (s.type) {
      const el = root.querySelector('[data-k="' + s.type[0] + '"]');
      if (el && this.playing && this.visible) { const t = s.type[1]; el.textContent = ''; for (let j = 0; j <= t.length; j += 3) { if (tk !== this.token) return; el.textContent = t.slice(0, j); await sleep(22); } el.textContent = t; }
    }
  };

  /* ---------- bản in: mọi bước thành khung tĩnh + chữ ---------- */
  function printView(box, sets, kind) {
    const pv = document.createElement('div'); pv.className = 'pprint';
    pv.innerHTML = sets.map(set => {
      if (set.prompt) return '<details class="pdet"><summary>Xem đầy đủ, sao chép: ' + set.t + '</summary><button class="cpy" type="button">Sao chép</button><div class="prmt">' + esc(set.prompt) + '</div></details>';
      if (kind === 'shot') {
        return '<div class="pset"><h4>' + set.t + '</h4><div class="pshot"><div class="pimg"><img alt="" src="' + set.img + '">' +
          set.steps.map((s, k) => s.r ? '<span class="pmark" style="left:' + s.r[0] + '%;top:' + s.r[1] + '%;width:' + s.r[2] + '%;height:' + s.r[3] + '%"><b>' + k + '</b></span>' : '').join('') +
          '</div><ol class="plist">' + set.steps.map((s, k) => '<li' + (s.r ? ' value="' + k + '"' : ' class="intro"') + '>' + s.c + '</li>').join('') + '</ol></div></div>';
      }
      return '<div class="pset"><h4>' + set.t + '</h4><div class="pgrid">' + set.steps.map((s, k) =>
        '<figure class="pfr"><div class="pmini"><div class="stage">' + stageHTML(s) + '</div></div><figcaption><b>' + (k + 1) + '.</b> ' + s.c + '</figcaption></figure>').join('') + '</div></div>';
    }).join('');
    if (sets.some(s => s.prompt)) {
      pv.classList.add('ppr');
      pv.querySelectorAll('.cpy').forEach(b => b.onclick = () => { navigator.clipboard && navigator.clipboard.writeText(b.nextElementSibling.textContent); b.textContent = 'Đã chép'; setTimeout(() => b.textContent = 'Sao chép', 1500); });
    }
    box.after(pv);
    const flat = []; sets.forEach(set => { if (!set.prompt && kind === 'ui') set.steps.forEach(s => flat.push(s)); });
    pv.querySelectorAll('.pfr').forEach((f, i) => finalize(f.querySelector('.stage'), flat[i].a));
  }

  const mp = matchMedia('print'), openAll = () => { if (mp.matches) document.querySelectorAll('details.pdet').forEach(d => d.open = true); };
  mp.addEventListener ? mp.addEventListener('change', openAll) : mp.addListener(openAll);
  addEventListener('beforeprint', () => document.querySelectorAll('details.pdet').forEach(d => d.open = true));
  window.ANIM = {
    mount(sel, sets, kind, opt) {
      const box = document.querySelector(sel); if (!box) return;
      const p = new Player(box, sets, kind); Object.assign(p, opt || {});
      if (kind !== "dom" && !window.NOPRINT) printView(box, sets, kind);
      return p;
    }
  };
})();






/* Liên kết kiểu Wikipedia: rê chuột / chạm để xem nhanh mục đích */
(function () {
  let pop = null, tm = 0, cur = null;
  const txt = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  function info(id) {
    const el = document.getElementById(id); if (!el) return null;
    let k = '', t = '', x = '', img = null;
    if (el.tagName === 'DT') { k = 'Thuật ngữ'; t = txt(el); x = txt(el.nextElementSibling); }
    else if (el.classList.contains('tc')) { k = 'Công cụ'; t = txt(el.querySelector('b')); x = txt(el.querySelector('span')) + ' · ' + txt(el.querySelector('em')); }
    else {
      const kn = el.querySelector('.kno, .h3n span, .ppk'); k = kn ? txt(kn) : 'Mục';
      const h = el.matches('h2,h3') ? el : el.querySelector('h2, h3'); const hc = h ? h.cloneNode(true) : null; if (hc) hc.querySelectorAll('span').forEach(z => z.remove()); t = txt(hc);
      const ps = [...el.querySelectorAll('p:not(.kick):not(.ppk), .pl')].filter(q => txt(q).length > 40);
      x = ps.length ? txt(ps[0]) : '';
      if (el.tagName !== 'H3') img = el.querySelector('img.shot, .pcd img, figure img');
    }
    return { k, t, x, img: img ? img.getAttribute('src') : null };
  }
  function close() { if (pop) { pop.remove(); pop = null; cur = null; } }
  function show(a) {
    const id = (a.getAttribute('href') || '').slice(1), d = info(id); if (!d) return;
    close(); cur = a;
    pop = document.createElement('div'); pop.className = 'wpop'; pop.setAttribute('role', 'tooltip');
    pop.innerHTML = (d.img ? '<img alt="" src="' + d.img + '">' : '') + '<div class="wpb"><div class="wpk"></div><div class="wpt"></div><div class="wpx"></div><a class="wpg" href="#' + id + '">Mở mục này →</a></div>';
    pop.querySelector('.wpk').textContent = d.k; pop.querySelector('.wpt').textContent = d.t; pop.querySelector('.wpx').textContent = d.x;
    document.body.appendChild(pop);
    const r = a.getBoundingClientRect(), w = pop.offsetWidth, h = pop.offsetHeight;
    let left = scrollX + Math.min(Math.max(8, r.left), innerWidth - w - 12);
    let top = r.bottom + 8 + h > innerHeight && r.top > h + 16 ? scrollY + r.top - h - 8 : scrollY + r.bottom + 8;
    pop.style.left = left + 'px'; pop.style.top = top + 'px';
    pop.addEventListener('mouseenter', () => clearTimeout(tm)); pop.addEventListener('mouseleave', () => { tm = setTimeout(close, 250); });
  }
  const fine = matchMedia('(hover: hover)').matches;
  document.addEventListener('mouseover', e => { const a = e.target.closest && e.target.closest('a.wl'); if (!a || !fine) return; clearTimeout(tm); tm = setTimeout(() => show(a), 280); });
  document.addEventListener('mouseout', e => { const a = e.target.closest && e.target.closest('a.wl'); if (!a || !fine) return; clearTimeout(tm); tm = setTimeout(close, 300); });
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a.wl');
    if (a && !fine && cur !== a) { e.preventDefault(); show(a); return; }
    if (pop && !e.target.closest('.wpop')) close();
    if (e.target.closest('.wpg')) close();
  });
  addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  addEventListener('scroll', () => { if (pop && fine) close(); }, { passive: true });
})();

/* Ma trận ứng dụng: bật / tắt nhánh */
(function () {
  const box = document.querySelector('.acfg'); if (!box) return;
  const L = (h, t) => '<a class="wl" href="' + h + '">' + t + '</a>';
  const ROWS = [
    ['Tìm gói mới của các bệnh viện đang theo dõi', o => ['y', 'Có'], '0', '#l1-list'],
    ['Tin thầu mọi chủ đầu tư trên cả nước', o => o.bdt ? ['y', 'Có'] : ['n', 'Không'], '1', '#l1-list'],
    ['Tải tự động thông báo mời thầu, biên bản mở thầu, Excel hàng hóa và nhà thầu', o => ['y', 'Có'], '0', '#l1-dl'],
    ['Tải hồ sơ mời thầu, quyết định phê duyệt, báo cáo đánh giá', o => o.agent ? ['y', 'Có, khi máy bật'] : ['n', 'Không'], '2', '#l1-dl'],
    ['Bảng tổng, thị trường, thị phần, giá trúng thầu', o => o.bdt ? ['y', 'Cả nước'] : ['h', 'Bệnh viện theo dõi'], '0 + 1', '#l1-merge'],
    ['Xác nhận dòng hàng trong hồ sơ trước khi báo', o => o.api ? ['y', 'Có'] : ['h', 'Theo từ khoá, “chưa xác minh”'], '3', '#khong-claude'],
    ['Danh mục hàng hóa đầy đủ của gói mời thầu (số lượng, đơn giá kế hoạch)', o => o.api && o.agent ? ['y', 'Có'] : o.api ? ['h', 'Chỉ từ tệp tải tự động'] : ['n', 'Không'], '2 + 3', '#chi-phi-claude'],
    ['So sánh thông số kỹ thuật với yêu cầu của bệnh viện', o => o.agent ? ['y', 'Có'] : ['n', 'Không'], '2', '#tinh-nang'],
    ['Nghiên cứu đối thủ tự động (nút Cập nhật nghiên cứu)', o => o.api ? ['y', 'Có'] : ['n', 'Không'], '3', '#tinh-nang'],
    ['Email báo cáo 7:20 cho từng nhân viên', o => o.mail ? ['y', 'Có'] : ['n', 'Không'], '4', '#luong-2'],
    ['Ứng dụng Tender Result', o => ['y', 'Có'], '0', '#tinh-nang']
  ];
  const tb = box.querySelector('tbody'), cost = box.querySelector('.acost');
  let last = {};
  const st = () => { const o = {}; box.querySelectorAll('input[data-o]').forEach(i => o[i.dataset.o] = i.type === 'checkbox' ? i.checked : Math.max(1, +i.value || 1)); return o; };
  const f1 = v => v.toLocaleString('vi-VN', { maximumFractionDigits: 1 });
  function draw() {
    const o = st();
    tb.innerHTML = ROWS.map((r, i) => { const v = r[1](o), chg = last[i] && last[i] !== v[1];
      last[i] = v[1]; return '<tr' + (chg ? ' class="chg"' : '') + '><td>' + L(r[3], r[0]) + '</td><td class="r ' + v[0] + '">' + (v[0] === 'y' ? '✓ ' : v[0] === 'n' ? '✗ ' : '~ ') + v[1] + '</td><td class="w">nhánh ' + r[2] + '</td></tr>'; }).join('');
    const m = o.n * 30, lo = m * 0.004, hi = m * 0.010;
    cost.innerHTML = '<div>Luôn trả<b>Gói Claude cho Claude Code</b>Pro trở lên, theo gói công ty chọn</div>' +
      '<div>Nhánh 1 · Báo Đấu thầu<b>' + (o.bdt ? 'Theo báo giá' : 'Không tốn') + '</b>' + (o.bdt ? 'gói dịch vụ thông tin, phải mua' : 'chỉ dùng bot quét') + '</div>' +
      '<div>Nhánh 3 · Claude API<b>' + (o.api ? f1(lo) + ' – ' + f1(hi) + ' USD / tháng' : 'Không tốn') + '</b>' + (o.api ? '≈ ' + f1(lo * 26000 / 1e6) + ' – ' + f1(hi * 26000 / 1e6) + ' triệu đ · ' + m.toLocaleString('vi-VN') + ' gói / tháng' : 'xếp nhóm bằng từ khoá') + '</div>';
  }
  const PRE = { min: { bdt: 0, agent: 0, api: 0, mail: 1 }, std: { bdt: 0, agent: 1, api: 1, mail: 1 }, full: { bdt: 1, agent: 1, api: 1, mail: 1 } };
  box.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { const p = PRE[b.dataset.p]; box.querySelectorAll('input[type=checkbox]').forEach(i => i.checked = !!p[i.dataset.o]); draw(); });
  box.addEventListener('input', draw); draw();
})();
