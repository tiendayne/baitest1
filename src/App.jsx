import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTodo,
  removeTodo,
  selectRemainingCount,
  selectTodos,
  toggleStatus,
  updateTodo,
} from './store/todosSlice.js'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'
import './App.css'

function ConfirmDialog({ open, title, message, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  if (!open) {
    return null
  }

  return (
    <div className="dialog-backdrop" role="presentation" onClick={onCancel}>
      <div
        className="dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        onClick={(event) => event.stopPropagation()}
      >
        <h3 id="confirm-title">{title}</h3>
        <p>{message}</p>
        <div className="dialog-actions">
          <button type="button" className="btn ghost" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button type="button" className="btn danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

function App() {
  const dispatch = useDispatch()
  const todos = useSelector(selectTodos)
  const remainingCount = useSelector(selectRemainingCount)

  const [formState, setFormState] = useState({ title: '', content: '' })
  const [editingTodoId, setEditingTodoId] = useState(null)
  const [confirmState, setConfirmState] = useState({
    open: false,
    todoId: null,
    title: '',
    message: '',
  })

  const isEditing = Boolean(editingTodoId)
  const formIsValid = useMemo(() => formState.title.trim().length > 0, [formState.title])

  const resetForm = () => {
    setFormState({ title: '', content: '' })
    setEditingTodoId(null)
  }

  const handleTitleChange = (event) => {
    const { value } = event.target
    setFormState((prev) => ({ ...prev, title: value }))
  }

  const handleContentChange = (event) => {
    const { value } = event.target
    setFormState((prev) => ({ ...prev, content: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!formIsValid) {
      return
    }

    if (isEditing) {
      dispatch(
        updateTodo({
          id: editingTodoId,
          title: formState.title,
          content: formState.content,
        }),
      )
    } else {
      dispatch(
        addTodo({
          title: formState.title,
          content: formState.content,
        }),
      )
    }

    resetForm()
  }

  const handleToggle = (id) => {
    dispatch(toggleStatus(id))
  }

  const handleEdit = (todo) => {
    setFormState({ title: todo.title, content: todo.content })
    setEditingTodoId(todo.id)
  }

  const confirmRemove = (todo) => {
    setConfirmState({
      open: true,
      todoId: todo.id,
      title: 'Xac nhan xoa',
      message: `Ban co chac muon xoa nhiem vu "${todo.title}"?`,
    })
  }

  const closeConfirm = () =>
    setConfirmState({
      open: false,
      todoId: null,
      title: '',
      message: '',
    })

  const handleConfirmDelete = () => {
    if (confirmState.todoId) {
      dispatch(removeTodo(confirmState.todoId))
    }
    closeConfirm()
  }

  return (
    <div className="app-layout">
      <div className="todo-card">
        <header className="todo-header">
          <h1>Your To Do</h1>
        </header>

        <TodoInput
          title={formState.title}
          content={formState.content}
          isEditing={isEditing}
          onTitleChange={handleTitleChange}
          onContentChange={handleContentChange}
          onSubmit={handleSubmit}
          onCancel={resetForm}
          isValid={formIsValid}
        />

        <TodoList todos={todos} onToggle={handleToggle} onEdit={handleEdit} onDelete={confirmRemove} />

        <footer className="todo-footer">
          <p className="todo-remaining">Your remaining todos: {remainingCount}</p>
          <p className="todo-quote">"Doing what you love is the cornerstone of having abundance in your life." - Wayne Dyer</p>
        </footer>
      </div>

      <ConfirmDialog
        open={confirmState.open}
        title={confirmState.title}
        message={confirmState.message}
        confirmLabel="Xoa"
        cancelLabel="Huy"
        onConfirm={handleConfirmDelete}
        onCancel={closeConfirm}
      />
    </div>
  )
}

export default App
