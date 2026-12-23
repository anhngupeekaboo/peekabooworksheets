"""Mock Test theo Day của từng cấp (lấy từ lesson plan gốc): chỉ link đề, KHÔNG ghi mật khẩu / tài khoản ở đây (repo công khai).
MOCK[slug] = {Day: [(tên hiển thị, đường dẫn trong cambridge/bank/)]}. Khoá GRF KET: ba phần 1, 2, 3 dùng chung lịch mock test."""
import html


def _t(level, *plan):
    """plan: (Day, số đề[, phần thi])"""
    out = {}
    for day, n, *part in plan:
        out.setdefault(day, []).append((f'Mock Test {n}' + (f' · {part[0]}' if part else ''), f'{level}/de-{n:02d}/'))
    return out


def _lr(level, *nums):
    """đề thi 2 buổi: buổi 8 + 9, 18 + 19, 28 + 29 (Listening trước, Reading & Writing sau)"""
    p = []
    for d, n in zip((8, 18, 28), nums): p += [(d, n, 'Listening'), (d + 1, n, 'Reading & Writing')]
    return _t(level, *p)


def _two(level, n):
    """KET, PET Compact: mỗi buổi một phần thi, buổi 28 Listening, buổi 29 Reading & Writing"""
    return _t(level, (28, n, 'Listening'), (29, n, 'Reading & Writing'))


def _mini(prefix, *days): return {d: [(f'KET Mini Test (Day {d} paper)' if d == 28 else f'KET Mini Test · Day {d}', f'ket-compact/{prefix}-d{d}/')] for d in days}


MOCK = {
    'starters-b': _t('starters', (23, 1)),
    'starters-c': _t('starters', (23, 2)),
    'movers-c': _t('movers', (29, 1)),
    'flyers-c': _t('flyers', (29, 1)),
    'grf-starters-a': _t('starters', (23, 3)),
    'grf-starters-b': _t('starters', (23, 4)),
    'grf-starters-c': _t('starters', (7, 5), (15, 6), (23, 7)),
    'grf-movers-a': _lr('movers', 2, 3, 4),
    'grf-movers-b': _t('movers', (9, 5), (19, 6), (29, 7)),
    'grf-movers-c': _lr('movers', 8, 9, 10),
    'grf-flyers-a': _lr('flyers', 2, 3, 4),
    'grf-flyers-b': _lr('flyers', 5, 6, 7),
    'grf-flyers-c': {**_lr('flyers', 8, 9, 10), **_t('flyers', (21, 11, 'Listening'), (22, 11, 'Reading & Writing'), (23, 12, 'Listening'), (24, 12, 'Reading & Writing'))},
    'ket-a': {**_mini('a', 21), 27: _mini('a', 28)[28], **_two('ket', 1)},
    'ket-b': {**_mini('b', 7, 14, 21), 27: _mini('b', 28)[28], **_two('ket', 2)},
    'ket-c': {**_mini('c', 7, 14, 21), 27: _mini('c', 28)[28], **_two('ket', 3)},
    'grf-ket-a': _lr('ket', 4, 5, 6),
    'grf-ket-b': _lr('ket', 7, 8, 9),
    'grf-ket-c': _lr('ket', 10, 11, 12),
    'pet-a': _two('pet', 1),
    'pet-b': _two('pet', 2),
    'pet-c': _two('pet', 3),
}


def links(slug, day):
    """HTML link đề của một Day ('' nếu Day đó không có mock test)"""
    return ''.join(f'<p style="margin:0 0 8px"><a class=full href="../cambridge/bank/{u}" target=_blank rel=noopener>📝 {html.escape(t)}</a></p>'
                   for t, u in MOCK.get(slug, {}).get(day, []))
