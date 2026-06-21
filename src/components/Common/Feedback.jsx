// Pequenos componentes usados sempre que uma lista está carregando
// ou não tem nenhum item para mostrar.

export function Carregando({ texto = 'Carregando...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-brand-500" />
      {texto}
    </div>
  )
}

export function EstadoVazio({ titulo, descricao }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1 py-12 text-center">
      <p className="font-medium text-slate-700">{titulo}</p>
      {descricao && <p className="text-sm text-slate-500">{descricao}</p>}
    </div>
  )
}
