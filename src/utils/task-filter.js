// Đọc và kiểm tra tham số tìm kiếm, lọc cho GET /tasks.
const { parseId, parseFlag } = require('./input');
const { isValidDate } = require('./date');
const { foldText } = require('./text');

const ALLOWED_PARAMS = new Set(['q', 'done', 'assignee_id', 'due_from', 'due_to']);

// Đọc URLSearchParams -> { filter } hoặc { error } (dùng với mã lỗi INVALID_QUERY).
function parseTaskFilter(query) {
  for (const key of query.keys()) {
    if (!ALLOWED_PARAMS.has(key)) {
      return { error: `Tham số không hỗ trợ: ${key}. Dùng q, done, assignee_id, due_from, due_to.` };
    }
  }

  let done = null;
  if (query.has('done')) {
    const parsedDone = parseFlag(query.get('done'));
    if (parsedDone === undefined) {
      return { error: 'Tham số done chỉ nhận true hoặc false.' };
    }
    done = parsedDone;
  }

  let assigneeId = null;
  if (query.has('assignee_id')) {
    assigneeId = parseId(query.get('assignee_id'));
    if (assigneeId === null) {
      return { error: 'assignee_id phải là số nguyên dương.' };
    }
  }

  let dueFrom = null;
  if (query.has('due_from')) {
    const value = query.get('due_from');
    if (!isValidDate(value)) {
      return { error: 'due_from phải là ngày có thật, dạng YYYY-MM-DD.' };
    }
    dueFrom = value;
  }

  let dueTo = null;
  if (query.has('due_to')) {
    const value = query.get('due_to');
    if (!isValidDate(value)) {
      return { error: 'due_to phải là ngày có thật, dạng YYYY-MM-DD.' };
    }
    dueTo = value;
  }

  if (dueFrom !== null && dueTo !== null && dueFrom > dueTo) {
    return { error: 'due_from phải trước hoặc bằng due_to.' };
  }

  return {
    filter: {
      q: query.has('q') ? query.get('q') : '',
      done,
      assigneeId,
      dueFrom,
      dueTo,
    },
  };
}

// Lọc danh sách việc theo các điều kiện đang bật, giữ nguyên thứ tự gốc.
function filterTasks(tasks, filter) {
  const keyword = foldText(filter.q);
  const hasDueFilter = filter.dueFrom !== null || filter.dueTo !== null;

  return tasks.filter(task => {
    if (keyword !== '' && !foldText(task.title).includes(keyword)) {
      return false;
    }
    if (filter.done !== null && task.done !== filter.done) {
      return false;
    }
    if (filter.assigneeId !== null && task.assignee_id !== filter.assigneeId) {
      return false;
    }
    if (hasDueFilter) {
      if (task.due_date === null) {
        return false;
      }
      if (filter.dueFrom !== null && task.due_date < filter.dueFrom) {
        return false;
      }
      if (filter.dueTo !== null && task.due_date > filter.dueTo) {
        return false;
      }
    }
    return true;
  });
}

module.exports = { parseTaskFilter, filterTasks };
