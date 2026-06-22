import { useState } from 'react';

export default function SenhaSecreta() {
  const [senha, setSenha] = useState('');

  return (
    <div>
      <input 
        type="text" 
        value={senha} 
        onChange={(e) => setSenha(e.target.value)} 
        placeholder="Digite a senha secreta"
      />
      
      {senha === 'REACT123' ? (
        <p style={{ color: 'limegreen', fontWeight: 'bold' }}>
          Acesso Concedido
        </p>
      ) : (
        <p style={{ color: 'red', fontWeight: 'bold' }}>
          Acesso Negado!
        </p>
      )}
    </div>
  );
}