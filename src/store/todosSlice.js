import { createSlice } from '@reduxjs/toolkit'

export const STORAGE_KEY = 'todo-app/tasks'

const sanitizeTodos = (items) =>
  items
    .filter((item) => item && typeof item === 'object')
    .map((item) => ({
      id: String(item.id ?? ''),
      title: String(item.title ?? ''),
      content: String(item.content ?? ''),
      status: item.status === 'completed' ? 'completed' : 'pending',
      createdAt: item.createdAt ?? new Date().toISOString(),
      updatedAt: item.updatedAt ?? new Date().toISOString(),
    }))

const getInitialTodos = () => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return []
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return []
    }

    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) {
      return []
    }

    return sanitizeTodos(parsed)
  } catch (error) {
    console.error('Failed to parse todos from storage', error)
    return []
  }
}

const initialState = {
  items: getInitialTodos(),
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare({ title, content }) {
        const trimmedTitle = title.trim()
        const trimmedContent = content.trim()
        const now = new Date().toISOString()
        const id = typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(16).slice(2)}`

        return {
          payload: {
            id,
            title: trimmedTitle,
            content: trimmedContent,
            status: 'pending',
            createdAt: now,
            updatedAt: now,
          },
        }
      },
    },
    updateTodo(state, action) {
      const { id, title, content } = action.payload
      const todo = state.items.find((item) => item.id === id)
      if (todo) {
        todo.title = title.trim()
        todo.content = content.trim()
        todo.updatedAt = new Date().toISOString()
      }
    },
    toggleStatus(state, action) {
      const id = action.payload
      const todo = state.items.find((item) => item.id === id)
      if (todo) {
        todo.status = todo.status === 'completed' ? 'pending' : 'completed'
        todo.updatedAt = new Date().toISOString()
      }
    },
    removeTodo(state, action) {
      const id = action.payload
      state.items = state.items.filter((item) => item.id !== id)
    },
  },
})

export const { addTodo, updateTodo, toggleStatus, removeTodo } = todosSlice.actions

export const selectTodos = (state) => state.todos.items
export const selectRemainingCount = (state) =>
  state.todos.items.filter((item) => item.status !== 'completed').length

export default todosSlice.reducer
