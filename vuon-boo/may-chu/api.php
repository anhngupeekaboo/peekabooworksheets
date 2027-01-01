<?php
/* 🧧 Máy chủ Vườn Boo (chạy trên Hostinger: anhngupeekaboo.com/vuon/api.php, PHP 8.3 + MySQL). Bản gốc nằm ở vuon-boo/may-chu, sửa xong phải chép lên máy chủ.
   Khoá và mật khẩu cơ sở dữ liệu nằm trong file vuon-cauhinh.php NGOÀI thư mục web, không có trong kho: ['db'=>..., 'u'=>..., 'p'=>..., 'khoa'=>khoá chung với Apps Script (VUON_KHOA), 'ep'=>địa chỉ Apps Script].
   Họ tên đầy đủ của bé không rời Google: Apps Script (lệnh vuon_ds) chỉ gửi mã băm, tên gọi, nickname, lớp, gr.
   gr của một Boo = nang (Các bài đã làm, từ tab 🍰 Nuôi Boo, hoặc bài Movers trở lên của giáo viên) + them (sổ gr của vườn: lì xì, thách đấu). */
declare(strict_types=1);
date_default_timezone_set('Asia/Ho_Chi_Minh');
header('Access-Control-Allow-Origin: *'); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex'); header('X-LiteSpeed-Cache-Control: no-cache');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { header('Access-Control-Allow-Headers: Content-Type'); exit; }
$CH = require (getenv('VUON_CH') ?: dirname(__DIR__, 2) . '/vuon-cauhinh.php');
const NGHI_DONG_BO = 175, TRONG_VUON = 25, HAN_TT = 150, MOI_HAN = 45, DAU_HAN = 900, DAU_NGAY = 3;
/* thang gr của giáo viên, TA, văn phòng cho một Part đúng hết: đề càng khó càng nhiều gr. Giống GV trong assign/mon-boo.js */
const GR_GV = ['movers' => 4, 'flyers' => 6, 'ket' => 10, 'pet' => 14, 'fce' => 18];
/* thưởng thêm khi làm full một kỹ năng (…/full/L, …/full/RW), và khi làm đủ cả đề: Listening và Reading của cùng một đề */
const GR_FULL = ['movers' => [6, 12], 'flyers' => [10, 20], 'ket' => [15, 30], 'pet' => [20, 40], 'fce' => [25, 50]];
const CAP = ['Kids', 'Starters', 'Movers', 'Flyers', 'KET', 'PET'];
function ra(array $o): never { echo json_encode($o, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); xong(); exit; }
function loi(string $s, string $ma = ''): never { ra(['ok' => false, 'error' => $s, 'ma' => $ma]); }
function db(): PDO { static $p = null; global $CH; return $p ??= new PDO('mysql:host=' . ($CH['host'] ?? '127.0.0.1') . ';dbname=' . $CH['db'] . ';charset=utf8mb4', $CH['u'], $CH['p'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES => false]); }
function q(string $s, array $a = []): PDOStatement { $t = db()->prepare($s); $t->execute($a); return $t; }
function kv(string $k, ?string $v = null): ?string { if ($v !== null) { q('INSERT INTO kv(k,v) VALUES(?,?) ON DUPLICATE KEY UPDATE v=VALUES(v)', [$k, $v]); return $v; } $r = q('SELECT v FROM kv WHERE k=?', [$k])->fetchColumn(); return $r === false ? null : $r; }
function chu(mixed $s, int $n): string { return mb_substr(trim(preg_replace('/[\x00-\x1f<>]+/u', ' ', is_scalar($s) ? (string)$s : '') ?? ''), 0, $n); }
function gon(string $s): string { $s = str_replace(['đ', 'Đ'], 'D', $s); $s = preg_replace('/\p{Mn}+/u', '', Normalizer::normalize($s, Normalizer::FORM_D) ?: $s); return preg_replace('/[^A-Z0-9]+/', '', mb_strtoupper($s)); }
function capCua(string $s): int { $s = gon($s); foreach ([['/PRESTART|TINY|SMART|SUPER|KIDS/', 0], ['/STARTERS/', 1], ['/MOVERS/', 2], ['/FLYERS/', 3], ['/KET/', 4], ['/PET|FCE|CAE|IELTS/', 5]] as $x) if (preg_match($x[0], $s)) return $x[1]; return 2; }
/* phiếu vào vườn: id.hạn.chữ ký */
function ky(string $s): string { global $CH; return substr(hash_hmac('sha256', $s, $CH['khoa']), 0, 40); }
function phieu(string $id, int $ngay): string { $s = $id . '.' . (time() + $ngay * 86400); return $s . '.' . ky('p' . $s); }
function toi(array $d): array {
  $p = explode('.', is_string($d['t'] ?? null) ? $d['t'] : ''); if (count($p) !== 3 || (int)$p[1] < time() || !hash_equals(ky('p' . $p[0] . '.' . $p[1]), $p[2])) loi('Con vào lại vườn nhé.', 'vao');
  $b = q('SELECT * FROM boo WHERE id=? AND hd=1', [$p[0]])->fetch(); if (!$b) loi('Con vào lại vườn nhé.', 'vao'); return $b;
}
function gr(array $b): int { return max(0, (int)$b['nang'] + (int)$b['them']); }
function thang(array $b): int { return $b['thang'] === date('Y-m') ? (int)$b['nang'] - (int)$b['goc'] + (int)$b['them_thang'] : 0; }
function nv(array $b): bool { return $b['l'] === 'o' || $b['l'] === 'd'; }
function ve(array $b): array { return ['id' => $b['id'], 'n' => $b['n'], 'l' => $b['l'], 'g' => $b['l'] === 'd' ? 0 : gr($b), 'th' => $b['l'] === 'd' ? 0 : thang($b), 'cap' => (int)$b['cap'], 'lop' => $b['lop']]; }
/* nhân viên bấm vào Boo để mở trang của bé (office/be.js): cần tên gọi, nickname, giáo viên. Học sinh không nhận các ô này */
function veNv(array $b): array { return $b['l'] === 'h' ? ['goi' => $b['goi'], 'nick' => $b['nick'], 'gv' => $b['gv']] : []; }
/* cộng, trừ gr vào sổ: mỗi (Boo, mã) chỉ ghi một lần. Không bao giờ để Boo âm gr */
function ghiGr(string $id, string $loai, string $ma, int $gr): int {
  db()->beginTransaction();
  try {
    $b = q('SELECT nang,them,thang,them_thang FROM boo WHERE id=? FOR UPDATE', [$id])->fetch(); if (!$b) { db()->rollBack(); return 0; }
    $gr = max($gr, -max(0, (int)$b['nang'] + (int)$b['them']));
    $n = q('INSERT IGNORE INTO so(boo,ma,loai,gr,luc) VALUES(?,?,?,?,NOW())', [$id, $ma, $loai, $gr])->rowCount();
    if ($n) q('UPDATE boo SET them=them+?, them_thang=them_thang+? WHERE id=?', [$gr, $gr, $id]);
    db()->commit(); return $n ? $gr : 0;
  } catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); throw $e; }
}
/* sang tháng mới: mốc = cân nặng lúc đó */
function sangThang(): void { $t = date('Y-m'); if (kv('thang') !== $t) { q('UPDATE boo SET goc=nang, them_thang=0, thang=? WHERE thang<>?', [$t, $t]); kv('thang', $t); } }
function xepHang(): void {
  $S = 'SELECT id,n,l,lop,cap,nang,them,goc,them_thang,thang FROM boo WHERE hd=1 AND l IN ("h","t","o") AND nang-goc+them_thang>0 ORDER BY nang-goc+them_thang DESC, nang+them DESC, id';
  $L = array_map('ve', q($S)->fetchAll()); $hs = array_values(array_filter($L, fn($b) => $b['l'] === 'h'));
  kv('bang', json_encode(['luc' => time(), 'chung' => $L, 'hs' => $hs], JSON_UNESCAPED_UNICODE));
}
/* chỗ của từng Boo trong vườn: bé nào đã nuôi Boo cũng có một chỗ cố định, bé không online thì Boo ngủ ở đó. Vườn gồm nhiều đoạn rộng 1500, đủ bé thì tự thêm đoạn.
   GHE: chỗ trong một đoạn, tránh đồ vật của vuon-boo/canh.js (đổi một bên thì đổi cả bên kia) */
function ghe(): array { static $G = null; if ($G) return $G; $G = []; foreach ([[430, [1, 2, 3, 5]], [612, [0, 1, 3, 4, 5, 7]], [794, [0, 1, 2, 4, 5, 6, 7]], [1130, [0, 2, 3, 4, 7]], [1312, [0, 1, 2, 4, 7]], [1494, [0, 1, 3, 4, 5, 6]]] as [$y, $C]) foreach ($C as $c) $G[] = [130 + $c * 178, $y]; return $G; }
function nha(int $s): array { $G = ghe(); $n = count($G); [$x, $y] = $G[$s % $n]; $h = crc32('b' . $s); return [intdiv($s, $n) * 1500 + $x + $h % 37 - 18, $y + intdiv($h, 64) % 15 - 7]; }
function xepCho(): array {
  $cu = json_decode(kv('cho') ?? '{}', true) ?: []; $L = q('SELECT id FROM boo WHERE l="h" AND hd=1 AND nang+them>0 ORDER BY lop,n,id')->fetchAll(PDO::FETCH_COLUMN); $m = array_intersect_key($cu, array_flip($L)); $co = array_flip($m); $i = 0;
  foreach ($L as $id) if (!isset($m[$id])) { while (isset($co[$i])) $i++; $m[$id] = $i; $co[$i] = 1; }
  if ($m != $cu) kv('cho', json_encode((object)$m)); $n = (string)max(3, intdiv(($m ? max($m) : 0) + 6, count(ghe())) + 1); if (kv('khu') !== $n) kv('khu', $n); return $m;
}
/* My class: giáo viên gọi lớp mình tụ lại một chỗ trên đường lớn trong 10 phút. kv "goi": {mã giáo viên: {ma, n, lop, x, y, luc, tl:{mã bé: 0 chờ một chút | số thứ tự chỗ đứng}}} */
const HAN_GOI = 600;
const QUA_GV = 100;   /* quà cuối năm 2026: mỗi giáo viên, TA, văn phòng được tặng một Baby Boo 100gr, không tính vào gr trong tháng */
function cacGoi(): array { return array_filter(json_decode(kv('goi') ?? '{}', true) ?: [], fn($g) => $g['luc'] > time() - HAN_GOI); }
function suaGoi(callable $f): array { q('SELECT GET_LOCK("vuon_goi",3)'); try { $G = $f(cacGoi()); kv('goi', json_encode((object)$G, JSON_UNESCAPED_UNICODE)); return $G; } finally { q('SELECT RELEASE_LOCK("vuon_goi")'); } }
/* điều bé, giáo viên cần biết về lần gọi lớp đang mở */
/* Admin (Dashboard) gọi giáo viên lại chỗ mình: lop = '@' + all (tất cả), t (giáo viên), ta (trợ giảng), o (văn phòng), hoặc mã một người. Học sinh không thấy các lần gọi này */
function laNb(array $b): bool { return $b['l'] === 't' || $b['l'] === 'o'; }   /* giáo viên, TA, văn phòng */
/* tài khoản nuôi Boo (Admin tạo trong vườn cho người không có tài khoản Teacher, Office): Boo l = 't', lop = 'Khách'. Làm đề, thách đấu được; không nhận tên thật của bé, không chat,
   chỉ vào phòng họp khi Admin chọn đích danh. kv "nuoi": {mã Boo: {n, mk: băm mật khẩu, khoa}} */
function laKhach(array $b): bool { return $b['l'] === 't' && $b['lop'] === 'Khách'; }
function cacNuoi(): array { return json_decode(kv('nuoi') ?? '{}', true) ?: []; }
function suaNuoi(callable $f): void { q('SELECT GET_LOCK("vuon_nuoi",3)'); try { kv('nuoi', json_encode((object)$f(cacNuoi()), JSON_UNESCAPED_UNICODE)); } finally { q('SELECT RELEASE_LOCK("vuon_nuoi")'); } }
function tenNuoi(string $s): string { return preg_replace('/^(MS|MR)(?=.)/', '', gon($s)); }
function mkMoi(): string { $s = ''; for ($i = 0; $i < 8; $i++) $s .= 'abcdefghkmnpqrstuvwxyz23456789'[random_int(0, 29)]; return $s; }
function nuoiRa(array $them = []): never { $L = []; foreach (cacNuoi() as $id => $x) $L[] = ['id' => (string)$id, 'n' => $x['n'], 'khoa' => empty($x['khoa']) ? 0 : 1, 'g' => gr(q('SELECT nang,them FROM boo WHERE id=?', [$id])->fetch() ?: ['nang' => 0, 'them' => 0])]; ra(['ok' => true, 'ds' => $L] + $them); }
/* lop của lần gọi nhân viên: @all, @t, @ta, @o, @mã một người, hoặc @+mã,mã,mã những người Admin đã chọn */
function thuocGoi(array $b, string $lop): bool {
  if ($b['l'] === 'h') return $lop === $b['lop']; if (!laNb($b) || ($lop[0] ?? '') !== '@') return false; $n = substr($lop, 1);
  if (($n[0] ?? '') === '+') return in_array($b['id'], explode(',', substr($n, 1)), true); if ($n === $b['id']) return true; if (laKhach($b)) return false;
  return $n === 'all' || $n === ($b['l'] === 't' && $b['lop'] === 'TA' ? 'ta' : $b['l']);
}
/* giáo viên, TA, văn phòng đang được Admin gọi */
function goiNb(array $b): ?array { if (laNb($b)) foreach (cacGoi() as $g) if (thuocGoi($b, $g['lop'])) return ['ma' => $g['ma'], 'gv' => $g['n'], 'g' => 0, 'lop' => $g['lop'], 'x' => $g['x'], 'y' => $g['y'], 'tl' => $g['tl'][$b['id']] ?? null]; return null; }
function goiRa(array $b): ?array {
  $G = cacGoi(); if (!$G) return null;
  if ($b['l'] === 'h') { foreach ($G as $id => $g) if ($g['lop'] === $b['lop']) return ['ma' => $g['ma'], 'gv' => $g['n'], 'g' => $g['g'], 'lop' => $g['lop'], 'x' => $g['x'], 'y' => $g['y'], 'tl' => $g['tl'][$b['id']] ?? null]; return null; }
  $g = $G[$b['id']] ?? null; if (!$g) return null;
  $L = q('SELECT b.id,b.n,b.vuon,b.ttl,b.tt_luc,EXISTS(SELECT 1 FROM tran t WHERE (t.a=b.id OR t.b=b.id) AND t.tt="choi" AND t.bat>?) dau,b.l,b.lop FROM boo b WHERE b.hd=1 AND ' . ($g['lop'][0] === '@' ? 'b.l IN ("t","o")' : 'b.l="h" AND b.lop=' . db()->quote($g['lop'])) . ' ORDER BY b.n', [time() - DAU_HAN])->fetchAll(); $ds = [];
  foreach ($L as $z) { if (!thuocGoi($z, $g['lop'])) continue; $t = $g['tl'][$z['id']] ?? null; $on = $z['vuon'] > time() - TRONG_VUON; if ($on || $z['dau'] || $t !== null) $ds[] = [$z['id'], $z['n'], $t ? ($on ? 've' : 'roi') : ($t === 0 ? 'cho' : ($z['dau'] ? 'dau' : 'moi'))]; }
  return ['ma' => $g['ma'], 'lop' => $g['lop'], 'x' => $g['x'], 'y' => $g['y'], 'ds' => $ds, 'con' => HAN_GOI - (time() - $g['luc'])];
}
/* hai phòng mở từ một lần gọi: lớp ngồi chiếu hoa với giáo viên, nhân viên họp với Admin. Chỉ người gọi và người đã bấm Yes mới vào, đọc được.
   chat của phòng: an=4 (5 là đã ẩn), p = 'l|lớp' hoặc 'nb|nhóm'; họp tất cả thì dùng chung khung Peekaboo Team (an=3) */
function phongCua(array $b, string $ma): ?array { foreach (cacGoi() as $id => $g) if ($g['ma'] === $ma && ((string)$id === $b['id'] || !empty($g['tl'][$b['id']]) && thuocGoi($b, $g['lop']))) return $g + ['id' => (string)$id]; return null; }
function phongP(array $g): string { return $g['lop'] === '@all' ? '' : (str_starts_with($g['lop'], '@+') ? 'nb|+' . substr(md5($g['lop']), 0, 20) : ($g['lop'][0] === '@' ? 'nb|' : 'l|') . $g['lop']); }
function phongRa(array $b, string $ma): ?array {
  $g = phongCua($b, $ma); if (!$g) return null; $p = phongP($g); $ds = [];
  foreach (q('SELECT id,n,l,lop,nang+them g,vuon FROM boo WHERE hd=1 AND ' . ($g['lop'][0] === '@' ? 'l IN ("t","o")' : 'l="h" AND lop=' . db()->quote($g['lop'])) . ' ORDER BY n,id')->fetchAll() as $z) if (thuocGoi($z, $g['lop'])) $ds[] = [$z['id'], $z['n'], $z['l'], max(0, (int)$z['g']), !empty($g['tl'][$z['id']]) && $z['vuon'] > time() - TRONG_VUON ? 1 : 0];
  $c = q('SELECT * FROM boo WHERE id=?', [$g['id']])->fetch(); if (!$c) return null; $c = ve($c);
  $T = $p === '' ? nbRa(0) : array_map(fn($x) => [(int)$x['id'], $x['boo'], $x['n'], $x['l'], $x['s'], (int)$x['luc']], array_reverse(q('SELECT c.id,c.boo,b.n,b.l,c.s,c.luc FROM chat c JOIN boo b ON b.id=c.boo WHERE c.p=? AND c.an=4 AND c.luc>? ORDER BY c.id DESC LIMIT 60', [$p, time() - 259200])->fetchAll()));
  return ['ma' => $g['ma'], 'lop' => $g['lop'], 'chu' => ['id' => $c['id'], 'n' => $c['n'], 'l' => $c['l'], 'g' => $c['g']], 'la' => $g['id'] === $b['id'] ? 1 : 0, 'bang' => $g['bang'] ?? '', 'ds' => $ds, 'chat' => $T];
}
/* thu hoạch từ vựng: mỗi ngày 5 từ khác nhau trong vườn, đủ 5 từ thì chơi game theo cấp độ. Từ làm sai phải thu và học lại. Không cộng gr.
   kv "tv|mã bé": {ng: ngày, gio: từ trong giỏ, xong: đã chơi hôm nay, hoc: từ đã làm đúng, sai: từ cần học lại}. Giỏ chưa chơi thì để dành sang ngày sau */
function giaTu(string $id): array { $t = (json_decode(kv('tv|' . $id) ?? '', true) ?: []) + ['ng' => '', 'gio' => [], 'xong' => 0, 'hoc' => [], 'sai' => []]; if ($t['ng'] !== date('Y-m-d')) { if ($t['xong']) { $t['gio'] = []; $t['xong'] = 0; } $t['ng'] = date('Y-m-d'); } return $t; }
function cauTu(array $t, string $id): array { kv('tv|' . $id, json_encode($t, JSON_UNESCAPED_UNICODE)); return $t; }
/* lấy danh sách bé và gr từ Apps Script, tối đa 3 phút một lần, chạy sau khi đã trả lời người dùng */
function dongBo(): string {
  global $CH; if (!q('SELECT GET_LOCK("vuon_dongbo",0)')->fetchColumn()) return 'đang chạy';
  try {
    if (time() - (int)kv('db_luc') < NGHI_DONG_BO) return 'còn mới'; kv('db_luc', (string)time());
    sangThang(); xepHang();
    $c = curl_init($CH['ep']); curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode(['type' => 'vuon_ds', 'khoa' => $CH['khoa']]), CURLOPT_HTTPHEADER => ['Content-Type: text/plain;charset=utf-8'], CURLOPT_FOLLOWLOCATION => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 90]);
    $r = json_decode((string)curl_exec($c), true); if (empty($r['ok']) || empty($r['hs']) || !is_array($r['hs'])) { kv('db_loi', date('c')); return 'lỗi'; }
    $t = date('Y-m'); $dau = kv('db_xong') === null; $luot = time(); $S = db()->prepare('INSERT INTO boo(id,l,n,goi,nick,khop,lop,gv,cap,nang,goc,thang,an,hd,luot) VALUES(?,"h",?,?,?,?,?,?,?,?,?,?,?,1,?) ON DUPLICATE KEY UPDATE n=VALUES(n),goi=VALUES(goi),nick=VALUES(nick),khop=VALUES(khop),lop=VALUES(lop),gv=VALUES(gv),cap=VALUES(cap),nang=VALUES(nang),an=GREATEST(an,VALUES(an)),hd=1,luot=VALUES(luot)');
    db()->beginTransaction();
    foreach ($r['hs'] as $h) {   /* [mã, tên gọi, nickname, [các lớp], lớp, giáo viên, gr, lần cuối làm bài (giây)] */
      [$id, $goi, $nick, $lops, $lop, $gv, $nang, $an] = $h; $nang = max(0, (int)$nang);
      $S->execute([substr((string)$id, 0, 16), chu($nick ?: $goi, 24), chu($goi, 60), chu($nick, 30), mb_substr('|' . implode('|', array_map(fn($x) => preg_replace('/^GRF/', '', gon((string)$x)), (array)$lops)) . '|', 0, 250), chu($lop, 40), chu($gv, 40), capCua((string)$lop), $nang, $dau ? $nang : 0, $t, (int)$an, $luot]);
    }
    q('UPDATE boo SET hd=0 WHERE l="h" AND luot<>?', [$luot]); db()->commit(); kv('db_xong', date('c'));
    /* tháng 12/2026 là tháng đầu của vườn: bé đã nuôi Boo từ trước ngày mở vườn thì gr đó cũng tính vào tháng 12 (làm một lần) */
    if ($t === '2026-12' && kv('goc12') === null) { q('UPDATE boo SET goc=0 WHERE thang="2026-12"'); kv('goc12', '1'); } xepHang(); xepCho(); return count($r['hs']) . ' bé';
  } catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); error_log('vuon: ' . $e->getMessage()); return 'lỗi'; }
  finally { q('SELECT RELEASE_LOCK("vuon_dongbo")'); }
}
/* bảng Thống kê: số bài tập, luyện đề, video từng tháng của từng bé, lấy từ Apps Script (vuon_tk) khi có người mở bảng và số cũ hơn 10 phút */
const NGHI_TK = 600;
function layTk(): void {
  global $CH; if (!q('SELECT GET_LOCK("vuon_tk",0)')->fetchColumn()) return;
  try {
    if (time() - (int)kv('tk_luc') < NGHI_TK) return;
    $c = curl_init($CH['ep']); curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode(['type' => 'vuon_tk', 'khoa' => $CH['khoa']]), CURLOPT_HTTPHEADER => ['Content-Type: text/plain;charset=utf-8'], CURLOPT_FOLLOWLOCATION => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 100]);
    $r = json_decode((string)curl_exec($c), true); if (empty($r['ok']) || !is_array($r['tk'] ?? null)) { error_log('vuon: vuon_tk lỗi'); return; }
    $T = []; foreach ($r['tk'] as $id => $t) foreach ((array)$t as $m => $v) if (preg_match('/^[0-9a-f]{16}$/', (string)$id) && preg_match('/^\d{4}-\d\d$/', (string)$m) && is_array($v) && count($v) === 7) $T[$id][$m] = array_map('floatval', $v);
    kv('tk', json_encode((object)$T)); kv('tk_luc', (string)time());
  } catch (Throwable $e) { error_log('vuon: ' . $e->getMessage()); }
  finally { q('SELECT RELEASE_LOCK("vuon_tk")'); }
}
$CAN_TK = false;
function xong(): void {
  global $CAN_DONG_BO, $CAN_TK; if ($CAN_TK) { $CAN_TK = false; if (function_exists('litespeed_finish_request')) litespeed_finish_request(); elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request(); ignore_user_abort(true); set_time_limit(130); layTk(); return; }
  if (!$CAN_DONG_BO) return; $CAN_DONG_BO = false;
  if (function_exists('litespeed_finish_request')) litespeed_finish_request(); elseif (function_exists('fastcgi_finish_request')) fastcgi_finish_request(); else return;
  ignore_user_abort(true); set_time_limit(120); dongBo();
}
$CAN_DONG_BO = false;
function kho(): array { static $k = null; return $k ??= json_decode((string)file_get_contents(__DIR__ . '/cau.json'), true); }
/* 5 câu lì xì hôm nay: câu nào đã hiện cho bé thì không hiện lại (kể cả khi bé lên cấp); hết ngân hàng thì dùng lại câu cũ nhất */
function lixi(array $b): array {
  $ng = date('Y-m-d'); $lay = fn() => q('SELECT stt,ma,kq FROM lx WHERE boo=? AND ngay=? ORDER BY stt', [$b['id'], $ng])->fetchAll(); $co = $lay(); if (count($co) === 5) return $co;
  q('SELECT GET_LOCK(?,5)', ['lx' . $b['id']]); try { $co = $lay(); if (count($co) === 5) return $co;
    $K = kho()['cau'][CAP[(int)$b['cap']]]; $n = count($K); $da = array_flip(q('SELECT DISTINCT ma FROM lx WHERE boo=? AND kq IS NOT NULL OR boo=? AND ngay=?', [$b['id'], $b['id'], $ng])->fetchAll(PDO::FETCH_COLUMN)); $lech = (crc32($b['id']) % intdiv($n, 5)) * 5; $tu = []; $chon = [];
    foreach ($co as $c) $tu[explode(':', $c['ma'])[1]] = 1;
    foreach ([0, 1] as $vong) for ($j = 0; $j < $n && count($co) + count($chon) < 5; $j++) { $c = $K[($j + $lech) % $n]; $ma = $c[0] . ':' . $c[1]; if (isset($tu[$c[1]]) || !$vong && isset($da[$ma])) continue; $tu[$c[1]] = 1; $chon[] = $ma; }
    $s = count($co); foreach ($chon as $ma) q('INSERT IGNORE INTO lx(boo,ngay,stt,ma) VALUES(?,?,?,?)', [$b['id'], $ng, ++$s, $ma]);
    return $lay();
  } finally { q('SELECT RELEASE_LOCK(?)', ['lx' . $b['id']]); }
}
/* một câu gửi cho trang: không kèm đáp án. a: các lựa chọn (số thứ tự từ) đã xáo cố định */
function cauRa(array $b, array $c): array {
  [$k, $i] = explode(':', $c['ma']); $i = (int)$i; $x = null; foreach (kho()['cau'][CAP[(int)$b['cap']]] as $y) if ($y[0] === $k && $y[1] === $i) { $x = $y; break; }
  if (!$x) foreach (kho()['cau'] as $L) foreach ($L as $y) if (!$x && $y[0] === $k && $y[1] === $i) $x = $y;   /* bé vừa đổi cấp trong ngày */
  $a = [$x[1], $x[2], $x[3]]; $h = $b['id'] . $c['ma']; usort($a, fn($p, $r) => strcmp(md5($h . $p), md5($h . $r)));
  $o = ['s' => (int)$c['stt'], 'k' => $k, 'kq' => $c['kq'] === null ? null : (int)$c['kq']];
  if ($k === 'dungsai') { $o['i'] = $i; $o['hoi'] = hoiDs($b, $c['ma'], $x); } elseif (in_array($k, ['chu', 'viet', 'xep'], true)) $o['i'] = $i; else { $o['a'] = $a; $o['i'] = $i; }
  return $o;
}
function hoiDs(array $b, string $ma, array $x): int { return crc32($b['id'] . $ma) & 1 ? $x[1] : $x[2]; }
function chamCau(array $b, array $c, mixed $dap): bool {
  [$k, $i] = explode(':', $c['ma']); $i = (int)$i; $w = kho()['tu'][$i][0];
  if ($k === 'dungsai') { $r = cauRa($b, $c); return is_numeric($dap) && (int)$dap === ($r['hoi'] === $i ? 1 : 0); }
  if (in_array($k, ['chu', 'viet', 'xep'], true)) return is_string($dap) && gon($dap) === gon($w);
  return is_numeric($dap) && (int)$dap === $i;
}

/* ---- thách đấu: hai bé làm cùng một Part Cambridge theo cấp của bạn được thách (cùng cấp hoặc cao hơn). Chỉ tính lần nộp đầu. Part có bao nhiêu câu thì bé thắng lấy của bạn bấy nhiêu gr, bạn không bao giờ âm gr; hoà thì thôi.
   Mỗi bé 3 trận một ngày, phải làm xong worksheets, bạn phải đồng ý. Hết 15 phút chưa nộp thì tính 0 câu */
const PART = [1 => ['starters', ['l1', 'l2', 'l3', 'l4', 'rw1', 'rw2', 'rw3', 'rw4', 'rw5']], ['movers', ['l1', 'l2', 'l3', 'l4', 'l5', 'rw1', 'rw2', 'rw3', 'rw4', 'rw5', 'rw6']], ['flyers', ['l1', 'l2', 'l3', 'l4', 'l5', 'rw1', 'rw2', 'rw3', 'rw4', 'rw5', 'rw6']], ['ket', ['l1', 'l2', 'l3', 'l4', 'l5', 'r1', 'r2', 'r3', 'r4', 'r5']], ['pet', ['l1', 'l2', 'l3', 'l4', 'r1', 'r2', 'r3', 'r4', 'r5', 'r6']]];
function tenBai(int $cap, string $bai): string { if ($bai === '') return ''; [$p, $n] = explode('/b', $bai); preg_match('/^(l|rw|r)(\d)$/', $p, $m); return CAP[$cap] . ' ' . ['l' => 'Listening', 'rw' => 'R&W', 'r' => 'Reading'][$m[1]] . ' Part ' . $m[2] . ', bài ' . $n; }
function chotTran(int $id): void {
  db()->beginTransaction();
  try {
    $r = q('SELECT * FROM tran WHERE id=? FOR UPDATE', [$id])->fetch(); if (!$r || $r['tt'] !== 'choi') { db()->rollBack(); return; }
    $het = time() - (int)$r['bat'] > DAU_HAN; if (($r['da'] === null || $r['db'] === null) && !$het) { db()->rollBack(); return; }
    if ($r['da'] === null && $r['db'] === null) { q('UPDATE tran SET tt="huy", xong=? WHERE id=?', [time(), $id]); db()->commit(); return; }
    $a = (int)$r['da']; $b = (int)$r['db']; $n = max((int)$r['ta'], (int)$r['tb']); $th = $a > $b ? $r['a'] : ($b > $a ? $r['b'] : null);
    if (q('SELECT l FROM boo WHERE id=?', [$r['a']])->fetchColumn() !== 'h') $n = GR_GV[PART[(int)$r['cap']][0]];   /* giáo viên, TA, văn phòng: theo thang điểm của đề */
    q('UPDATE tran SET tt="xong", xong=?, thang=? WHERE id=?', [time(), $th, $id]); db()->commit();
    if ($th) { $lay = -ghiGr($th === $r['a'] ? $r['b'] : $r['a'], 'dau', 'dau|' . $id, -$n); if ($lay > 0) ghiGr($th, 'dau', 'dau|' . $id, $lay); q('UPDATE tran SET gr=? WHERE id=?', [$lay, $id]); }
  } catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); throw $e; }
}
/* trận đang có của một bé: lời mời còn hạn, trận đang làm, hoặc kết quả trong 10 phút mà bé chưa xem */
function tranCua(string $id): ?array {
  $r = q('SELECT * FROM tran WHERE (a=? OR b=?) AND (tt="choi" OR tt="moi" AND luc>? OR tt IN ("xong","huy","tuchoi") AND xong>? AND IF(a=?,xa,xb)=0) ORDER BY FIELD(tt,"choi","moi","xong","huy","tuchoi"), id DESC LIMIT 1', [$id, $id, time() - MOI_HAN, time() - 600, $id])->fetch();
  if ($r && $r['tt'] === 'choi') { chotTran((int)$r['id']); $r = q('SELECT * FROM tran WHERE id=?', [$r['id']])->fetch(); } return $r ?: null;
}
function tranRa(?array $r, string $id): ?array {
  if (!$r) return null; $la = $r['a'] === $id; $ban = q('SELECT * FROM boo WHERE id=?', [$la ? $r['b'] : $r['a']])->fetch(); $c = $r['cap'];
  return ['id' => (int)$r['id'], 'tt' => $r['tt'], 'moi' => $la ? 1 : 0, 'ban' => $ban ? ve($ban) : null, 'nv' => $ban && $ban['l'] !== 'h' ? 1 : 0, 'toi' => ve(q('SELECT * FROM boo WHERE id=?', [$id])->fetch()), 'cap' => CAP[$c], 'ten' => tenBai((int)$c, $r['bai']), 'url' => $r['bai'] ? 'cambridge/' . PART[$c][0] . '/?dau=' . $r['id'] . '#/t/' . str_replace('/', '/p/', $r['bai']) : '', 'con' => max(0, $r['tt'] === 'moi' ? MOI_HAN - (time() - (int)$r['luc']) : DAU_HAN - (time() - (int)$r['bat'])),
    'd' => [$r[$la ? 'da' : 'db'], $r['tt'] === 'choi' ? ($r[$la ? 'db' : 'da'] === null ? null : 'nop') : $r[$la ? 'db' : 'da']], 'n' => max((int)$r['ta'], (int)$r['tb']), 'kq' => $r['tt'] === 'xong' ? ($r['thang'] === null ? 0 : ($r['thang'] === $id ? 1 : -1)) : null, 'gr' => (int)$r['gr']];
}
/* chat, lì xì, thu hoạch: học sinh phải xong worksheets tuần (máy bé báo, giống thách đấu); giáo viên và nhân viên không cần */
function xongWs($b, $viec) { if ($b['l'] === 'h' && $b['ws'] !== date('Y-m-d')) loi('Con làm xong worksheets tuần rồi mới ' . $viec . ' nhé.', 'ws'); }
function soTran(string $id): int { return (int)q('SELECT COUNT(*) FROM tran WHERE (a=? OR b=?) AND tt IN ("choi","xong") AND bat>=?', [$id, $id, strtotime('today')])->fetchColumn(); }
function dauDuoc(array $b, bool $la): void {
  $h = $b['l'] === 'h'; $ai = $la ? ($h ? 'Con' : 'Bạn') : $b['n']; if ($b['l'] === 'd') loi('Boo của Dashboard không thách đấu.'); if ($h && $b['ws'] !== date('Y-m-d')) loi($la ? 'Con làm xong worksheets rồi mới thách đấu nhé.' : $b['n'] . ' chưa làm xong worksheets. Con chọn bạn khác nhé.', $la ? 'ws' : ''); if (soTran($b['id']) >= DAU_NGAY) loi($ai . ' đã đủ ' . DAU_NGAY . ' trận hôm nay.');
  if (q('SELECT 1 FROM tran WHERE (a=? OR b=?) AND (tt="choi" AND bat>? OR tt="moi" AND luc>?) LIMIT 1', [$b['id'], $b['id'], time() - DAU_HAN, time() - MOI_HAN])->fetchColumn()) loi($la ? $ai . ' đang có một trận rồi.' : $b['n'] . ' đang bận trận khác.');
}
/* ---- chat: chỉ tiếng Anh, chỉ nói chung trong vườn. Trả về lý do chặn, rỗng là gửi được ---- */
function locChat(string $s): array {
  $E = ['English, please! Con viết bằng tiếng Anh nhé.', 0]; $X = ['Be kind! Từ này không dùng trong vườn Boo.', 1]; $R = ['Keep it secret! Không gửi số điện thoại, địa chỉ, link, tài khoản.', 1];
  $t = strtr(mb_strtolower($s), ['@' => 'a', '4' => 'a', '1' => 'i', '!' => 'i', '|' => 'i', '$' => 's', '5' => 's', '0' => 'o', '3' => 'e', '7' => 't']); $t = str_replace(['’', "'"], '', $t); $g = fn($x) => preg_replace('/(.)\1+/', '$1', $x);
  $lien = $g(preg_replace('/[^a-z]/', '', $t)); $tu = array_map($g, preg_split('/[^a-z]+/', $t, -1, PREG_SPLIT_NO_EMPTY));
  if (preg_match('/f[\s*#.\-_]*[u*#v][\s*#.\-_]*[c*#]*[\s*#.\-_]*k\b|\bf[*#]{2,}|\bb[*#i][*#t]+[*#c]+[*#h]\b|\bsh[*#]t\b|\bs[*#]{2}t\b/', $t) || preg_match('/fuck|fck|bitch|biatch|ashole|niga|niger|phuck|phuk|motherf|wtf\b/', $lien) || preg_match('/\bwhat\s+(the|da|tha)(\s+(f\w*|h|hel+|heck|d\w*))?\W*$|\bwhat\s+(the|da|tha)\s+(f\w*|hel+|heck)\b/', $t)) return $X;
  $xau = ['fuk', 'fuc', 'fuq', 'fk', 'wtf', 'stfu', 'omfg', 'btch', 'bich', 'shit', 'sht', 'bulshit', 'dick', 'cock', 'pusy', 'penis', 'vagina', 'sex', 'sexy', 'porn', 'nude', 'as', 'ases', 'bastard', 'slut', 'whore', 'damn', 'crap', 'stupid', 'idiot', 'dumb', 'moron', 'retard', 'loser', 'ugly', 'kil', 'suicide', 'gay', 'hel', 'ngu', 'dit', 'lon', 'cac', 'dm', 'dkm', 'dcm', 'vcl', 'vl', 'clm', 'cmm', 'cc', 'deo', 'oc'];
  $tho = array_map('strtolower', preg_split('/[^a-z]+/', $t, -1, PREG_SPLIT_NO_EMPTY));
  foreach ($tho as $i => $w) { $h = $tu[$i] ?? $g($w); if ($h === 'as') { if (preg_match('/^as{2,}(es)?$/', $w)) return $X; continue; } if ($h === 'hel') { if (preg_match('/^hell+$/', $w)) return $X; continue; } if (in_array($h, $xau, true)) return $X; }
  if (preg_match('/\b(shut\s*up|hate\s+(you|u|him|her)|go\s+to\s+hel+|i\s+kil+)\b/', $t)) return $X;
  foreach (json_decode(kv('tucam') ?? '[]', true) ?: [] as $c) { $c = mb_strtolower((string)$c); if ($c !== '' && preg_match('/(?<![a-z])' . preg_quote($c, '/') . '(?![a-z])/u', mb_strtolower($s) . ' ' . $t)) return $X; }
  if (preg_match('/(\d[\s.\-]*){6,}/', $s) || preg_match('~https?:|www\.|\w\.(com|vn|net|org|io|me)\b|@\w+\.~i', $s) || preg_match('/\b(zalo|facebook|messenger|instagram|insta|tiktok|discord|telegram|snapchat|roblox\s+(name|id)|password|phone\s*number|my\s+(address|number|phone)|i\s+live\s+(at|in|on)|where\s+do\s+(you|u)\s+live|your\s+(address|number|phone))\b/i', $s)) return $R;
  if (preg_match('/[^\x20-\x7e’‘“”…\x{2600}-\x{27bf}\x{1f000}-\x{1faff}\x{fe0f}\x{200d}]/u', $s) || preg_match('/\b(khong|ko|kh|duoc|dc|choi|vay|roi|nhe|nha|biet|thich|nguoi|cung|muon|hoc|chao|oi|gi|nhieu|qua|vui|ban|minh|tao|thang|con|lam|bai|di|cho|nay|kia|sao|troi|dep|xau|ghet|yeu|thua)\b(\s+\w+)*\s+(khong|ko|duoc|dc|choi|vay|roi|nhe|nha|biet|thich|nguoi|cung|muon|hoc|chao|oi|gi|nhieu|qua|vui|ban|minh|tao|thang|con|lam|bai|di|cho|nay|kia|sao|troi|dep|xau|ghet|yeu|thua)\b/i', $s) || preg_match('/\b(khong|duoc|thich|nguoi|muon|nhieu|biet|chao|ghet|troi)\b/i', $s)) return $E;
  if (!preg_match('/[a-z]/i', $s)) return ['Write a word! Con viết một câu tiếng Anh nhé.', 0]; return ['', 0];
}
/* tin của học sinh, giáo viên trong vườn: đang bị dừng chat, gửi quá nhanh, từ không đẹp thì dừng ở đây */
function locBe(array $b, string $s): void {
  if ((int)$b['cam'] > time()) loi('Con tạm dừng chat đến ' . date('H:i, d/m', (int)$b['cam']) . '.', 'cam');
  if (q('SELECT 1 FROM chat WHERE boo=? AND luc>? LIMIT 1', [$b['id'], time() - 2])->fetchColumn()) loi('Con gửi chậm lại một chút nhé.');
  [$l, $nang] = locChat($s); if ($l !== '') { if ($nang && $b['l'] === 'h') { q('INSERT INTO chat(boo,s,luc,an) VALUES(?,?,?,2)', [$b['id'], $s, time()]); $c = (int)q('SELECT COUNT(*) FROM chat WHERE boo=? AND an=2 AND luc>? AND luc>?', [$b['id'], time() - 86400, (int)$b['cam']])->fetchColumn(); if ($c >= 3) { q('UPDATE boo SET cam=? WHERE id=?', [time() + 86400, $b['id']]); loi('Con gửi từ không đẹp 3 lần nên tạm dừng chat 24 giờ.', 'cam'); } } loi($l, 'loc'); }
}
function chatRa(int $tu, bool $nv): array { return array_map(fn($c) => [(int)$c['id'], $c['boo'], $c['n'], $c['l'], $c['s']], array_reverse(q('SELECT c.id,c.boo,b.n,b.l,c.s FROM chat c JOIN boo b ON b.id=c.boo WHERE c.an=0 AND c.id>? AND c.luc>? ORDER BY c.id DESC LIMIT 30', [$tu, time() - 7200])->fetchAll())); }
/* khung chat riêng của Peekaboo (giáo viên, TA, văn phòng, Admin): nằm chung bảng chat với an=3, học sinh không bao giờ nhận. Được viết tiếng Việt, giữ 3 ngày */
function nbRa(int $tu): array { return array_map(fn($c) => [(int)$c['id'], $c['boo'], $c['n'], $c['l'], $c['s'], (int)$c['luc']], array_reverse(q('SELECT c.id,c.boo,b.n,b.l,c.s,c.luc FROM chat c JOIN boo b ON b.id=c.boo WHERE c.an=3 AND b.l<>"h" AND c.id>? AND c.luc>? ORDER BY c.id DESC LIMIT 60', [$tu, time() - 259200])->fetchAll())); }
function phaiNv(array $b, bool $gv = false): void { if ($b['l'] !== 'o' && $b['l'] !== 'd' && !($gv && $b['l'] === 't')) loi('Phần này dành cho Office, Dashboard.'); }

if (PHP_SAPI === 'cli' && !getenv('VUON_CH')) { if (($argv[1] ?? '') === 'dongbo') echo dongBo(), "\n"; exit; }
$d = json_decode((string)file_get_contents('php://input', false, null, 0, 20000), true); if (!is_array($d)) loi('Thiếu dữ liệu.');
try {
  if (time() - (int)kv('db_luc') >= NGHI_DONG_BO) $CAN_DONG_BO = true;
  switch ($d['v'] ?? '') {
    case 'vao':   /* học sinh: lớp, tên gọi, nickname (đã được Apps Script xác nhận ở pop-up chọn tên, ở đây khớp lại với danh sách) */
      $lop = preg_replace('/^GRF/', '', gon(chu($d['lop'] ?? '', 40))); if ($lop === '') loi('Chưa thấy lớp của con.', 'ten');
      $L = q('SELECT * FROM boo WHERE l="h" AND hd=1 AND khop LIKE ?', ['%|' . $lop . '|%'])->fetchAll(); $n = gon(chu($d['n'] ?? '', 60)); $k = gon(chu($d['k'] ?? '', 30));
      $L = array_values(array_filter($L, fn($b) => gon($b['goi']) === $n && (gon($b['nick']) === $k || $k === '' && gon($b['nick']) === $n))); if (!$L) loi('Vườn chưa thấy tên con trong lớp. Con chọn lại tên nhé.', 'ten');
      ra(['ok' => true, 't' => phieu($L[0]['id'], 60), 'toi' => ve($L[0]), 'them' => (int)$L[0]['them']]);
    case 've':   /* Teacher, Office, Dashboard: vé do Apps Script ký sau khi kiểm tra mật khẩu */
      $p = explode('.', is_string($d['ve'] ?? null) ? $d['ve'] : ''); if (count($p) !== 2 || !hash_equals(hash_hmac('sha256', 've' . $p[0], $CH['khoa']), $p[1])) loi('Vé không đúng.', 'vao');
      $v = json_decode((string)base64_decode(strtr($p[0], '-_', '+/')), true); if (!is_array($v) || ($v['han'] ?? 0) < time() || !in_array($v['l'] ?? '', ['t', 'o', 'd'], true)) loi('Vé hết hạn.', 'vao');
      $ta = $v['l'] === 't' && !empty($v['ta']); $qua = $v['l'] === 'd' ? 0 : QUA_GV;   /* trợ giảng (TA) có Boo như giáo viên nhưng không có lớp riêng để gọi về */
      $id = substr(md5('nv|' . $v['l'] . '|' . $v['id']), 0, 16); q('INSERT INTO boo(id,l,n,goi,nick,khop,lop,gv,cap,nang,goc,thang,an,hd,luot) VALUES(?,?,?,"","","",?,?,5,?,?,?,0,1,0) ON DUPLICATE KEY UPDATE n=VALUES(n),lop=VALUES(lop),gv=VALUES(gv),hd=1', [$id, $v['l'], $v['l'] === 'd' ? 'Peekaboo' : chu($v['n'], 24), $ta ? 'TA' : '', $v['l'] === 't' && !$ta ? chu($v['id'], 40) : '', $qua, $qua, date('Y-m')]);
      $b = q('SELECT * FROM boo WHERE id=?', [$id])->fetch(); ra(['ok' => true, 't' => phieu($id, 2), 'toi' => ve($b) + ['gv' => $b['gv']], 'them' => (int)$b['them']]);
    case 'nuoi_vao':   /* tài khoản nuôi Boo: tên (hoặc mã trong link) và mật khẩu. Sai 10 lần trong 15 phút thì chờ */
      $u = chu($d['u'] ?? '', 40); $mk = is_string($d['mk'] ?? null) ? trim($d['mk']) : ''; $id = ''; foreach (cacNuoi() as $k => $x) if ((string)$k === $u || tenNuoi($x['n']) === tenNuoi($u)) $id = (string)$k;
      $x = $id === '' ? null : cacNuoi()[$id]; $S = json_decode(kv('nuoi_sai|' . $id) ?? '[]', true) ?: []; $S = array_values(array_filter($S, fn($t) => $t > time() - 900)); if (count($S) >= 10) loi('Bạn nhập sai nhiều lần. Đợi 15 phút rồi thử lại nhé.', 'ten');
      if (!$x || !password_verify($mk, $x['mk'])) { if ($x) { $S[] = time(); kv('nuoi_sai|' . $id, json_encode($S)); } sleep(1); loi('Sai tên hoặc mật khẩu.', 'ten'); } if (!empty($x['khoa'])) loi('Tài khoản này đang khóa. Bạn nhắn Peekaboo nhé.', 'ten');
      if ($S) kv('nuoi_sai|' . $id, '[]'); $b = q('SELECT * FROM boo WHERE id=?', [$id])->fetch(); ra(['ok' => true, 't' => phieu($id, 60), 'n' => $x['n'], 'toi' => ve($b)]);
    case 'nuoi_mk':   /* tự đổi mật khẩu */
      $b = toi($d); $x = cacNuoi()[$b['id']] ?? null; if (!$x) loi('Đổi mật khẩu ở trang Teacher hoặc Office nhé.'); if (!is_string($d['cu'] ?? null) || !password_verify(trim($d['cu']), $x['mk'])) { sleep(1); loi('Mật khẩu đang dùng chưa đúng.'); }
      $m = is_string($d['moi'] ?? null) ? $d['moi'] : ''; if (!preg_match('/^[\x21-\x7e]{6,30}$/', $m)) loi('Mật khẩu mới cần 6 đến 30 chữ hoặc số, không dấu, không khoảng trắng.');
      suaNuoi(function ($N) use ($b, $m) { $N[$b['id']]['mk'] = password_hash($m, PASSWORD_DEFAULT); return $N; }); ra(['ok' => true]);
    case 'nuoi_ds': $b = toi($d); if ($b['l'] !== 'd') loi('Phần này dành cho Admin.'); nuoiRa();
    case 'nuoi_luu':   /* Admin: n = tạo mới; id + khoa (1, 0) = khoá, mở; id + moi = mật khẩu mặc định mới. Mật khẩu chỉ trả về một lần, máy chủ chỉ giữ bản băm */
      $b = toi($d); if ($b['l'] !== 'd') loi('Phần này dành cho Admin.'); $id = is_string($d['id'] ?? null) ? $d['id'] : ''; $mk = '';
      if ($id === '') {
        $n = chu($d['n'] ?? '', 24); if (mb_strlen(tenNuoi($n)) < 2) loi('Bạn ghi tên người nuôi Boo nhé.'); foreach (cacNuoi() as $x) if (tenNuoi($x['n']) === tenNuoi($n)) loi('Tên này đã có tài khoản.');
        $id = substr(md5('nv|k|' . tenNuoi($n)), 0, 16); $mk = mkMoi(); q('INSERT INTO boo(id,l,n,goi,nick,khop,lop,gv,cap,nang,goc,thang,an,hd,luot) VALUES(?,"t",?,"","","","Khách","",5,?,?,?,0,1,0) ON DUPLICATE KEY UPDATE n=VALUES(n),hd=1', [$id, $n, QUA_GV, QUA_GV, date('Y-m')]);
        suaNuoi(function ($N) use ($id, $n, $mk) { $N[$id] = ['n' => $n, 'mk' => password_hash($mk, PASSWORD_DEFAULT), 'khoa' => 0]; return $N; });
      } elseif (!isset(cacNuoi()[$id])) loi('Không thấy tài khoản này.');
      elseif (isset($d['khoa'])) { $kh = empty($d['khoa']) ? 0 : 1; suaNuoi(function ($N) use ($id, $kh) { $N[$id]['khoa'] = $kh; return $N; }); q('UPDATE boo SET hd=? WHERE id=?', [1 - $kh, $id]); }
      elseif (!empty($d['moi'])) { $mk = mkMoi(); kv('nuoi_sai|' . $id, '[]'); suaNuoi(function ($N) use ($id, $mk) { $N[$id]['mk'] = password_hash($mk, PASSWORD_DEFAULT); return $N; }); }
      nuoiRa($mk === '' ? [] : ['moi' => ['id' => $id, 'n' => cacNuoi()[$id]['n'], 'mk' => $mk]]);
    case 'tt':   /* báo trạng thái từ trang làm bài, vòng quay; lấy về gr của vườn */
      $b = toi($d); $l = ['lam' => 'lam', 'quay' => 'quay'][$d['l'] ?? ''] ?? ''; if (!empty($d['ws'])) q('UPDATE boo SET ws=? WHERE id=?', [date('Y-m-d'), $b['id']]); if (isset($d['l'])) q('UPDATE boo SET ttl=?, tt=?, tt_luc=? WHERE id=?', [$l, $l ? chu($d['c'] ?? '', 40) : '', time(), $b['id']]); ra(['ok' => true, 'them' => (int)$b['them'], 'g' => gr($b)]);
    case 'xem':   /* nhịp trong vườn: gửi chỗ đứng của mình, nhận mọi Boo đang có mặt */
      $b = toi($d); $khu = (int)(kv('khu') ?? 0); if (!$khu) { xepCho(); $khu = (int)kv('khu'); }
      if (!isset($d['x'])) { $s = json_decode(kv('cho') ?? '{}', true)[$b['id']] ?? null; [$d['x'], $d['y']] = $s === null ? [random_int(560, 940), random_int(560, 800)] : nha((int)$s); }
      $x = max(70, min($khu * 1500 - 70, (int)$d['x'])); $y = max(330, min(1510, (int)($d['y'] ?? 600))); $l = ['lam' => 'lam', 'quay' => 'quay', 'hoi' => 'hoi', 'lop' => 'lop'][$d['l'] ?? ''] ?? ''; if (!empty($d['ws']) && $b['ws'] !== date('Y-m-d')) { q('UPDATE boo SET ws=? WHERE id=?', [date('Y-m-d'), $b['id']]); $b['ws'] = date('Y-m-d'); }
      if (empty($d['ra'])) q('UPDATE boo SET x=?, y=?, vuon=?' . ($l || $b['ttl'] !== '' ? ', ttl=' . db()->quote($l) . ', tt=' . db()->quote($l ? chu($d['c'] ?? '', 40) : '') . ', tt_luc=' . time() : '') . ' WHERE id=?', [$x, $y, time(), $b['id']]); else { q('UPDATE boo SET vuon=0 WHERE id=?', [$b['id']]); ra(['ok' => true]); }
      $L = q('SELECT * FROM boo WHERE hd=1 AND id<>? AND (vuon>? OR tt_luc>? AND ttl<>"") ORDER BY vuon DESC LIMIT 250', [$b['id'], time() - TRONG_VUON, time() - HAN_TT])->fetchAll();
      $dau = []; foreach (q('SELECT t.a,t.b,x.n na,y.n nb,x.l FROM tran t JOIN boo x ON x.id=t.a JOIN boo y ON y.id=t.b WHERE t.tt="choi" AND t.bat>?', [time() - DAU_HAN])->fetchAll() as $z) { if ($b['l'] === 'h' && $z['l'] !== 'h') continue;   /* trận của giáo viên: học sinh không thấy */ $dau[$z['a']] = $z['nb']; $dau[$z['b']] = $z['na']; }
      if ($dau) { $co = array_column($L, 'id'); $th = array_values(array_diff(array_keys($dau), $co, [$b['id']])); if ($th) $L = array_merge($L, q('SELECT * FROM boo WHERE id IN (' . implode(',', array_fill(0, count($th), '?')) . ')', $th)->fetchAll()); }
      $B = json_decode(kv('bang') ?? '{}', true) ?: []; $con = max(1, NGHI_DONG_BO + 5 - (time() - (int)($B['luc'] ?? 0)));
      $ph = is_string($d['ph'] ?? null) && $d['ph'] !== '' ? phongRa($b, $d['ph']) : null; if ($ph && $ph['la'] && (cacGoi()[$b['id']]['luc'] ?? 0) < time() - 90) suaGoi(function ($G) use ($b) { if (isset($G[$b['id']])) $G[$b['id']]['luc'] = time(); return $G; });   /* người gọi còn ở trong phòng thì phòng còn mở */
      ra(['ok' => true, 'khu' => $khu, 'goi' => goiRa($b), 'nbg' => goiNb($b), 'co' => array_map(fn($g) => [$g['ma'], $g['lop'], $g['x'], $g['y']], array_values(array_filter(cacGoi(), fn($g) => $b['l'] !== 'h' || $g['lop'][0] !== '@'))), 'toi' => ve($b) + ['x' => $x, 'y' => $y] + ($b['l'] === 't' ? ['gv' => $b['gv']] : []), 'them' => (int)$b['them'], 'con' => $con, 'top' => array_map(fn($z) => [$z['id'], $z['n'], $z['th']], array_slice($B['chung'] ?? [], 0, 3)), 'bo' => array_map(fn($z) => ve($z) + ($b['l'] !== 'h' && !laKhach($b) ? veNv($z) : []) + ['x' => (int)$z['x'], 'y' => (int)$z['y'], 'on' => $z['vuon'] > time() - TRONG_VUON ? 1 : 0, 'ws' => $z['ws'] === date('Y-m-d') ? 1 : 0, 'tt' => isset($dau[$z['id']]) ? ['dau', 'Thách đấu với ' . $dau[$z['id']]] : ($z['ttl'] && $z['tt_luc'] > time() - HAN_TT ? [$z['ttl'], $z['tt']] : null)], $L),
        'ws' => $b['ws'] === date('Y-m-d') ? 1 : 0, 'tran' => $b['l'] !== 'd' ? tranRa(tranCua($b['id']), $b['id']) : null, 'chat' => laKhach($b) ? [] : chatRa((int)($d['ch'] ?? 0), nv($b)), 'nb' => $b['l'] !== 'h' && !laKhach($b) ? nbRa((int)($d['nb'] ?? 0)) : null, 'phong' => $ph, 'xoa' => array_map('intval', q('SELECT id FROM chat WHERE an=1 AND luc>?', [time() - 1800])->fetchAll(PDO::FETCH_COLUMN)), 'cam' => max(0, (int)$b['cam'] - time())]);
    case 'bang':   /* hai bảng xếp hạng của tháng */
      $b = toi($d); $B = json_decode(kv('bang') ?? '{}', true) ?: []; $hang = function (array $L) use ($b) { foreach ($L as $i => $z) if ($z['id'] === $b['id']) return $i + 1; return 0; };
      ra(['ok' => true, 'thang' => date('n/Y'), 'chung' => array_slice($B['chung'] ?? [], 0, 20), 'hs' => array_slice($B['hs'] ?? [], 0, 20), 'toi' => ve($b), 'h1' => $hang($B['chung'] ?? []), 'h2' => $hang($B['hs'] ?? [])]);
    case 'tatca':   /* mọi Boo có tài khoản. Nhân viên thấy thêm giáo viên và ngày nghỉ để lọc */
      $b = toi($d); $la = $b['l'] !== 'h' && !laKhach($b); $cho = json_decode(kv('cho') ?? '{}', true) ?: xepCho(); ra(['ok' => true, 'cap' => CAP, 'bo' => array_map(fn($z) => ve($z) + (isset($cho[$z['id']]) ? ['nha' => nha((int)$cho[$z['id']])] : []) + ($la ? veNv($z) + ['gv' => $z['gv'], 'an' => (int)$z['an']] : []), q('SELECT * FROM boo WHERE hd=1 AND l IN ("h","t") ORDER BY nang+them DESC, id')->fetchAll()), 'vp' => array_map(fn($z) => ve($z), q('SELECT * FROM boo WHERE hd=1 AND l IN ("o","d") ORDER BY l DESC, n')->fetchAll())]);
    case 'tk':   /* bảng Thống kê bài tập, video: chỉ giáo viên, TA, văn phòng, Admin; học sinh và tài khoản nuôi Boo không xem được. Trả số đang có ngay, số cũ thì lấy lại phía sau (dang = 1, trang hỏi lại) */
      $b = toi($d); if ($b['l'] === 'h' || laKhach($b)) loi('Phần này dành cho giáo viên và văn phòng.'); $luc = (int)kv('tk_luc'); $CAN_TK = time() - $luc >= NGHI_TK;
      ra(['ok' => true, 'luc' => $luc, 'dang' => $CAN_TK ? 1 : 0, 'thang' => date('Y-m'), 'tk' => json_decode(kv('tk') ?? '{}')]);
    case 'lx':
      $b = toi($d); if ($b['l'] !== 'h') loi('Lì xì dành cho học sinh.'); xongWs($b, 'mở lì xì'); $L = lixi($b); ra(['ok' => true, 'cap' => CAP[(int)$b['cap']], 'cau' => array_map(fn($c) => cauRa($b, $c), $L)]);
    case 'lx_tl':
      $b = toi($d); if ($b['l'] !== 'h') loi('Lì xì dành cho học sinh.'); $ng = date('Y-m-d'); $c = q('SELECT stt,ma,kq FROM lx WHERE boo=? AND ngay=? AND stt=?', [$b['id'], $ng, (int)($d['s'] ?? 0)])->fetch(); if (!$c) loi('Lì xì hôm nay đã đổi. Con mở lại nhé.', 'ngay');
      $i = (int)explode(':', $c['ma'])[1]; $dung = chamCau($b, $c, $d['dap'] ?? null); $gr = 0;
      if (q('UPDATE lx SET kq=? WHERE boo=? AND ngay=? AND stt=? AND kq IS NULL', [$dung ? 1 : 0, $b['id'], $ng, $c['stt']])->rowCount()) { if ($dung) $gr = ghiGr($b['id'], 'lixi', 'lx|' . $ng . '|' . $c['stt'], 1); } else $dung = (int)q('SELECT kq FROM lx WHERE boo=? AND ngay=? AND stt=?', [$b['id'], $ng, $c['stt']])->fetchColumn() === 1;
      $b = q('SELECT * FROM boo WHERE id=?', [$b['id']])->fetch(); ra(['ok' => true, 'dung' => $dung, 'i' => $i, 'gr' => $gr, 'g' => gr($b), 'them' => (int)$b['them']]);
    case 'gv_lam':   /* giáo viên, TA, văn phòng làm bài Cambridge từ Movers trở lên: mỗi bài giữ lần cao nhất, như học sinh */
      $b = toi($d); if ($b['l'] !== 't' && $b['l'] !== 'o') loi('Dành cho giáo viên, văn phòng.'); $ma = is_string($d['ma'] ?? null) ? $d['ma'] : ''; $g = (int)($d['gr'] ?? 0);
      if (!preg_match('~^[\w/#.%-]{3,140}$~', $ma) || !preg_match('~/(movers|flyers|ket|pet|fce)(?=[/\-\d#.]|$)~i', $ma, $m) || $g < 1 || $g > (preg_match('~^(.+/t/[\w-]+/full)/(L|RW?)$~', $ma, $fu) ? GR_FULL[strtolower($m[1])][0] : GR_GV[strtolower($m[1])])) ra(['ok' => true, 'gr' => 0, 'g' => gr($b)]);
      db()->beginTransaction(); $cu = (int)q('SELECT gr FROM gv_bai WHERE boo=? AND ma=? FOR UPDATE', [$b['id'], $ma])->fetchColumn(); $them = max(0, $g - $cu);
      if ($them) { q('INSERT INTO gv_bai(boo,ma,gr) VALUES(?,?,?) ON DUPLICATE KEY UPDATE gr=VALUES(gr)', [$b['id'], $ma, $g]); q('UPDATE boo SET nang=nang+?, an=? WHERE id=?', [$them, time(), $b['id']]); } else q('UPDATE boo SET an=? WHERE id=?', [time(), $b['id']]);
      if ($fu) { $F = GR_FULL[strtolower($m[1])]; $S = q('SELECT gr FROM gv_bai WHERE boo=? AND ma IN (?,?,?)', [$b['id'], $fu[1] . '/L', $fu[1] . '/R', $fu[1] . '/RW'])->fetchAll(PDO::FETCH_COLUMN); if (count($S) === 2) { $g2 = (int)round(array_sum($S) / (2 * $F[0]) * $F[1]); $cu = (int)q('SELECT gr FROM gv_bai WHERE boo=? AND ma=? FOR UPDATE', [$b['id'], $fu[1] . '/de'])->fetchColumn(); if ($g2 > $cu) { q('INSERT INTO gv_bai(boo,ma,gr) VALUES(?,?,?) ON DUPLICATE KEY UPDATE gr=VALUES(gr)', [$b['id'], $fu[1] . '/de', $g2]); q('UPDATE boo SET nang=nang+? WHERE id=?', [$g2 - $cu, $b['id']]); $them += $g2 - $cu; } } }
      db()->commit(); ra(['ok' => true, 'gr' => $them, 'g' => gr($b) + $them]);
    case 'dau_moi':
      $b = toi($d); $nb = laNb($b); $z = q('SELECT * FROM boo WHERE id=? AND hd=1 AND l IN (' . ($nb ? '"t","o"' : '"h"') . ')', [chu($d['id'] ?? '', 16)])->fetch(); if (!$z || $z['id'] === $b['id']) loi($nb ? 'Bạn chọn một người nhé.' : 'Con chọn một bạn nhé.'); $cap = $nb ? max(2, min(5, (int)($d['cap'] ?? 4))) : max(1, (int)$z['cap']);   /* giáo viên, TA, văn phòng đấu với nhau, chọn Movers, Flyers, KET hoặc PET */ if (!$nb && (int)$z['cap'] < (int)$b['cap']) loi('Con thách đấu bạn cùng cấp độ hoặc cao hơn nhé.'); if ((int)$z['vuon'] < time() - TRONG_VUON) loi($z['n'] . ' vừa ra khỏi vườn.');
      q('SELECT GET_LOCK("vuon_dau",5)'); dauDuoc($b, true); dauDuoc($z, false); q('INSERT INTO tran(a,b,cap,luc) VALUES(?,?,?,?)', [$b['id'], $z['id'], $cap, time()]); $id = (int)db()->lastInsertId(); q('SELECT RELEASE_LOCK("vuon_dau")'); ra(['ok' => true, 'tran' => tranRa(q('SELECT * FROM tran WHERE id=?', [$id])->fetch(), $b['id'])]);
    case 'dau_tl':
      $b = toi($d); $id = (int)($d['id'] ?? 0); $r = q('SELECT * FROM tran WHERE id=? AND (a=? OR b=?)', [$id, $b['id'], $b['id']])->fetch(); if (!$r || $r['tt'] !== 'moi') loi('Lời mời này không còn.');
      if (empty($d['ok'])) { q('UPDATE tran SET tt="tuchoi", xong=?, xa=?, xb=? WHERE id=? AND tt="moi"', [time(), $r['a'] === $b['id'] ? 1 : 0, 1, $id]); ra(['ok' => true]); }
      if ($r['b'] !== $b['id']) loi('Con chờ bạn đồng ý nhé.'); if ((int)$r['luc'] < time() - MOI_HAN - 5) loi('Lời mời đã hết hạn.'); if ($b['l'] === 'h' && $b['ws'] !== date('Y-m-d')) loi('Con làm xong worksheets rồi mới thách đấu nhé.', 'ws');
      $P = PART[(int)$r['cap']]; $bai = $P[1][random_int(0, count($P[1]) - 1)] . '/b' . random_int(1, 100); q('UPDATE tran SET tt="choi", bat=?, bai=? WHERE id=? AND tt="moi"', [time(), $bai, $id]); ra(['ok' => true, 'tran' => tranRa(q('SELECT * FROM tran WHERE id=?', [$id])->fetch(), $b['id'])]);
    case 'dau_nop':   /* lần nộp đầu của mỗi bé */
      $b = toi($d); $id = (int)($d['id'] ?? 0); $s = (int)($d['s'] ?? -1); $n = (int)($d['n'] ?? 0); $r = q('SELECT * FROM tran WHERE id=? AND (a=? OR b=?)', [$id, $b['id'], $b['id']])->fetch(); if (!$r) loi('Không thấy trận này.'); if ($n < 3 || $n > 20 || $s < 0 || $s > $n) loi('Điểm không đúng.');
      if ($r['tt'] === 'choi' && time() - (int)$r['bat'] <= DAU_HAN + 10) { $c = $r['a'] === $b['id'] ? 'a' : 'b'; q("UPDATE tran SET d$c=?, t$c=? WHERE id=? AND tt=\"choi\" AND d$c IS NULL", [$s, $n, $id]); } chotTran($id);
      $b = q('SELECT * FROM boo WHERE id=?', [$b['id']])->fetch(); ra(['ok' => true, 'them' => (int)$b['them'], 'tran' => tranRa(q('SELECT * FROM tran WHERE id=?', [$id])->fetch(), $b['id'])]);
    case 'dau_xem': $b = toi($d); $id = (int)($d['id'] ?? 0); chotTran($id); $r = q('SELECT * FROM tran WHERE id=? AND (a=? OR b=?)', [$id, $b['id'], $b['id']])->fetch(); if (!$r) loi('Không thấy trận này.'); if (!empty($d['da'])) q('UPDATE tran SET ' . ($r['a'] === $b['id'] ? 'xa' : 'xb') . '=1 WHERE id=?', [$id]); $b = q('SELECT * FROM boo WHERE id=?', [$b['id']])->fetch(); ra(['ok' => true, 'them' => (int)$b['them'], 'tran' => tranRa($r, $b['id']), 'goi' => laNb($b) ? goiNb($b) : goiRa($b)]);
    case 'thu':   /* giỏ từ của bé; w: thu thêm một từ; moi: đã học hết từ trong vườn thì bắt đầu vòng mới; kq: {từ: 1 đúng, 0 sai} khi chơi xong */
      $b = toi($d); if ($b['l'] !== 'h') loi('Giỏ từ dành cho học sinh.'); $t = giaTu($b['id']); $w = $d['w'] ?? null; if ($w !== null) xongWs($b, 'thu hoạch từ');
      if (is_string($w) && !in_array($w, $t['gio'], true)) {
        if (!in_array($w, array_column(kho()['tu'], 0), true)) loi('Không thấy từ này.'); if ($t['xong'] || count($t['gio']) >= 5) loi('Hôm nay con thu đủ 5 từ rồi.', 'du'); if (in_array($w, $t['hoc'], true)) loi('Từ này con học rồi. Con tìm từ khác nhé.', 'roi');
        $t['gio'][] = $w; cauTu($t, $b['id']);
      } elseif (!empty($d['moi']) && count($t['hoc']) >= 20) { $t['hoc'] = []; cauTu($t, $b['id']); }
      elseif (is_array($d['kq'] ?? null) && !$t['xong'] && count($t['gio']) >= 5) {
        foreach ($t['gio'] as $w) { $t['hoc'] = array_values(array_diff($t['hoc'], [$w])); $t['sai'] = array_values(array_diff($t['sai'], [$w])); $t[empty($d['kq'][$w]) ? 'sai' : 'hoc'][] = $w; } $t['xong'] = 1; cauTu($t, $b['id']);
      }
      ra(['ok' => true, 'thu' => $t]);
    case 'lop_goi':   /* Teacher gọi một lớp của mình */
      $b = toi($d); if ($b['l'] !== 't' || $b['gv'] === '') loi('Nút này dành cho giáo viên.'); $lop = chu($d['lop'] ?? '', 40);
      $L = q('SELECT id FROM boo WHERE l="h" AND hd=1 AND gv=? AND lop=?', [$b['gv'], $lop])->fetchAll(PDO::FETCH_COLUMN); if (!$L) loi('Lớp này không có trong danh sách của Teacher.');
      $m = json_decode(kv('cho') ?? '{}', true) ?: []; $X = []; foreach ($L as $id) if (isset($m[$id])) $X[] = nha((int)$m[$id])[0]; sort($X); $W = 1500 * max(1, (int)kv('khu')); $x0 = $X ? $X[intdiv(count($X), 2)] : 750;
      suaGoi(function ($G) use ($b, $lop, $x0, $W) { $cu = $G[$b['id']] ?? null; unset($G[$b['id']]); if ($cu && $cu['lop'] === $lop) $x = $cu['x']; else { $x = max(500, min($W - 500, $x0)); for ($i = 1; $i < 12 && array_filter($G, fn($g) => abs($g['x'] - $x) < 850); $i++) $x = 500 + ($x - 500 + 900) % ($W - 999); }
        /* gọi lại: bạn đã về thì giữ chỗ, bạn chưa về thì nhận thông báo lần nữa */
        $G[$b['id']] = ['ma' => $b['id'] . time(), 'n' => $b['n'], 'g' => gr($b), 'lop' => $lop, 'x' => $x, 'y' => 890, 'luc' => time(), 'tl' => $cu && $cu['lop'] === $lop ? array_filter($cu['tl']) : [], 'bang' => $cu && $cu['lop'] === $lop ? $cu['bang'] ?? '' : '']; return $G; });
      ra(['ok' => true, 'goi' => goiRa($b)]);
    case 'nb_goi':   /* Admin gọi giáo viên, TA, văn phòng lại chỗ Boo của mình */
      $b = toi($d); if ($b['l'] !== 'd') loi('Nút này dành cho Admin.'); $lop = '@' . chu($d['ai'] ?? '', 16);
      if (($lop[1] ?? '') === '+') { $C = array_slice(array_unique(array_filter(explode(',', substr((string)$d['ai'], 1)), fn($x) => preg_match('/^[0-9a-f]{16}$/', $x))), 0, 150); $C = $C ? q('SELECT id FROM boo WHERE hd=1 AND l IN ("t","o") AND id IN (' . implode(',', array_fill(0, count($C), '?')) . ') ORDER BY id', array_values($C))->fetchAll(PDO::FETCH_COLUMN) : []; if (!$C) loi('Bạn chọn ít nhất một người nhé.'); $lop = count($C) === 1 ? '@' . $C[0] : '@+' . implode(',', $C); }
      elseif (!in_array($lop, ['@all', '@t', '@ta', '@o'], true) && !q('SELECT 1 FROM boo WHERE id=? AND hd=1 AND l IN ("t","o")', [substr($lop, 1)])->fetchColumn()) loi('Không thấy người này.');
      $W = 1500 * max(1, (int)kv('khu')); $x = max(320, min($W - 320, (int)$b['x'])); $y = max(420, min(1300, (int)$b['y']));
      suaGoi(function ($G) use ($b, $lop, $x, $y) { $cu = $G[$b['id']] ?? null; $con = $cu && $cu['lop'] === $lop && !empty($cu['tl']); $G[$b['id']] = ['ma' => $b['id'] . time(), 'n' => $b['n'], 'g' => 0, 'lop' => $lop, 'x' => $x, 'y' => $y, 'luc' => time(), 'tl' => $con ? array_filter($cu['tl']) : [], 'bang' => $cu && $cu['lop'] === $lop ? $cu['bang'] ?? '' : '']; return $G; });
      ra(['ok' => true, 'goi' => goiRa($b)]);
    case 'lop_tl':   /* bé trả lời: về lớp, hoặc chờ một chút */
      $b = toi($d); $ma = (string)($d['ma'] ?? ''); $co = !empty($d['ok']);
      suaGoi(function ($G) use ($b, $ma, $co) { foreach ($G as &$g) if ($g['ma'] === $ma && thuocGoi($b, $g['lop'])) $g['tl'][$b['id']] = $co ? (($g['tl'][$b['id']] ?? 0) ?: 1 + max([0, ...array_values($g['tl'])])) : 0; unset($g); return $G; });
      ra(['ok' => true, 'goi' => laNb($b) ? goiNb($b) : goiRa($b)]);
    case 'lop_xong': $b = toi($d); suaGoi(function ($G) use ($b) { unset($G[$b['id']]); return $G; }); ra(['ok' => true]);
    case 'phong': $b = toi($d); ra(['ok' => true, 'phong' => phongRa($b, (string)($d['ph'] ?? ''))]);
    case 'phong_bang':   /* người gọi ghi bảng */
      $b = toi($d); $ma = (string)($d['ph'] ?? ''); $s = is_string($d['s'] ?? null) ? preg_replace(['/\r\n?/', '/[\x00-\x09\x0b-\x1f<>]+/u', '/\n{3,}/'], ["\n", ' ', "\n\n"], $d['s']) ?? '' : ''; $s = mb_substr(trim($s), 0, 400);
      suaGoi(function ($G) use ($b, $ma, $s) { if (isset($G[$b['id']]) && $G[$b['id']]['ma'] === $ma) { $G[$b['id']]['bang'] = $s; $G[$b['id']]['luc'] = time(); } return $G; }); $r = phongRa($b, $ma); if (!$r || !$r['la']) loi('Phòng này đã đóng.'); ra(['ok' => true, 'phong' => $r]);
    case 'phong_chat':
      $b = toi($d); $ma = (string)($d['ph'] ?? ''); $g = phongCua($b, $ma); $la = $b['l'] === 'h'; if (!$g) loi('Phòng này đã đóng.'); $s = chu($d['s'] ?? '', $la ? 80 : 200); if ($s === '') loi($la ? 'Con viết gì đó nhé.' : 'Bạn viết gì đó nhé.'); if ($la) { xongWs($b, 'chat'); locBe($b, $s); }
      $p = phongP($g); q('INSERT INTO chat(boo,s,luc,an,p) VALUES(?,?,?,?,?)', [$b['id'], $s, time(), $p === '' ? 3 : 4, $p]); ra(['ok' => true, 'phong' => phongRa($b, $ma)]);
    case 'chat':
      $b = toi($d); if (laKhach($b)) loi('Tài khoản nuôi Boo không dùng khung chat này.'); xongWs($b, 'chat'); $s = chu($d['s'] ?? '', 80); if ($s === '') loi('Con viết gì đó nhé.'); locBe($b, $s);
      if (is_string($d['cho'] ?? null) && $d['cho'] !== $b['id'] && $z = q('SELECT n FROM boo WHERE id=? AND hd=1', [$d['cho']])->fetchColumn()) $s = '@' . $z . ' ' . mb_substr($s, 0, 78 - mb_strlen($z));   /* bấm bong bóng trên đầu một bạn: tin gửi cả vườn, có tên bạn đó ở đầu */
      q('INSERT INTO chat(boo,s,luc) VALUES(?,?,?)', [$b['id'], $s, time()]); ra(['ok' => true, 'chat' => chatRa((int)($d['ch'] ?? 0), false)]);
    case 'nb_chat': $b = toi($d); if ($b['l'] === 'h' || laKhach($b)) loi('Khung này dành cho giáo viên.'); $s = chu($d['s'] ?? '', 200); if ($s === '') loi('Bạn viết gì đó nhé.'); q('INSERT INTO chat(boo,s,luc,an) VALUES(?,?,?,3)', [$b['id'], $s, time()]); ra(['ok' => true, 'nb' => nbRa((int)($d['nb'] ?? 0))]);
    case 'bao': $b = toi($d); q('INSERT IGNORE INTO bao(chat,boo,luc) SELECT id,?,? FROM chat WHERE id=? AND an<>3', [$b['id'], time(), (int)($d['id'] ?? 0)]); ra(['ok' => true]);
    case 'ql':   /* Office, Dashboard: tin 3 ngày gần nhất, tin bị báo và bị chặn, bé đang dừng chat, từ cấm thêm */
      $b = toi($d); phaiNv($b); ra(['ok' => true, 'tin' => q('SELECT c.id,c.boo,b.n,b.lop,b.l,c.s,c.luc,IF(c.an>3,c.an-4,c.an) an,c.p,(SELECT COUNT(*) FROM bao WHERE chat=c.id) bao FROM chat c JOIN boo b ON b.id=c.boo WHERE c.luc>? AND c.an<>3 AND c.p NOT LIKE "nb|%" ORDER BY c.id DESC LIMIT 200', [time() - 259200])->fetchAll(), 'cam' => q('SELECT id,n,lop,cam FROM boo WHERE cam>?', [time()])->fetchAll(), 'tu' => json_decode(kv('tucam') ?? '[]', true)]);
    case 'ql_an': $b = toi($d); phaiNv($b); q('UPDATE chat SET an=?+IF(an>3,4,0) WHERE id=? AND (an<2 OR an>3) AND p NOT LIKE "nb|%"', [empty($d['hien']) ? 1 : 0, (int)($d['id'] ?? 0)]); ra(['ok' => true]);
    case 'ql_cam': $b = toi($d); phaiNv($b); q('UPDATE boo SET cam=? WHERE id=? AND l IN ("h","t")', [empty($d['gio']) ? time() - 1 : time() + 3600 * min(720, max(1, (int)$d['gio'])), chu($d['id'] ?? '', 16)]); ra(['ok' => true]);
    case 'ql_tu': $b = toi($d); phaiNv($b); $T = array_values(array_unique(array_filter(array_map(fn($x) => mb_strtolower(chu($x, 30)), is_array($d['tu'] ?? null) ? array_slice($d['tu'], 0, 200) : [])))); kv('tucam', json_encode($T, JSON_UNESCAPED_UNICODE)); ra(['ok' => true, 'tu' => $T]);
    default: loi('Lệnh không đúng.');
  }
} catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); error_log('vuon: ' . $e->getMessage() . ' ' . $e->getLine()); http_response_code(500); echo '{"ok":false,"error":"Vườn đang bận. Con thử lại sau ít phút nhé."}'; }
