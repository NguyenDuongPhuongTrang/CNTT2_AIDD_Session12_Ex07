const test = require('node:test');
const assert = require('node:assert/strict');
const { parseTaskFilter } = require('../src/utils/task-filter');

test('parseTaskFilter: đọc tham số hợp lệ và giá trị mặc định khi rỗng (tiêu chí 6, 19)', () => {
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('')), {
    filter: { q: '', done: null, assigneeId: null, dueFrom: null, dueTo: null },
  });
  assert.deepStrictEqual(parseTaskFilter(new URLSearchParams('q=&done=false')), {
    filter: { q: '', done: false, assigneeId: null, dueFrom: null, dueTo: null },
  });
  assert.deepStrictEqual(
    parseTaskFilter(new URLSearchParams('q=bao cao&assignee_id=3&due_from=2026-12-10&due_to=2026-12-10')),
    {
      filter: { q: 'bao cao', done: null, assigneeId: 3, dueFrom: '2026-12-10', dueTo: '2026-12-10' },
    },
  );
});

test('parseTaskFilter: từ chối assignee_id sai dạng, rỗng hoặc bằng 0 (tiêu chí 14, 17)', () => {
  for (const qs of ['assignee_id=abc', 'assignee_id=', 'assignee_id=0']) {
    const res = parseTaskFilter(new URLSearchParams(qs));
    assert.ok(res && typeof res.error === 'string' && res.error.length > 0, qs);
    assert.equal(res.filter, undefined, qs);
  }
});

test('parseTaskFilter: từ chối ngày không có thật ở due_from hoặc due_to (tiêu chí 15)', () => {
  for (const qs of ['due_from=2026-02-30', 'due_to=2026-02-30']) {
    const res = parseTaskFilter(new URLSearchParams(qs));
    assert.ok(res && typeof res.error === 'string' && res.error.length > 0, qs);
    assert.equal(res.filter, undefined, qs);
  }
});

test('parseTaskFilter: từ chối khoảng hạn ngược (tiêu chí 16)', () => {
  const res = parseTaskFilter(new URLSearchParams('due_from=2026-12-14&due_to=2026-12-10'));
  assert.ok(res && typeof res.error === 'string' && res.error.length > 0);
  assert.equal(res.filter, undefined);
});

test('parseTaskFilter: từ chối tham số lạ dù có đi kèm tham số đúng (tiêu chí 18)', () => {
  for (const qs of ['assignee=3', 'q=x&assignee=3']) {
    const res = parseTaskFilter(new URLSearchParams(qs));
    assert.ok(res && typeof res.error === 'string' && res.error.length > 0, qs);
    assert.equal(res.filter, undefined, qs);
  }
});

test('parseTaskFilter: từ chối giá trị done không hợp lệ (tiêu chí 19)', () => {
  for (const qs of ['done=maybe', 'done=']) {
    const res = parseTaskFilter(new URLSearchParams(qs));
    assert.ok(res && typeof res.error === 'string' && res.error.length > 0, qs);
    assert.equal(res.filter, undefined, qs);
  }
});
