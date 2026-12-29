const test = require('node:test');
const assert = require('node:assert/strict');
const { foldText } = require('../src/utils/text');

test('foldText: không phân biệt hoa thường và dấu tiếng Việt (tiêu chí 2, 3)', () => {
  assert.equal(foldText('ĐĂNG Nhập'), 'dang nhap');
  assert.equal(foldText('Gửi báo cáo tuần'), 'gui bao cao tuan');
});

test('foldText: đổi chữ đ và Đ thành d (tiêu chí 4)', () => {
  assert.equal(foldText('đặt phòng'), 'dat phong');
  assert.equal(foldText('Đặt phòng họp'), 'dat phong hop');
});

test('foldText: bỏ khoảng trắng thừa ở đầu, cuối, giữa (tiêu chí 5)', () => {
  assert.equal(foldText('  đăng   nhập '), 'dang nhap');
  assert.equal(foldText('  ĐĂNG   Nhập\t '), 'dang nhap');
});

test('foldText: chuỗi rỗng, chỉ khoảng trắng, hoặc không phải chuỗi trả về chuỗi rỗng (tiêu chí 6)', () => {
  assert.equal(foldText(''), '');
  assert.equal(foldText('   '), '');
  assert.equal(foldText(undefined), '');
  assert.equal(foldText(null), '');
});
