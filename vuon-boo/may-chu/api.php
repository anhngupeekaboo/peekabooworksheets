<?php
/* 🧧 Máy chủ Vườn Boo (chạy trên Hostinger: anhngupeekaboo.com/vuon/api.php, PHP 8.3 + MySQL). Bản gốc nằm ở vuon-boo/may-chu, sửa xong phải chép lên máy chủ.
   Khoá và mật khẩu cơ sở dữ liệu nằm trong file vuon-cauhinh.php NGOÀI thư mục web, không có trong kho: ['db'=>..., 'u'=>..., 'p'=>..., 'khoa'=>khoá chung với Apps Script (VUON_KHOA), 'ep'=>địa chỉ Apps Script].
   Họ tên đầy đủ của bé không rời Google: Apps Script (lệnh vuon_ds) chỉ gửi mã băm, tên gọi, nickname, lớp, gr.
   gr của một Boo = nang (Các bài đã làm, từ tab 🍰 Nuôi Boo, hoặc bài KET trở lên của giáo viên) + them (sổ gr của vườn: lì xì, thách đấu). */
declare(strict_types=1);
date_default_timezone_set('Asia/Ho_Chi_Minh');
header('Access-Control-Allow-Origin: *'); header('Content-Type: application/json; charset=utf-8'); header('Cache-Control: no-store'); header('X-Robots-Tag: noindex'); header('X-LiteSpeed-Cache-Control: no-cache');
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') { header('Access-Control-Allow-Headers: Content-Type'); exit; }
$CH = require (getenv('VUON_CH') ?: dirname(__DIR__, 2) . '/vuon-cauhinh.php');
const NGHI_DONG_BO = 175, TRONG_VUON = 25, HAN_TT = 150;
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
function ve(array $b): array { return ['id' => $b['id'], 'n' => $b['n'], 'l' => $b['l'], 'g' => nv($b) ? 0 : gr($b), 'th' => nv($b) ? 0 : thang($b), 'cap' => (int)$b['cap'], 'lop' => $b['lop']]; }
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
  $S = 'SELECT id,n,l,lop,cap,nang,them,goc,them_thang,thang FROM boo WHERE hd=1 AND l IN ("h","t") AND nang-goc+them_thang>0 ORDER BY nang-goc+them_thang DESC, nang+them DESC, id';
  $L = array_map('ve', q($S)->fetchAll()); $hs = array_values(array_filter($L, fn($b) => $b['l'] === 'h'));
  kv('bang', json_encode(['luc' => time(), 'chung' => $L, 'hs' => $hs], JSON_UNESCAPED_UNICODE));
}
/* lấy danh sách bé và gr từ Apps Script, tối đa 3 phút một lần, chạy sau khi đã trả lời người dùng */
function dongBo(): string {
  global $CH; if (!q('SELECT GET_LOCK("vuon_dongbo",0)')->fetchColumn()) return 'đang chạy';
  try {
    if (time() - (int)kv('db_luc') < NGHI_DONG_BO) return 'còn mới'; kv('db_luc', (string)time());
    sangThang(); xepHang();
    $c = curl_init($CH['ep']); curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode(['type' => 'vuon_ds', 'khoa' => $CH['khoa']]), CURLOPT_HTTPHEADER => ['Content-Type: text/plain;charset=utf-8'], CURLOPT_FOLLOWLOCATION => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 90]);
    $r = json_decode((string)curl_exec($c), true); if (empty($r['ok']) || empty($r['hs']) || !is_array($r['hs'])) { kv('db_loi', date('c')); return 'lỗi'; }
    $t = date('Y-m'); $dau = kv('db_xong') === null; $luot = time(); $S = db()->prepare('INSERT INTO boo(id,l,n,goi,nick,khop,lop,gv,cap,nang,goc,thang,an,hd,luot) VALUES(?,"h",?,?,?,?,?,?,?,?,?,?,?,1,?) ON DUPLICATE KEY UPDATE n=VALUES(n),goi=VALUES(goi),nick=VALUES(nick),khop=VALUES(khop),lop=VALUES(lop),gv=VALUES(gv),cap=VALUES(cap),nang=GREATEST(nang,VALUES(nang)),an=GREATEST(an,VALUES(an)),hd=1,luot=VALUES(luot)');
    db()->beginTransaction();
    foreach ($r['hs'] as $h) {   /* [mã, tên gọi, nickname, [các lớp], lớp, giáo viên, gr, lần cuối làm bài (giây)] */
      [$id, $goi, $nick, $lops, $lop, $gv, $nang, $an] = $h; $nang = max(0, (int)$nang);
      $S->execute([substr((string)$id, 0, 16), chu($nick ?: $goi, 24), chu($goi, 60), chu($nick, 30), mb_substr('|' . implode('|', array_map(fn($x) => preg_replace('/^GRF/', '', gon((string)$x)), (array)$lops)) . '|', 0, 250), chu($lop, 40), chu($gv, 40), capCua((string)$lop), $nang, $dau ? $nang : 0, $t, (int)$an, $luot]);
    }
    q('UPDATE boo SET hd=0 WHERE l="h" AND luot<>?', [$luot]); db()->commit(); kv('db_xong', date('c')); xepHang(); return count($r['hs']) . ' bé';
  } catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); error_log('vuon: ' . $e->getMessage()); return 'lỗi'; }
  finally { q('SELECT RELEASE_LOCK("vuon_dongbo")'); }
}
function xong(): void {
  global $CAN_DONG_BO; if (!$CAN_DONG_BO) return; $CAN_DONG_BO = false;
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
      $id = substr(md5('nv|' . $v['l'] . '|' . $v['id']), 0, 16); q('INSERT INTO boo(id,l,n,goi,nick,khop,lop,gv,cap,nang,goc,thang,an,hd,luot) VALUES(?,?,?,"","","","",?,5,0,0,?,0,1,0) ON DUPLICATE KEY UPDATE n=VALUES(n),gv=VALUES(gv),hd=1', [$id, $v['l'], chu($v['n'], 24), $v['l'] === 't' ? chu($v['id'], 40) : '', date('Y-m')]);
      $b = q('SELECT * FROM boo WHERE id=?', [$id])->fetch(); ra(['ok' => true, 't' => phieu($id, 2), 'toi' => ve($b) + ['gv' => $b['gv']], 'them' => (int)$b['them']]);
    case 'tt':   /* báo trạng thái từ trang làm bài, vòng quay; lấy về gr của vườn */
      $b = toi($d); $l = ['lam' => 'lam', 'quay' => 'quay'][$d['l'] ?? ''] ?? ''; q('UPDATE boo SET ttl=?, tt=?, tt_luc=? WHERE id=?', [$l, $l ? chu($d['c'] ?? '', 40) : '', time(), $b['id']]); ra(['ok' => true, 'them' => (int)$b['them'], 'g' => gr($b)]);
    case 'xem':   /* nhịp trong vườn: gửi chỗ đứng của mình, nhận mọi Boo đang có mặt */
      $b = toi($d); $x = max(70, min(1430, (int)($d['x'] ?? 750))); $y = max(330, min(840, (int)($d['y'] ?? 600))); $l = ['lam' => 'lam', 'quay' => 'quay', 'hoi' => 'hoi'][$d['l'] ?? ''] ?? '';
      if (empty($d['ra'])) q('UPDATE boo SET x=?, y=?, vuon=?' . ($l || $b['ttl'] === 'hoi' || $b['ttl'] === 'quay' ? ', ttl=' . db()->quote($l) . ', tt=' . db()->quote($l ? chu($d['c'] ?? '', 40) : '') . ', tt_luc=' . time() : '') . ' WHERE id=?', [$x, $y, time(), $b['id']]); else { q('UPDATE boo SET vuon=0 WHERE id=?', [$b['id']]); ra(['ok' => true]); }
      $L = q('SELECT * FROM boo WHERE hd=1 AND id<>? AND (vuon>? OR tt_luc>? AND ttl<>"") ORDER BY vuon DESC LIMIT 60', [$b['id'], time() - TRONG_VUON, time() - HAN_TT])->fetchAll();
      $B = json_decode(kv('bang') ?? '{}', true) ?: []; $con = max(1, NGHI_DONG_BO + 5 - (time() - (int)($B['luc'] ?? 0)));
      ra(['ok' => true, 'toi' => ve($b) + ($b['l'] === 't' ? ['gv' => $b['gv']] : []), 'them' => (int)$b['them'], 'con' => $con, 'top' => array_map(fn($z) => [$z['id'], $z['n'], $z['th']], array_slice($B['chung'] ?? [], 0, 3)), 'bo' => array_map(fn($z) => ve($z) + ['x' => (int)$z['x'], 'y' => (int)$z['y'], 'on' => $z['vuon'] > time() - TRONG_VUON ? 1 : 0, 'tt' => $z['ttl'] && $z['tt_luc'] > time() - HAN_TT ? [$z['ttl'], $z['tt']] : null], $L)]);
    case 'bang':   /* hai bảng xếp hạng của tháng */
      $b = toi($d); $B = json_decode(kv('bang') ?? '{}', true) ?: []; $hang = function (array $L) use ($b) { foreach ($L as $i => $z) if ($z['id'] === $b['id']) return $i + 1; return 0; };
      ra(['ok' => true, 'thang' => date('n/Y'), 'chung' => array_slice($B['chung'] ?? [], 0, 20), 'hs' => array_slice($B['hs'] ?? [], 0, 20), 'toi' => ve($b), 'h1' => $hang($B['chung'] ?? []), 'h2' => $hang($B['hs'] ?? [])]);
    case 'tatca':   /* mọi Boo có tài khoản. Nhân viên thấy thêm giáo viên và ngày nghỉ để lọc */
      $b = toi($d); $la = $b['l'] !== 'h'; ra(['ok' => true, 'cap' => CAP, 'bo' => array_map(fn($z) => ve($z) + ($la ? ['gv' => $z['gv'], 'an' => (int)$z['an']] : []), q('SELECT * FROM boo WHERE hd=1 AND l IN ("h","t") ORDER BY nang+them DESC, id')->fetchAll())]);
    case 'lx':
      $b = toi($d); if ($b['l'] !== 'h') loi('Lì xì dành cho học sinh.'); $L = lixi($b); ra(['ok' => true, 'cap' => CAP[(int)$b['cap']], 'cau' => array_map(fn($c) => cauRa($b, $c), $L)]);
    case 'lx_tl':
      $b = toi($d); if ($b['l'] !== 'h') loi('Lì xì dành cho học sinh.'); $ng = date('Y-m-d'); $c = q('SELECT stt,ma,kq FROM lx WHERE boo=? AND ngay=? AND stt=?', [$b['id'], $ng, (int)($d['s'] ?? 0)])->fetch(); if (!$c) loi('Lì xì hôm nay đã đổi. Con mở lại nhé.', 'ngay');
      $i = (int)explode(':', $c['ma'])[1]; $dung = chamCau($b, $c, $d['dap'] ?? null); $gr = 0;
      if (q('UPDATE lx SET kq=? WHERE boo=? AND ngay=? AND stt=? AND kq IS NULL', [$dung ? 1 : 0, $b['id'], $ng, $c['stt']])->rowCount()) { if ($dung) $gr = ghiGr($b['id'], 'lixi', 'lx|' . $ng . '|' . $c['stt'], 1); } else $dung = (int)q('SELECT kq FROM lx WHERE boo=? AND ngay=? AND stt=?', [$b['id'], $ng, $c['stt']])->fetchColumn() === 1;
      $b = q('SELECT * FROM boo WHERE id=?', [$b['id']])->fetch(); ra(['ok' => true, 'dung' => $dung, 'i' => $i, 'gr' => $gr, 'g' => gr($b), 'them' => (int)$b['them']]);
    case 'gv_lam':   /* giáo viên làm bài Cambridge từ KET trở lên: mỗi bài giữ lần cao nhất, như học sinh */
      $b = toi($d); if ($b['l'] !== 't') loi('Dành cho giáo viên.'); $ma = is_string($d['ma'] ?? null) ? $d['ma'] : ''; $g = (int)($d['gr'] ?? 0);
      if (!preg_match('~^[\w/#.%-]{3,140}$~', $ma) || !preg_match('~/(ket|pet|fce)(?=[/\-\d#.]|$)~i', $ma) || $g < 1 || $g > 10) ra(['ok' => true, 'gr' => 0, 'g' => gr($b)]);
      db()->beginTransaction(); $cu = (int)q('SELECT gr FROM gv_bai WHERE boo=? AND ma=? FOR UPDATE', [$b['id'], $ma])->fetchColumn(); $them = max(0, $g - $cu);
      if ($them) { q('INSERT INTO gv_bai(boo,ma,gr) VALUES(?,?,?) ON DUPLICATE KEY UPDATE gr=VALUES(gr)', [$b['id'], $ma, $g]); q('UPDATE boo SET nang=nang+?, an=? WHERE id=?', [$them, time(), $b['id']]); } else q('UPDATE boo SET an=? WHERE id=?', [time(), $b['id']]);
      db()->commit(); ra(['ok' => true, 'gr' => $them, 'g' => gr($b) + $them]);
    default: loi('Lệnh không đúng.');
  }
} catch (Throwable $e) { if (db()->inTransaction()) db()->rollBack(); error_log('vuon: ' . $e->getMessage() . ' ' . $e->getLine()); http_response_code(500); echo '{"ok":false,"error":"Vườn đang bận. Con thử lại sau ít phút nhé."}'; }
