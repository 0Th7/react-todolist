import { useState } from 'react'

function NuovoTask({ onInserisci }) {
  const [bozza, setBozza] = useState('')

  function invia(evento) {
    evento.preventDefault()
    const testo = bozza.trim()
    if (testo === '') return
    onInserisci(testo)
    setBozza('')
  }

  return (
    <form onSubmit={invia}>
      <input
        type="text"
        value={bozza}
        onChange={e => setBozza(e.target.value)}
        placeholder="Cosa devi fare?"
      />
      <button type="submit">Inserisci</button>
    </form>
  )
}

export default NuovoTask