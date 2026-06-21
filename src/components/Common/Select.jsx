// Campo de seleção reutilizável (ex: status, responsável, tipo de usuário).
// "opcoes" é um array de objetos no formato { value, label }.
export default function Select({ label, erro, id, opcoes = [], placeholder, ...props }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="field-label">
          {label}
        </label>
      )}
      <select id={id} className="field-input" {...props}>
        {placeholder && <option value="">{placeholder}</option>}
        {opcoes.map((opcao) => (
          <option key={opcao.value} value={opcao.value}>
            {opcao.label}
          </option>
        ))}
      </select>
      {erro && <p className="field-error">{erro}</p>}
    </div>
  )
}
