import RigaTask from './RigaTask'

function ElencoTask({ tasks, onInverti, onRimuovi }) {
  if (tasks.length === 0) {
    return <p>La lista è vuota. Scrivi qualcosa qui sopra.</p>
  }

  return (
    <ul>
      {tasks.map(task => (
        <RigaTask
          key={task.id}
          task={task}
          onInverti={onInverti}
          onRimuovi={onRimuovi}
        />
      ))}
    </ul>
  )
}

export default ElencoTask