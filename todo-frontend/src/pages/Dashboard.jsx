import { useState, useEffect, useMemo } from 'react'
import { taskService } from '../services/taskService'
import TaskItem from '../components/TaskItem'
import TaskForm from '../components/TaskForm'
import styles from './Dashboard.module.css'

const FILTERS = ['all', 'active', 'completed']

export default function Dashboard() {
  const [tasks, setTasks]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [addLoading, setAddLoading] = useState(false)
  const [error, setError]       = useState('')
  const [filter, setFilter]     = useState('all')

  // ── Fetch tasks on mount ────────────────────────────────────────────────
  useEffect(() => {
    fetchTasks()
  }, [])

  async function fetchTasks() {
    setLoading(true)
    setError('')
    try {
      const data = await taskService.getAll()
      // Support both { tasks: [] } and plain array responses
      setTasks(Array.isArray(data) ? data : data.tasks || [])
    } catch (err) {
      setError('Failed to load tasks. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  // ── CRUD handlers ───────────────────────────────────────────────────────
  async function handleAdd(taskData) {
    setAddLoading(true)
    try {
      const newTask = await taskService.create(taskData)
      setTasks(prev => [newTask.task || newTask, ...prev])
    } catch (err) {
      setError('Could not add task.')
    } finally {
      setAddLoading(false)
    }
  }

  async function handleUpdate(id, updates) {
    try {
      const updated = await taskService.update(id, updates)
      const updatedTask = updated.task || updated
      setTasks(prev => prev.map(t => t._id === id ? { ...t, ...updatedTask } : t))
    } catch (err) {
      setError('Could not update task.')
    }
  }

  async function handleDelete(id) {
    try {
      await taskService.remove(id)
      setTasks(prev => prev.filter(t => t._id !== id))
    } catch (err) {
      setError('Could not delete task.')
    }
  }

  // ── Filtered tasks ──────────────────────────────────────────────────────
  const filtered = useMemo(() => {
    if (filter === 'active')    return tasks.filter(t => !t.completed)
    if (filter === 'completed') return tasks.filter(t => t.completed)
    return tasks
  }, [tasks, filter])

  const completedCount = tasks.filter(t => t.completed).length
  const totalCount     = tasks.length
  const progress       = totalCount ? Math.round((completedCount / totalCount) * 100) : 0

  return (
    <main className={styles.page}>
      <div className={styles.container}>

        {/* ── Header ── */}
        <div className={`${styles.header} fade-up`}>
          <div>
            <h1 className={styles.title}>My Tasks</h1>
            <p className={styles.subtitle}>
              {totalCount === 0
                ? 'No tasks yet — add one below'
                : `${completedCount} of ${totalCount} completed`}
            </p>
          </div>

          {totalCount > 0 && (
            <div className={styles.progressWrap}>
              <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
              </div>
              <span className={styles.progressLabel}>{progress}%</span>
            </div>
          )}
        </div>

        {/* ── Error banner ── */}
        {error && (
          <div className={`${styles.errorBanner} fade-in`}>
            <span>{error}</span>
            <button onClick={() => setError('')}>✕</button>
          </div>
        )}

        {/* ── Add Task Form ── */}
        <div className={`${styles.section} fade-up`} style={{ animationDelay: '0.05s' }}>
          <TaskForm onSubmit={handleAdd} loading={addLoading} />
        </div>

        {/* ── Filter tabs ── */}
        {totalCount > 0 && (
          <div className={`${styles.filters} fade-up`} style={{ animationDelay: '0.1s' }}>
            {FILTERS.map(f => (
              <button
                key={f}
                className={`${styles.filterBtn} ${filter === f ? styles.active : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
                <span className={styles.badge}>
                  {f === 'all'       ? totalCount
                   : f === 'active'  ? totalCount - completedCount
                   : completedCount}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* ── Task list ── */}
        <div className={styles.list}>
          {loading ? (
            <div className={styles.center}>
              <span className="spinner" style={{ width: 28, height: 28, borderWidth: 3 }} />
            </div>
          ) : filtered.length === 0 ? (
            <div className={`${styles.empty} fade-in`}>
              {filter === 'completed'
                ? <>
                    <span className={styles.emptyIcon}>🎯</span>
                    <p>No completed tasks yet.</p>
                  </>
                : filter === 'active'
                ? <>
                    <span className={styles.emptyIcon}>✅</span>
                    <p>All caught up — nothing active!</p>
                  </>
                : <>
                    <span className={styles.emptyIcon}>📋</span>
                    <p>Your task list is empty.</p>
                  </>
              }
            </div>
          ) : (
            filtered.map((task, i) => (
              <div key={task._id} style={{ animationDelay: `${i * 0.04}s` }}>
                <TaskItem
                  task={task}
                  onUpdate={handleUpdate}
                  onDelete={handleDelete}
                />
              </div>
            ))
          )}
        </div>

        {/* ── Bulk clear completed ── */}
        {completedCount > 0 && (
          <div className={`${styles.clearWrap} fade-in`}>
            <button
              className={styles.clearBtn}
              onClick={() => {
                const ids = tasks.filter(t => t.completed).map(t => t._id)
                ids.forEach(id => handleDelete(id))
              }}
            >
              Clear {completedCount} completed {completedCount === 1 ? 'task' : 'tasks'}
            </button>
          </div>
        )}
      </div>
    </main>
  )
}
