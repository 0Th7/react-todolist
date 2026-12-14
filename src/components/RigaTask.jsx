function RigaTask({ task, onInverti, onRimuovi }) {
  return (
    <li className={task.completed ? 'fatto' : ''}>
      <span className="titolo" onClick={() => onInverti(task.id)}>
        {task.title}
      </span>
      <button className="elimina" onClick={() => onRimuovi(task.id)}>
        ✕
      </button>
    </li>
  )
}

export default RigaTask