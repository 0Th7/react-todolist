import { useState } from 'react'
import NuovoTask from './components/NuovoTask'
import ElencoTask from './components/ElencoTask'

const STORAGE_KEY = 'todo-elenco'

function leggiDaStorage() {
  const salvato = localStorage.getItem(STORAGE_KEY)
  return salvato === null ? [] : JSON.parse(salvato)
}

function App() {
  const [tasks, setTasks] = useState(leggiDaStorage)

  function applica(nuovoElenco) {
    setTasks(nuovoElenco)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nuovoElenco))
  }

  function inserisci(title) {
    const nuovo = { id: Date.now(), title, completed: false }
    applica([...tasks, nuovo])
  }

  function invertiCompletato(id) {
    applica(
      tasks.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function rimuovi(id) {
    applica(tasks.filter(t => t.id !== id))
  }

  const fatti = tasks.filter(t => t.completed).length

  return (
    <main>
      <h1>La mia lista</h1>
      <NuovoTask onInserisci={inserisci} />
      <ElencoTask
        tasks={tasks}
        onInverti={invertiCompletato}
        onRimuovi={rimuovi}
      />
      <p id="info">
        {tasks.length} task · {fatti} completati
      </p>
    </main>
  )
}

export default App