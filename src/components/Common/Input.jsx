// Campo de formulário reutilizável (texto, e-mail, senha ou data).
// Recebe "label", "erro" e o restante das props vai direto para o <input>.
export default function Input({ label, erro, id, ...props }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="field-label">
          {label}
        </label>
      )}
      <input id={id} className="field-input" {...props} />
      {erro && <p className="field-error">{erro}</p>}
    </div>
  )
}
