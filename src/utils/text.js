// Chuẩn hóa chữ để tìm kiếm không phân biệt hoa thường, dấu và khoảng trắng thừa.
const { cleanTitle } = require('./input');

// Bỏ khoảng trắng thừa, đổi về chữ thường, bỏ dấu tiếng Việt, đổi đ/Đ thành d.
// Chuỗi rỗng, chỉ khoảng trắng hoặc không phải chuỗi -> "".
function foldText(text) {
  const cleaned = cleanTitle(text);
  if (cleaned === null) return '';
  return cleaned
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
}

module.exports = { foldText };
