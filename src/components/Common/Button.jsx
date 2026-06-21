// Botão reutilizável. O "variante" escolhe o estilo visual:
// "primary" (azul, ação principal), "secondary" (neutro), "danger" (excluir) ou "ghost" (discreto).
const classesPorVariante = {
  primary: 'btn-primary',
  secondary: 'btn-secondary',
  danger: 'btn-danger',
  ghost: 'btn-ghost',
}

export default function Button({ variante = 'primary', children, className = '', ...props }) {
  return (
    <button className={`${classesPorVariante[variante]} ${className}`} {...props}>
      {children}
    </button>
  )
}
