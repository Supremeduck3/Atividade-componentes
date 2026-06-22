export default function AvisoSistema({ mensagem, corAlerta }) {
  return (
    <div style={{ color: corAlerta, fontWeight: 'bold', padding: '10px' }}>
      {mensagem}
    </div>
  );
}