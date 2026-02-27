import React, { useState } from 'react'

export default function NameList({ initial = 0 }) {
const [nomes, setNomes] = useState([])
  const [input, setInput] = useState('')

  function adicionar() {
    if (!input) return
    setNomes(prev => [...prev, input])
    setInput('')
  }

  return (
    <div>
      <header>
        <h1>Lista de Nomes</h1>
      </header>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <button onClick={adicionar}>Adicionar</button>

      <ul>
        {nomes.map((nome, index) => (
          <li key={index}>{nome}</li>
        ))}
      </ul>
    </div>
  )
}