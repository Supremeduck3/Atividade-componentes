import { useState } from 'react';

export default function Disjuntor() {
  const [ligado, setLigado] = useState(false);

  return (
    <div>
      <p>Status: {ligado ? 'Sistema ON' : 'Sistema OFF'}</p>
      <button onClick={() => setLigado(!ligado)}>
        Alternar Energia
      </button>
    </div>
  );
}