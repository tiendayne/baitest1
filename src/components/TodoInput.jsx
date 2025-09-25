function TodoInput({
  title,
  content,
  isEditing,
  onTitleChange,
  onContentChange,
  onSubmit,
  onCancel,
  isValid,
}) {
  return (
    <form className="todo-form" onSubmit={onSubmit}>
      <div className="form-row">
        <div className="form-group grow">
          <label htmlFor="title" className="sr-only">
            Tieu de
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Add new task"
            value={title}
            onChange={onTitleChange}
            className="input"
            autoComplete="off"
            required
          />
        </div>

        <button
          type="submit"
          className={`btn primary${isEditing ? '' : ' circle'}`}
          disabled={!isValid}
          aria-label={isEditing ? 'Cap nhat nhiem vu' : 'Them nhiem vu'}
        >
          {isEditing ? 'Cap nhat' : '+'}
        </button>
      </div>

      <div className="form-group">
        <label htmlFor="content" className="sr-only">
          Noi dung
        </label>
        <textarea
          id="content"
          name="content"
          placeholder="Mo ta (co hoac khong)"
          value={content}
          onChange={onContentChange}
          className="textarea"
          rows={3}
        />
      </div>

      {isEditing && (
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={onCancel}>
            Huy
          </button>
        </div>
      )}
    </form>
  )
}

export default TodoInput
