import TodoItem from './TodoItem.jsx'

function TodoList({ todos, onToggle, onEdit, onDelete }) {
  return (
    <ul className="todo-list">
      {todos.length === 0 && <li className="todo-empty">Chua co nhiem vu nao. Bat dau them nhe!</li>}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}

export default TodoList
