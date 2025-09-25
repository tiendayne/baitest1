function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const isCompleted = todo.status === 'completed'
  const formattedUpdatedAt = new Date(todo.updatedAt).toLocaleString('vi-VN', {
    hour: '2-digit',
    minute: '2-digit',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })

  return (
    <li className={`todo-item ${isCompleted ? 'completed' : ''}`}>
      <div className="todo-main">
        <input
          type="checkbox"
          checked={isCompleted}
          onChange={() => onToggle(todo.id)}
          aria-label={isCompleted ? 'Danh dau chua hoan thanh' : 'Danh dau da hoan thanh'}
        />

        <button type="button" className="todo-text" onClick={() => onToggle(todo.id)}>
          <span className="todo-title">{todo.title}</span>
          {todo.content && <span className="todo-content">{todo.content}</span>}
          <span className="todo-meta">Cap nhat: {formattedUpdatedAt}</span>
        </button>
      </div>

      <div className="todo-actions">
        <button type="button" className="btn ghost" onClick={() => onEdit(todo)}>
          Sua
        </button>
        <button type="button" className="btn icon" onClick={() => onDelete(todo)}>
          x
        </button>
      </div>
    </li>
  )
}

export default TodoItem
