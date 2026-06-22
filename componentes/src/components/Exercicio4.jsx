export default function CrachaVisitante({ nome, acesso }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '16px', borderRadius: '8px', width: 'fit-content' }}>
      <h2 style={{ margin: 0, fontSize: '24px' }}>{nome}</h2>
      <p style={{ margin: '8px 0 0 0', color: '#555' }}>
        Nível de Acesso: {acesso}
      </p>
    </div>
  );
}