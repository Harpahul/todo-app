import { useState } from 'react'
import TaskForm from './TaskForm'
import styles from './TaskItem.module.css'

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [editing, setEditing]   = useState(false)
  const [loadSave, setLoadSave] = useState(false)
  const [loadDel, setLoadDel]   = useState(false)

  async function handleToggle() {
    await onUpdate(task._id, { completed: !task.completed })
  }

  async function handleSave(data) {
    setLoadSave(true)
    await onUpdate(task._id, data)
    setLoadSave(false)
    setEditing(false)
  }

  async function handleDelete() {
    if (!confirm('Delete this task?')) return
    setLoadDel(true)
    await onDelete(task._id)
    setLoadDel(false)
  }

  return (
    <div className={`${styles.item} ${task.completed ? styles.done : ''} fade-up`}>
      {editing ? (
        <TaskForm
          initialData={task}
          onSubmit={handleSave}
          onCancel={() => setEditing(false)}
          loading={loadSave}
        />
      ) : (
        <div className={styles.row}>
          {/* Checkbox */}
          <button
            className={`${styles.check} ${task.completed ? styles.checked : ''}`}
            onClick={handleToggle}
            aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
          >
            {task.completed && (
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>

          {/* Content */}
          <div className={styles.content}>
            <span className={styles.title}>{task.title}</span>
            {task.description && (
              <p className={styles.desc}>{task.description}</p>
            )}
          </div>

          {/* Actions */}
          <div className={styles.btns}>
            <button className={styles.editBtn} onClick={() => setEditing(true)} title="Edit">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
            </button>
            <button className={styles.delBtn} onClick={handleDelete} disabled={loadDel} title="Delete">
              {loadDel ? <span className="spinner" style={{ width: 12, height: 12 }} /> : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="3 6 5 6 21 6"/>
                  <path d="M19 6l-1 14H6L5 6"/>
                  <path d="M10 11v6M14 11v6"/>
                  <path d="M9 6V4h6v2"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
