/* Đề viết Placement Test 2027: mỗi cấp độ 3 đề chọn ngẫu nhiên từ kho Mock test (cambridge/bank). Đổi đề: sửa số ở đây. */
window.PKPT = {
  L: { starters: ['Starters', 'Pre A1', [2, 9, 11]], movers: ['Movers', 'A1', [2, 6, 9]], flyers: ['Flyers', 'A2', [6, 7, 11]], ket: ['KET', 'A2 Key', [7, 9, 10]], pet: ['PET', 'B1 Preliminary', [2, 3, 12]] },
  test: function (l, d) { var x = this.L[l]; if (!x || !(d >= 1 && d <= 3)) return null; var n = x[2][d - 1]; return 'de-' + (n < 10 ? '0' : '') + n; }
};
