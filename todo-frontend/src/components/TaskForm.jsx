import { useState, useEffect } from 'react'
import styles from './TaskForm.module.css'

export default function TaskForm({ onSubmit, initialData = null, onCancel, loading }) {
const [title, setTitle] = useState(initialData?.taskName || '')
const [description, setDesc] = useState(initialData?.description || '')
const isEdit = !!initialData

useEffect(() => {
if (initialData) {
setTitle(initialData.taskName || '')
setDesc(initialData.description || '')
}
}, [initialData])

function handleSubmit(e) {
e.preventDefault()
if (!title.trim()) return


onSubmit({
  taskName: title.trim(),                 // ✅ matches backend
  description: description.trim(),        // optional (only if backend supports)
  dueDate: new Date().toISOString()       // ✅ required field
})

if (!isEdit) {
  setTitle('')
  setDesc('')
}


}

return ( <form className={styles.form} onSubmit={handleSubmit}> <div className={styles.fields}>
<input
type="text"
placeholder={isEdit ? 'Task title…' : 'What needs to be done?'}
value={title}
onChange={e => setTitle(e.target.value)}
maxLength={120}
required
autoFocus={isEdit}
/>

```
    <textarea
      placeholder="Add a description (optional)"
      value={description}
      onChange={e => setDesc(e.target.value)}
      rows={isEdit ? 3 : 2}
      maxLength={500}
    />
  </div>

  <div className={styles.actions}>
    {isEdit && (
      <button
        type="button"
        className={styles.cancelBtn}
        onClick={onCancel}
        disabled={loading}
      >
        Cancel
      </button>
    )}

    <button
      type="submit"
      className={styles.submitBtn}
      disabled={loading || !title.trim()}
    >
      {loading ? (
        <span className="spinner" />
      ) : isEdit ? (
        'Save changes'
      ) : (
        <>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Add Task
        </>
      )}
    </button>
  </div>
</form>


)
}
