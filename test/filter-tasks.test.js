const test = require('node:test');
const assert = require('node:assert/strict');
const tasks = require('../data/tasks.json');
const { filterTasks } = require('../src/utils/task-filter');

const makeFilter = (overrides = {}) => ({
  q: '',
  done: null,
  assigneeId: null,
  dueFrom: null,
  dueTo: null,
  ...overrides,
});

const idsOf = list => list.map(t => t.id);

test('filterTasks: tìm theo tên có dấu, không dấu và chữ đ (tiêu chí 1, 3, 4)', () => {
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: 'đăng nhập' }))), [1, 5]);
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: 'dang nhap' }))), [1, 5]);
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: 'dat phong' }))), [4]);
});

test('filterTasks: ô tìm rỗng trả đủ sáu việc, không khớp trả mảng rỗng (tiêu chí 6, 7)', () => {
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: '' }))), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: '   ' }))), [1, 2, 3, 4, 5, 6]);
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ q: 'thanh toán' }))), []);
});

test('filterTasks: lọc theo người phụ trách và kết hợp nhiều bộ lọc (tiêu chí 8, 9, 10, 13)', () => {
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ assigneeId: 3 }))), [1, 5]);
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ assigneeId: 3, done: false }))), [5]);
  assert.deepStrictEqual(
    idsOf(filterTasks(tasks, makeFilter({ q: 'bao cao', assigneeId: 2, done: false }))),
    [3],
  );
  assert.deepStrictEqual(idsOf(filterTasks(tasks, makeFilter({ assigneeId: 9 }))), []);
});

test('filterTasks: lọc theo khoảng hạn tính cả hai đầu và bỏ việc chưa có hạn (tiêu chí 11, 12)', () => {
  assert.deepStrictEqual(
    idsOf(filterTasks(tasks, makeFilter({ dueFrom: '2026-12-10', dueTo: '2026-12-14' }))),
    [2, 3, 5],
  );
  assert.deepStrictEqual(
    idsOf(filterTasks(tasks, makeFilter({ dueTo: '2026-12-31' }))),
    [1, 2, 3, 5, 6],
  );
  assert.deepStrictEqual(
    idsOf(filterTasks(tasks, makeFilter({ dueFrom: '2026-12-14' }))),
    [3, 6],
  );
});
