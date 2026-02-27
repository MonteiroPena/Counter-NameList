import React, { useCallback, useState } from 'react';

export default function Counter({ initial = 0 }) {
  const [value, setValue] = useState(initial);

  const increment = useCallback(() => {
    setValue(prev => prev + 1);
  }, []);

  const decrement = useCallback(() => {
    setValue(prev => prev - 1);
  }, []);

  const handleChange = useCallback((e) => {
    const raw = e.target.value;
    const num = raw === '' ? 0 : Number(raw);
    if (Number.isNaN(num)) return;
    setValue(num);
  }, []);

  return (
    <div className="counter-component">
      <header>
        <h1>Contador</h1>
      </header>
      <section>
        <label htmlFor="counter-input">Valor</label>
        <input
          id="counter-input"
          type="number"
          step="1"
          value={value}
          onChange={handleChange}
          aria-label="Valor do contador"
        />
      </section>

      <section className="controls" aria-live="polite">
        <button onClick={increment} aria-label="Adicionar 1">Adicionar</button>
        <button onClick={decrement} aria-label="Subtrair 1">Subtrair</button>
        <div className="current-value">Valor: {value}</div>
      </section>
    </div>
  );
}
