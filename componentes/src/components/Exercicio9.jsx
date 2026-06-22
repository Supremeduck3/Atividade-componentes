import { useState } from 'react';

export default function AcessoBancario() {
  const [estaLogado, setEstaLogado] = useState(false);

  return (
    <div>
      {estaLogado ? (
        <p style={{ fontSize: '26px', fontWeight: 'bold' }}>
          🔑 Bem vindo ao Dashboard
        </p>
      ) : (
        <button onClick={() => setEstaLogado(true)}>
          Fazer Login
        </button>
      )}
    </div>
  );
}