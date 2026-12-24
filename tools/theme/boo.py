#!/usr/bin/env python3
"""Vẽ bộ mascot Boo cho mọi web Peekaboo: mỗi trang / dạng bài một dáng theo chủ đề.
Chạy: python3 tools/theme/boo.py  ->  theme/boo/<tên>.png (cạnh dài 400px, nền trong, cắt sát) + các bản sao tên cũ (COPY) + theme/img/boo-*.svg (có chuyển động).
Cần Playwright (node). Vẽ vài dáng: thêm tên sau lệnh. Thêm dáng: thêm một dòng vào POSES, dùng bộ phận trong boo_lib.py."""
import base64, io, os, subprocess, sys, tempfile
from boo_lib import *
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../..'))

# tay hay dùng (bên trái màn hình; bên phải = R(...))
R = flip
def hold(x, y, hand='grip', r=62, mn=64, **k):   # ôm đồ vật trước bụng: tay đi ra từ mép bụng như sticker gốc
    x = max(x, mn); return arm([(min(x - 24, 50), 193), (x - 14, 206), (x, y)], hand, r, 14, 11, **k)
def up(x=2, y=122, hand='wave', r=-14, **k): return arm([(44, 200), (8, 180), (x, y)], hand, r, 19, 11, **k)   # giơ tay
def fore(x, y, hand='grip', r=16, x0=44, **k): return arm([(x0 - 6, 262), (x0, 226), (x, y)], hand, r, 18, 12, clip=True, **k)   # tay đi lên từ dưới
def rest(): return arm([(46, 200), (66, 210), (90, 204)], 'mitt', 66, 13, 11)   # tay để trước bụng
def cheek(x=70, y=182): return fore(x, y, 'mitt', -6, x0=66, flipx=-1)
def low(o, k=.84): return at(132, 240, 0, f'<g transform="translate(-132 -240)">{o}</g>', s=k)   # thu nhỏ, hạ thấp để không che miệng
GLAS = glasses()
SCARF = path('M40 166Q132 204 224 166L229 188Q132 226 34 188Z', ORG, ORGD, 4)
FOXHOOD = path('M30 96Q18 40 34 -22Q66 -8 88 12Q132 -2 176 12Q198 -8 230 -22Q246 40 234 96Q222 28 132 26Q42 28 30 96Z', '#FF8A3C', '#D9621A', 5) + path('M42 -2Q58 6 70 18Q54 26 44 40Q38 20 42 -2ZM222 -2Q206 6 194 18Q210 26 220 40Q226 20 222 -2Z', '#FFE3CC')
HAT = path('M10 52Q132 -6 254 52Q262 64 246 66Q132 26 18 66Q2 64 10 52Z', '#5EA83A', GRND, 5) + path('M66 34Q72 -34 132 -34T198 34Q132 14 66 34Z', '#74BF4C', GRND, 5) + path('M66 34Q67 24 70 14Q132 -6 194 14Q197 24 198 34Q132 14 66 34Z', '#FFC21A', ORGD, 3.5)
BERET = path('M44 44Q24 16 66 -8Q118 -34 178 -10Q220 10 214 38Q132 8 44 44Z', NAVY, NAVYD, 5) + path('M126 -24Q124 -38 134 -42', 'none', NAVYD, 8) + path('M72 6Q98 -12 128 -13', 'none', '#6C80CE', 6)
GOG = path('M36 62Q132 18 228 62', 'none', '#7A4A26', 13) + ''.join(ell(x, 38, 31, 24, '#A8DDF7', r, '#8B5A32', 8) + path(f'M{x-15} 34Q{x-10} 24 {x} 23', 'none', W, 5) for x, r in ((94, -8), (170, 8)))
BAND = path('M42 74Q132 36 222 74L227 94Q132 56 36 94Z', RED, REDD, 4) + at(38, 86, 0, path('M0 0Q-34 -30 -52 -18Q-44 2 0 4Z', RED, REDD, 4), path('M0 2Q-34 12 -40 36Q-16 38 4 10Z', RED, REDD, 4), ell(0, 3, 9, 11, RED, 0, REDD, 4))
PIRATE = path('M20 62Q18 8 74 0Q108 -44 132 -44T190 0Q246 8 244 62Q132 10 20 62Z', NAVY, NAVYD, 5) + ell(132, -10, 14, 13, W) + rect(124, -2, 16, 10, 4, W) + ell(127, -11, 3.6, 4, NAVYD) + ell(137, -11, 3.6, 4, NAVYD)
PACK = rect(-16, 96, 70, 112, 26, RED, REDD, 6) + path('M-6 140H26', 'none', REDD, 5)
STRAP = lambda: path('M52 126Q82 156 70 206', 'none', REDD, 17) + path('M52 126Q82 156 70 206', 'none', RED, 10)
MAP = at(132, 212, 0, path('M-62 -34L-22 -26L20 -36L62 -28V34L20 26L-22 36L-62 28Z', '#E4F2CF', '#8DB36A', 4.5), path('M-22 -26V36M20 -36V26', 'none', '#BAD6A0', 3.5), path('M-52 14Q-36 -14 -12 4T34 -6', 'none', SKYD, 5), path('M40 -18l10 10M50 -18l-10 10', 'none', REDD, 5), path('M-10 20Q0 8 10 18Z', GRN))
KEY = at(134, 200, 44, path('M0 -24V66M0 62H20M0 44H16', 'none', ORGD, 20), path('M0 -24V66M0 62H20M0 44H16', 'none', '#FFC21A', 12), ell(0, -46, 26, 26, 'none', 0, ORGD, 20), ell(0, -46, 26, 26, 'none', 0, '#FFC21A', 12), path('M-20 -62Q-12 -72 0 -72', 'none', '#FFF0A8', 5))
CASE = lambda x, y, s=1: at(x, y, -4, path('M-16 -30V-42Q-16 -48 -10 -48H10Q16 -48 16 -42V-30', 'none', ORGD, 8), rect(-42, -30, 84, 62, 11, ORG, ORGD, 5), path('M-24 -28V30M24 -28V30', 'none', '#FFC36B', 6), star5(0, 2, .7, W, 'none'), s=s)
BOARD = at(270, 86, 5, rect(-46, -42, 92, 78, 9, '#2F7A4F', '#B8763A', 8), text(0, 8, 'ABC', W, 34), c='q')
CLIP = paper(132, 204, -3, rect(-18, -54, 36, 17, 6, '#9FB2DE', '#6D80B8', 3.5) + CHECK, 84, 92, '#fff', '#C08A4A')
CHART = paper(132, 206, 3, path('M-30 30H32', 'none', '#9FB2DE', 5) + rect(-26, 4, 14, 24, 3, ORG) + rect(-6, -12, 14, 40, 3, GRN) + rect(14, -28, 14, 56, 3, NAVY), 90, 86)
TABLET = at(132, 206, 0, rect(-54, -38, 108, 76, 12, NAVYD, '#182457', 4), rect(-45, -30, 90, 60, 6, SKY), path('M-12 -18L20 0L-12 18Z', W, W, 5))
ROCKET = lambda x, y, r=18, s=1: at(x, y, r, path('M-10 34Q0 66 10 34Z', ORG, RED, 4), path('M-16 10L-32 32L-14 30ZM16 10L32 32L14 30Z', RED, REDD, 4), path('M0 -50Q24 -24 16 34H-16Q-24 -24 0 -50Z', W, '#9FB2DE', 4.5), path('M0 -50Q14 -36 17 -20H-17Q-14 -36 0 -50Z', RED, REDD, 4), ell(0, -2, 9, 9, SKY, 0, NAVY, 4), s=s, c='q')
PALETTE = at(98, 208, -8, path('M-48 6Q-50 -34 4 -36Q52 -34 50 0Q46 18 26 12Q12 10 14 24Q10 38 -8 36Q-44 32 -48 6Z', '#E9C08C', '#A8713A', 5), ell(-26, -6, 8, 8, RED), ell(-6, -20, 8, 8, SKY), ell(18, -18, 8, 8, GRN), ell(-22, 16, 8, 8, NAVY), ell(34, -2, 7, 7, '#B48BE0'))
BRUSH = lambda x, y, r: at(x, y, r, path('M0 40V-16', 'none', '#8B5524', 11), path('M0 40V-16', 'none', '#C98A4B', 6), rect(-8, -28, 16, 14, 3, '#C3CBE4', '#7F8BB8', 3), path('M-9 -28Q-12 -46 2 -60Q14 -44 9 -28Z', RED, REDD, 3.5))
MAIL = at(132, 206, -3, rect(-56, -36, 112, 74, 9, W, '#9FB2DE', 5), path('M-52 -30L0 10L52 -30', 'none', '#9FB2DE', 5), heart(0, 4, .8, RED, 0, REDD))
FRAME = at(132, 204, 3, rect(-56, -42, 112, 84, 9, SKY, '#C98A4B', 10), ell(28, -18, 10, 10, '#FFD94A'), path('M-50 36L-20 -8L6 22L22 4L50 36Z', GRN, GRND, 3))
NEWS = paper(132, 206, 0, rect(-46, -30, 92, 15, 4, NAVY) + rect(-46, -6, 38, 34, 4, SKY) + path('M4 -2H44M4 11H44M4 24H30', 'none', '#A9B6D6', 5), 116, 84, '#fff', '#9FB2DE')
CAMERA = at(132, 208, 0, rect(-44, -28, 88, 60, 12, NAVY, NAVYD, 5), rect(-18, -40, 36, 16, 6, NAVY, NAVYD, 5), ell(0, 3, 22, 22, W, 0, '#9FB2DE', 4), heart(0, 3, .72, RED), ell(32, -14, 5, 5, '#FFC21A'))
MEGA = lambda x, y, r=0: at(x, y, r, path('M-30 -12L30 -38V38L-30 12Z', RED, REDD, 5), ell(30, 0, 10, 38, '#FFD0D6', 0, REDD, 5), rect(-46, -15, 22, 30, 8, W, '#C9B3B8', 4), path('M-18 16L-10 38H4L-2 12', W, '#C9B3B8', 4))
CAL = at(132, 206, -3, rect(-48, -40, 96, 82, 11, W, '#9FB2DE', 5), path('M-48 -16V-29Q-48 -40 -37 -40H37Q48 -40 48 -29V-16Z', RED, REDD, 5), path('M-24 -48V-32M24 -48V-32', 'none', NAVYD, 7), *[rect(x, y, 15, 12, 4, c) for x, y, c in ((-34, -7, SKY), (-8, -7, '#FFD94A'), (18, -7, SKY), (-34, 15, '#FFD94A'))], star5(18, 21, .95), )
CARD = paper(132, 204, 3, star5(0, -14, 1.35) + path('M-24 18h48M-16 32h32', 'none', '#C9D3EC', 5.5), 82, 92, '#FFFBEA', ORG)
TEST = paper(108, 206, -5, CHECK, 78, 90)
FLASH = lambda: at(86, 200, -9, rect(-31, -42, 62, 82, 10, W, RED, 6), text(0, 8, 'A', RED, 50), c='sl') + at(178, 200, 9, rect(-31, -42, 62, 82, 10, W, NAVY, 6), text(0, 8, 'B', NAVY, 50), c='sr')
LAPTOP = at(132, 212, 0, rect(-52, -40, 104, 66, 9, NAVYD, '#182457', 4), rect(-44, -33, 88, 52, 5, '#E8F3FF'), plane(0, -6, 0, .72), path('M-64 26H64L58 38H-58Z', '#C3CBE4', '#7F8BB8', 4))
NOTEB = at(98, 212, -9, rect(-36, -36, 72, 74, 8, SKY, SKYD, 5), rect(-24, -26, 50, 54, 4, W), path('M-16 -14h34M-16 0h34M-16 14h20', 'none', '#A9B6D6', 4.5))
FLAG = lambda x, y, r=0: at(x, y, r, path('M0 48V-52', 'none', '#8B5524', 10), path('M2 -52Q26 -62 40 -48T74 -46L64 -26L72 -8Q52 -2 38 -12T2 -12Z', RED, REDD, 4.5), star5(32, -30, .75, W, 'none'))
TEARS = path('M66 122Q58 160 66 206Q80 212 92 206Q96 162 100 124ZM198 122Q206 160 198 206Q184 212 172 206Q168 162 164 124Z', '#A8DDF7', SKY, 3)
LAUGHT = at(48, 128, 40, path('M0 -20Q20 4 0 16Q-20 4 0 -20Z', '#A8DDF7', SKY, 3)) + at(216, 128, -40, path('M0 -20Q20 4 0 16Q-20 4 0 -20Z', '#A8DDF7', SKY, 3))
ZZZ = f'<g class="q">{text(232, 26, "Z", GRN, 48, 10)}{text(214, 62, "z", GRN, 32, -6)}</g>'
QM = f'<g class="q">{text(246, 58, "?", ORG, 88, 10)}</g>'
HEARTS = heart(240, 26, 1.25, PINK, 14) + heart(264, 66, .9, PINK, 20)

# tên: (sau lưng, mắt + miệng (+ kính), trước, nghiêng°)
POSES = {
    # ----- cấp độ -----
    'starters': (PACK, e_shine() + m_big(), STRAP() + R(up(c='wv')) + hold(74, 200, 'mitt', 20) + spark(290, 66, 40), -3),
    'movers': ('', e_open(0, 4) + m_big(), HAT + low(MAP) + hold(66, 210) + R(hold(66, 210)), 3),
    'flyers': ('', e_wink() + m_big(), SCARF + path('M206 182Q246 190 266 226L238 236Q226 210 196 202Z', ORG, ORGD, 4) + GOG + plane(276, 74, -8) + R(up(-2, 124, 'grip', -6, c='wv')) + rest(), -4),
    'ket': ('', e_happy() + m_big(), low(KEY) + hold(92, 212, 'grip', 58) + R(hold(72, 208, 'grip', 58)) + star4(16, 40) + star4(246, 20, .8), 3),
    'pet': ('', e_open(3, 0) + m_big(), BERET + CASE(30, 214) + arm([(48, 158), (18, 150), (28, 172)], 'mitt', 172, 16, 11) + R(up(0, 142, 'thumb', -8, c='wv')) + spark(290, 92, 62), -3),
    'fce': ('', e_happy() + m_big(), cap(132, 12, -6) + trophy(274, 78, 10) + R(up(-4, 142, 'grip', -10, c='')) + rest(), -3),
    'ielts': ('', e_wink() + m_big(), phones('#4F66C4', NAVYD) + globe(132, 212) + hold(84, 214, 'mitt', 50) + R(hold(84, 214, 'mitt', 50)), 3),
    # ----- cổng giáo viên, văn phòng -----
    'teacher': (BOARD, GLAS + e_happy() + m_big(), at(214, 128, 38, path('M0 40V-40', 'none', '#8B5524', 8)) + R(fore(50, 164, 'grip', 12)) + cover(98, 200, -8, NAVY, NAVYD, .62) + hold(64, 218), -2),
    'office': ('', GLAS + e_open(2, 6, 13) + m_smile(), low(CLIP) + hold(80, 212) + pencil(206, 172, 26, .82) + R(fore(60, 186, 'grip', 14, c='wv')), 2),
    'center': ('', e_wink() + m_big(), low(CHART) + hold(76, 212) + R(hold(76, 212)) + star4(248, 24) + star4(20, 34, .75), -2),
    'report': ('', e_shine() + m_open(), low(CARD) + hold(80, 212) + R(hold(80, 212)) + HEARTS, 3),
    'plan': ('', GLAS + e_happy() + m_open(), low(CAL) + hold(74, 212) + R(hold(74, 212)), -3),
    'road': ('', e_open(5, -3) + m_big(), FLAG(246, 78, 2) + R(up(18, 134, 'grip', -4)) + at(98, 214, -5, f'<g transform="translate(-132 -212)">{MAP}</g>', s=.82) + hold(48, 212), -3),
    # ----- kĩ năng, dạng bài -----
    'listen': ('', e_closed() + m_open(), phones() + arm([(48, 212), (16, 186), (22, 150)], 'mitt', 16) + R(rest()) + note(270, 30, 8, 1.15) + note(-8, 44, -10, .8), 4),
    'read': ('', e_open(0, 8) + m_open(), book(132, 208) + hold(66, 216) + R(hold(66, 216)), -2),
    'write': ('', e_open(5, 8) + m_tongue(), NOTEB + hold(56, 220) + pencil(196, 192, 24) + R(fore(62, 196, 'grip', 22, c='')), 3),
    'speak': ('', e_happy() + m_big(144), at(196, 178, -34, mic(0, 0)) + R(fore(56, 210, 'grip', 22)) + up(4, 130, 'wave', -20, c='wv') + note(268, 64, 8), 3),
    'match': ('', e_tight() + m_big(), f'<g class="sl">{puz(94, 206, -6, RED, REDD, .95)}{hold(50, 216, "grip", 66, mn=50)}</g><g class="sr">{puz(176, 206, 6, NAVY, NAVYD, .95)}{R(hold(50, 216, "grip", 66, mn=50))}</g>', 0),
    'pairs': ('', ell(91, 104, 25, 26, W) + ell(95, 106, 14, 15, G) + ell(100, 101, 4.6, 4.6, W) + ell(180, 106, 31, 32, W) + ell(181, 108, 19, 20, G) + ell(188, 100, 6.5, 6.5, W) + ell(174, 117, 3, 3, W) + m_small(), f'<g class="wv">{mag(182, 106, -14, 1.12)}{R(fore(62, 184, "grip", 12))}</g>' + rest(), -3),
    'flash': ('', e_shine() + m_open(), FLASH() + hold(48, 228, 'grip', 66, mn=48) + R(hold(48, 228, 'grip', 66, mn=48)), 0),
    'quiz': ('', e_open(5, -6) + m_smile(), QM + TEST + hold(62, 220) + pencil(206, 184, 26, .86) + R(fore(60, 190, 'grip', 20, c='wv')), -2),
    'gram': ('', glasses(NAVY) + e_open(0, 6, 13) + m_open(), book(132, 210, 0, GRN, GRND) + hold(66, 218) + R(hold(66, 218)), 2),
    'day': ('', e_happy() + m_big(), cap(132, 12, 5) + R(up(c='wv')) + cover(98, 200, -8, RED, REDD, .66) + hold(64, 218), -3),
    'spell': ('', e_open(-4, 5) + m_big(), block(100, 218, 'A', RED, REDD, -5) + block(150, 226, 'B', SKY, SKYD, 4) + f'<g class="sl">{block(188, 176, "C", ORG, ORGD, 10)}{R(fore(54, 196, "grip", 40))}</g>' + hold(54, 224, mn=54), -2),
    'tick': ('', e_wink() + m_big(), paper(132, 214, -3, path('M-26 0l18 20 34-40', 'none', GRN, 13), 86, 72) + hold(76, 214) + R(hold(76, 214)), 3),
    'colour': ('', e_shine() + m_open(), BERET.replace(NAVY, RED).replace(NAVYD, REDD).replace('#6C80CE', '#FFB7C0') + PALETTE + hold(50, 216) + BRUSH(212, 164, 20) + R(fore(52, 186, 'grip', 16, c='')), -3),
    'chat': ('', e_happy() + m_big(), bubble(272, 44, NAVY, NAVYD, 6, 1.05, path('M-14 -12h28M-14 0h18', 'none', W, 6), -1) + bubble(-6, 70, ORG, ORGD, -8, .78, heart(0, -6, .7, W)) + R(up(6, 142, 'wave', -10, c='wv')) + rest(), -2),
    'news': ('', GLAS + e_open(0, 8, 13) + m_o(), low(NEWS) + hold(62, 214) + R(hold(62, 214)), 2),
    'sign': ('', e_open(6, 0) + m_big(), sign(262, 124, 4) + R(arm([(38, 200), (14, 186), (4, 172)], 'grip', -40)) + rest(), -3),
    'mail': ('', e_heart() + m_open(), low(MAIL) + hold(66, 214) + R(hold(66, 214)), -3),
    'photo': ('', e_shine() + m_smile(), low(FRAME) + hold(64, 214) + R(hold(64, 214)), 3),
    'pirate': ('', e_wink() + m_big(), PIRATE + low(MAP) + hold(66, 210) + R(hold(66, 210)), -3),
    # ----- góc tự học -----
    'razkids': ('', e_shine() + m_big(), cover(122, 212, 4, SKY, SKYD, .8, at(30, -2, 0, star5(0, 0, .9))) + ROCKET(268, 62) + hold(64, 214) + R(hold(68, 216)), -3),
    'tablet': ('', e_open(0, 7) + m_big(), phones('#FF9A1F', ORGD) + low(TABLET) + hold(68, 214) + R(hold(68, 214)), 2),
    'fox': ('', e_happy() + m_open(), FOXHOOD + book(132, 212, 0, NAVY, NAVYD, .95) + hold(68, 218) + R(hold(68, 218)), -3),
    '123': ('', e_tight() + m_big(), block(88, 216, '1', RED, REDD, -5, .92) + block(132, 220, '2', GRN, GRND, 2, .92) + block(176, 216, '3', SKY, SKYD, 6, .92) + hold(44, 224, 'grip', 66, mn=44) + R(hold(44, 224, 'grip', 66, mn=44)), 2),
    'laptop': ('', e_open(0, 8) + m_big(), low(LAPTOP) + hold(62, 226, 'mitt', 60) + R(hold(62, 226, 'mitt', 60)), -2),
    'camera': ('', e_wink() + m_big(), low(CAMERA) + hold(82, 212) + R(hold(82, 212)) + HEARTS, 3),
    'mega': ('', e_open(4, 0) + m_big(), MEGA(214, 170, -16) + R(fore(62, 208, 'grip', 10)) + up(4, 130, 'point', -8, c='wv') + spark(284, 128, 70), -3),
    # ----- khen, cổ vũ, biểu cảm -----
    'cheer': ('', e_tight() + m_big(), R(arm([(38, 196), (14, 176), (8, 142)], 'mitt', -8, 19, 12)) + arm([(38, 196), (14, 176), (8, 142)], 'mitt', -8, 19, 12) + pom(4, 120) + pom(260, 120) + spark(44, 12, -36) + spark(220, 12, 36), 0),
    'trophy': ('', e_happy() + m_big(), trophy(132, 212, 0, .8) + hold(82, 216) + R(hold(82, 216)) + star4(18, 40) + star4(248, 30, .85), 3),
    'fighting': ('', e_open(0, 3, 13) + line('M62 72L108 86', G, 7) + line('M202 72L156 86', G, 7) + m_smile(), BAND + fore(62, 192, 'fist', 6, c='') + R(arm([(38, 200), (6, 184), (8, 138)], 'fist', -4, 19, 12, c='wv')) + spark(288, 92, 48), -3),
    'thinking': ('', e_open(6, -7) + line('M68 68Q90 54 110 66', G, 6) + line('M154 74Q176 72 196 78', G, 6) + m_small(), QM + fore(116, 192, 'point', 36, x0=74) + R(rest()), 4),
    'wink': ('', e_wink() + m_big(), R(fore(58, 192, 'thumb', -6, s=1.1, c='wv')) + rest() + spark(258, 150, 64), -3),
    'love': ('', e_happy() + m_smile(), heart(132, 211, 2.3, RED, 0, REDD) + path('M98 184Q104 172 116 173', 'none', '#FFC4CB', 7) + hold(84, 214, 'mitt', 58) + R(hold(84, 214, 'mitt', 58)) + heart(14, 78, 1, PINK, -16) + heart(-2, 116, .8, PINK, -22), 3),
    'hearteyes': ('', e_heart() + m_big(), cheek(64, 188) + R(cheek(64, 188)) + HEARTS, -3),
    'cute': ('', e_shine() + m_small(), cheek(70, 184) + R(cheek(70, 184)) + HEARTS, 4),
    'stars': ('', e_star() + m_big(), up(2, 126, 'wave', -14, c='') + R(up(2, 126, 'wave', -14, c='wv')) + star4(30, 28, 1.1) + star4(238, 24, .9), 0),
    'idea': ('', e_open(5, -4) + m_big(), bulb(262, 34, 12, 1.05) + rays(268, 26) + R(up(6, 140, 'point', -4, c='wv')) + rest(), -3),
    'cool': ('', path('M48 84Q90 78 126 88Q132 90 138 88Q174 78 216 84Q216 128 178 128Q148 128 140 100Q132 95 124 100Q116 128 86 128Q48 128 48 84Z', G, GD, 4) + path('M66 92L84 90L68 116ZM156 92L174 90L158 116Z', W, 'none', 0, 'opacity=".85"') + line('M118 152Q138 164 154 146', G, 6), R(fore(58, 196, 'thumb', -6, s=1.05, c='wv')) + rest() + star4(238, 28, 1.2), 4),
    'laugh': ('', e_tight() + m_big(), LAUGHT + hold(94, 206, 'mitt', 68) + R(hold(94, 212, 'mitt', 68)), -5),
    'face': ('', e_happy() + m_big(), '', 0),   # nhỏ, thay logo con thỏ cạnh chữ PEEKABOO
    'giggle': ('', e_happy() + ell(132, 152, 9, 6, G), fore(110, 180, 'mitt', 26, x0=68) + R(fore(110, 180, 'mitt', 26, x0=68)), 4),
    'wow': ('', e_shine() + m_o(), cheek(62, 178) + R(cheek(62, 178)) + spark(20, 26, -36) + spark(244, 26, 36), 0),
    'shocked': ('', e_open(0, 0, 9) + m_o(), cheek(54, 180) + R(cheek(54, 180)) + at(222, 78, -8, path('M0 -20Q20 4 0 16Q-20 4 0 -20Z', '#A8DDF7', SKY, 3)) + spark(26, 24, -36), 3),
    'sleepy': ('', e_closed() + m_o(), hold(94, 206, 'mitt', 72) + R(hold(94, 208, 'mitt', 72)) + ZZZ, 5),
    'cry': ('', e_sad() + m_sad(), TEARS + cheek(70, 214) + R(cheek(70, 214)), 0),
}
# ----- Boo hài: nhắc deadline (office/boo.js) -----
def half(x, dx=0, cut=16): return ell(x, 104, 25, 26, W) + ell(x + dx, 108, 14, 15, G) + ell(x + dx + 5, 103, 4.6, 4.6, W) + path(f'M{x-28} {104-28}H{x+28}V{104-28+cut}Q{x} {104-28+cut+5} {x-28} {104-28+cut}Z', F) + line(f'M{x-26} {104-26+cut}Q{x} {104-22+cut} {x+26} {104-26+cut}', G, 6)
def swirl(x): return ell(x, 104, 27, 28, W, 0, G, 4) + line('M' + 'L'.join(f'{n(x + math.cos(i*.42)*(1+i*.62))} {n(104 + math.sin(i*.42)*(1+i*.62))}' for i in range(34)), G, 4.6)
YELL = path('M88 142Q132 136 176 142Q186 146 181 164C174 198 154 212 132 212S90 198 83 164Q78 146 88 142Z', G) + path('M98 190Q132 162 166 190Q152 212 132 212T98 190Z', O) + path('M98 145Q132 141 166 145L162 154Q132 150 102 154Z', W)
ANGRY = line('M62 66L110 84', G, 8) + line('M202 66L154 84', G, 8)
PUFF = lambda x, y, r, s=1: at(x, y, r, ell(0, 0, 15, 13, W, 0, '#B9C4E3', 4), ell(17, -9, 11, 10, W, 0, '#B9C4E3', 4), ell(-6, 0, 9, 8, W), ell(12, -5, 8, 7, W), s=s, c='q')
SWEAT = lambda x, y, r=0, s=1: at(x, y, r, path('M0 -20Q20 4 0 16Q-20 4 0 -20Z', '#A8DDF7', SKY, 3), s=s)
CLOCK = at(132, -8, -8, ell(-30, -34, 17, 13, RED, -36, REDD, 5), ell(30, -34, 17, 13, RED, 36, REDD, 5), path('M-24 32L-34 46M24 32L34 46', 'none', NAVYD, 9), ell(0, 0, 41, 41, W, 0, RED, 10), ell(0, 0, 45, 45, 'none', 0, REDD, 3), path('M0 0V-24M0 0L-20 -8', 'none', NAVYD, 7), ell(0, 0, 5, 5, NAVYD))
ROSE = at(150, 158, 0, path('M-34 4Q0 -4 40 2', 'none', GRND, 8), path('M-34 4Q0 -4 40 2', 'none', GRN, 4), path('M8 0Q14 -18 28 -16Q24 0 8 0Z', GRN, GRND, 3), ell(56, -2, 19, 18, RED, 0, REDD, 4.5), path('M46 -4Q50 -16 60 -12Q70 -4 60 4Q50 8 52 -2Q56 -8 61 -3', 'none', REDD, 4))
TURBAN = path('M38 58Q24 6 84 -14Q132 -46 180 -14Q240 6 226 58Q132 16 38 58Z', '#7B5CC9', '#573D9B', 5) + path('M60 40Q104 -16 176 -16M44 46Q70 -2 118 -24M96 26Q160 -2 210 26', 'none', '#A48BE6', 5) + ell(132, 14, 15, 17, RED, 0, ORGD, 6) + path('M132 -8Q120 -50 146 -66Q160 -40 138 -8Z', SKY, SKYD, 4)
TURBAN = at(0, 6, 0, TURBAN)
BALL = at(132, 206, 0, path('M-36 34H36L28 16H-28Z', '#7B5CC9', '#573D9B', 5), ell(0, -6, 40, 40, '#BFE6FF', 0, SKYD, 5), path('M-24 -14Q-18 -32 0 -34', 'none', W, 7), text(4, 10, '?', '#573D9B', 46), star4(-18, 8, .5), star4(22, -22, .5))
CONF = ''.join(f'<rect x="{x}" y="{y}" width="11" height="17" rx="3" fill="{c}" transform="rotate({r} {x} {y})"/>' for x, y, r, c in ((-6, 30, 20, RED), (24, -10, -30, SKY), (66, -34, 40, GRN), (196, -34, -20, ORG), (240, -4, 30, PINK), (272, 40, -15, NAVY), (290, 88, 25, GRN)))
PARTY = at(134, 16, 8, path('M-34 22L2 -62L38 22Q2 36 -34 22Z', PINK, REDD, 5), path('M-22 -4L22 -16M-30 14L32 4', 'none', W, 7), pom(2, -62, .45), s=.9)
POSES.update({
    'dieu': ('', f'<g class="ey">{half(91, 7, 20)}{half(173, 7, 20)}</g>' + line('M150 62Q176 46 200 60', G, 7) + line('M68 74Q90 66 110 74', G, 6) + line('M112 150Q134 160 154 146', G, 6), ROSE + fore(70, 196, 'mitt', 16) + R(up(4, 140, 'wave', -10, c='wv')) + heart(12, 60, .9, PINK, -16), -5),
    'het': ('', e_tight() + ANGRY + YELL, up(0, 116, 'mitt', 20) + R(up(0, 116, 'mitt', 20)) + spark(-20, 60, -70, s=1.15) + spark(284, 60, 70, s=1.15) + spark(132, -28, 0), 0),
    'boc': (PUFF(22, 22, -150, 1.15) + PUFF(242, 22, -30, 1.15), e_open(0, 5, 12) + ANGRY + ell(66, 141, 22, 14, '#F98A78') + ell(198, 141, 22, 14, '#F98A78') + path('M104 152Q132 142 160 152Q164 168 158 172Q132 164 106 172Q100 168 104 152Z', W, G, 5) + path('M118 149V169M132 147V167M146 149V169', 'none', G, 3.5), fore(62, 196, 'fist', 6) + R(fore(62, 196, 'fist', 6)) + PUFF(-14, -8, -150, .8) + PUFF(278, -8, -30, .8), 0),
    'nan': ('', e_shine(0, -3) + line('M62 70Q78 56 98 60', G, 7) + line('M202 70Q186 56 166 60', G, 7) + path('M112 152Q122 144 132 152T152 152', 'none', G, 6), arm([(46, 214), (84, 224), (122, 196)], 'mitt', 8, 15, 12) + R(arm([(46, 214), (84, 224), (122, 196)], 'mitt', 8, 15, 12)) + SWEAT(228, 72, -12) + SWEAT(36, 78, 12, .8), 5),
    'dongho': ('', e_open(0, 0, 8) + line('M66 68Q84 56 104 64', G, 6) + line('M198 68Q180 56 160 64', G, 6) + path('M100 154L110 146L120 156L132 146L144 156L154 146L164 154', 'none', G, 6), CLOCK + spark(56, -26, -50) + spark(208, -30, 50) + cheek(50, 176) + R(cheek(50, 176)) + SWEAT(232, 96, -14) + SWEAT(30, 100, 14, .85), 3),
    'xiu': ('', f'<g class="ey">{swirl(91)}{swirl(173)}</g>' + path('M112 150Q132 142 152 150', 'none', G, 6) + path('M136 148Q150 146 152 144Q160 164 150 170Q138 170 136 148Z', O, G, 3.5), arm([(44, 196), (16, 200), (-6, 206)], 'mitt', 200, 16, 11) + R(arm([(44, 196), (16, 192), (-6, 188)], 'mitt', 250, 16, 11)) + star4(70, -8, .9) + star4(132, -24, 1.1) + star4(196, -8, .9), 9),
    'bietuot': ('', e_wink() + m_big(144), TURBAN + low(BALL, .86) + arm([(44, 200), (30, 214), (62, 196)], 'wave', 40, 15, 11) + R(arm([(44, 200), (30, 214), (62, 196)], 'wave', 40, 15, 11)) + star4(-6, 60, 1.1) + star4(272, 50, 1.2), -2),
    'quay': ('', path('M48 84Q90 78 126 88Q132 90 138 88Q174 78 216 84Q216 128 178 128Q148 128 140 100Q132 95 124 100Q116 128 86 128Q48 128 48 84Z', RED, REDD, 4) + path('M66 92L84 90L68 116ZM156 92L174 90L158 116Z', W, 'none', 0, 'opacity=".85"') + m_big(), PARTY + up(0, 116, 'wave', -20, c='wv') + R(arm([(40, 200), (60, 216), (88, 200)], 'mitt', 60, 15, 11)) + CONF, -7),
})
# tên cũ còn được các trang, video, PDF dùng -> dáng mới
CAM = 'cambridge/assets/mascot/%s.png'
COPY = {CAM % k: v for k, v in dict(cheer='cheer', cool='cool', cute='cute', fighting='fighting', glasses='read', hearteyes='hearteyes', idea='idea', laugh='laugh', love='love', music='listen', shocked='shocked', sleepy='sleepy', stars='stars', surprised='wow', thinking='thinking', wink='wink').items()}
COPY.update({'superkids/assets/mascot/e%s.png' % k: v for k, v in {'01': 'trophy', '02': 'stars', '03': 'wink', '04': 'cute', '07': 'love', '13': 'thinking', '14': 'cheer'}.items()})
COPY.update({'goc-tu-hoc/img/boo-%s.webp' % k: v for k, v in dict(razkids='razkids', acellus='tablet', littlefox='fox', tak12='quiz', tienganh123='123', flyer='laptop', fb='camera', luuy='mega', chon='sign', road='road', mini='hearteyes', hero='listen').items()})
COPY.update({'giaovien/pnx/img/%s.webp' % k: v for k, v in dict(glasses='report', happy='wink', laugh='trophy').items()})
COPY.update({'lesson-plan-themes/img/m-%s.png' % k: v for k, v in dict(cry='cry', giggle='giggle', glasses='teacher', hat='movers', headphones='listen', laugh='laugh', search='pairs', sleepy='sleepy', wow='wow').items()})
KIDS = ('day', 'flash', 'match', 'pairs', 'quiz', 'speak', 'gram', 'spell', 'listen')

VB = (-64, -76, 392, 352.8)
CSS = '''.ey{animation:b 4.5s infinite;transform-origin:132px 104px}.wv{animation:w 1.7s ease-in-out infinite;transform-origin:210px 215px}.sl{animation:l 1.9s ease-in-out infinite}.sr{animation:r 1.9s ease-in-out infinite}.q{animation:q 1.8s ease-in-out infinite}
@keyframes b{0%,94%,100%{transform:none}97%{transform:scaleY(.1)}}@keyframes w{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(3deg)}}@keyframes l{50%{transform:translate(4px,-3px)}}@keyframes r{50%{transform:translate(-4px,-3px)}}@keyframes q{50%{opacity:.45}}
#still:target *{animation:none!important}@media (prefers-reduced-motion:reduce){*{animation:none!important}}'''


def svg(name, anim=False, box=None):
    back, face, front, tilt = POSES[name]
    inner = f'<g transform="rotate({tilt} 132 240)"><clipPath id="base"><path d="M-200 -200H464V213H250Q250 219 240 222Q132 252 24 222Q14 219 14 213H-200Z"/></clipPath>{back}{path(BODY, Y)}{path(BELLY, F)}{CHEEK}{NOSE}{face}{front}</g>'
    # viền trắng sticker: nở đều quanh hình, góc tròn
    flt = '<defs><filter id="o" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="4"/><feGaussianBlur stdDeviation="3.6"/><feComponentTransfer result="d"><feFuncA type="linear" slope="9" intercept="-1.5"/></feComponentTransfer><feFlood flood-color="#fff"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'
    return f'<svg id="still" xmlns="http://www.w3.org/2000/svg" viewBox="{" ".join(n(v) for v in box or VB)}" width="{n(400 if not box else box[2])}" height="{n(360 if not box else box[3])}">' + (f'<style>{CSS}</style>' if anim else '') + f'{flt}<g filter="url(#o)">{inner}</g></svg>'


def main(names, preview=None):
    from PIL import Image
    js = '''const{chromium}=require('playwright');const fs=require('fs');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:400,height:360},deviceScaleFactor:2});
for(const f of fs.readdirSync(process.argv[2]).filter(f=>f.endsWith('.svg'))){await p.setContent('<body style="margin:0">'+fs.readFileSync(process.argv[2]+'/'+f,'utf8'));await p.screenshot({path:process.argv[2]+'/'+f.replace('.svg','.png'),omitBackground:true})}await b.close()})()'''
    with tempfile.TemporaryDirectory() as t:
        for k in names: open(f'{t}/{k}.svg', 'w').write(svg(k))
        open(f'{t}/r.js', 'w').write(js); subprocess.run(['node', f'{t}/r.js', t], check=True)
        im = {k: Image.open(f'{t}/{k}.png').convert('RGBA') for k in names}
        for k, a in im.items():
            x0, y0, x1, y1 = a.getbbox()
            if min(x0, y0, 800 - x1, 720 - y1) < 2: print('chạm mép:', k, (x0, y0, x1, y1))
    if preview:
        c = 6; s = 300; o = Image.new('RGB', (c * s, -(-len(names) // c) * 280), '#BCD0E6')
        for i, k in enumerate(names): a = im[k].resize((s, 270), 1); o.paste(a, (i % c * s, i // c * 280), a)
        o.save(preview); return
    small, box = {}, {}   # cắt sát hình như bộ sticker cũ
    for k, a in im.items():
        x0, y0, x1, y1 = a.getbbox(); x0, y0, x1, y1 = max(0, x0 - 4), max(0, y0 - 4), min(800, x1 + 4), min(720, y1 + 4); u = VB[2] / 800
        box[k] = (VB[0] + x0 * u, VB[1] + y0 * u, (x1 - x0) * u, (y1 - y0) * u); s = 400 / max(x1 - x0, y1 - y0)
        small[k] = a.crop((x0, y0, x1, y1)).resize((round((x1 - x0) * s), round((y1 - y0) * s)), Image.LANCZOS)
    def put(rel, k):
        f = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(f), exist_ok=True)
        if rel.endswith('.webp'): small[k].save(f, quality=90, method=6)
        else: small[k].quantize(256, method=Image.Quantize.FASTOCTREE, dither=0).save(f, optimize=True)
    for k in names: put(f'theme/boo/{k}.png', k)
    for f, k in COPY.items():
        if k in names: put(f, k)
    for k in KIDS:
        if k in names: open(f'{ROOT}/theme/img/boo-{k}.svg', 'w').write(svg(k, True, box[k]))
    print('ok', len(names))


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--xem']: main(a[2:] or list(POSES), a[1])
    else: main(a or list(POSES))
