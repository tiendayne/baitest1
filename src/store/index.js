import { configureStore } from '@reduxjs/toolkit'
import todosReducer, { STORAGE_KEY } from './todosSlice.js'

const store = configureStore({
  reducer: {
    todos: todosReducer,
  },
})

const persistTodos = (items) => {
  if (typeof window === 'undefined' || !window.localStorage) {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  } catch (error) {
    console.error('Failed to persist todos', error)
  }
}

if (typeof window !== 'undefined') {
  let lastItems = store.getState().todos.items

  store.subscribe(() => {
    const { items } = store.getState().todos
    if (items !== lastItems) {
      persistTodos(items)
      lastItems = items
    }
  })
}

export default store
