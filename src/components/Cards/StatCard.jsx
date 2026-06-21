// Card usado nos dashboards para exibir um indicador numérico
// (ex: "Total de tarefas: 12"), com um ícone e uma cor de destaque.
export default function StatCard({ titulo, valor, icone, corDestaque = 'brand' }) {
  const cores = {
    brand: 'bg-brand-50 text-brand-600',
    amber: 'bg-amber-50 text-amber-600',
    blue: 'bg-blue-50 text-blue-600',
    emerald: 'bg-emerald-50 text-emerald-600',
    red: 'bg-red-50 text-red-600',
  }

  return (
    <div className="card flex items-center gap-4">
      <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl ${cores[corDestaque]}`}>
        {icone}
      </div>
      <div>
        <p className="text-2xl font-semibold text-ink-900 leading-tight">{valor}</p>
        <p className="text-sm text-slate-500">{titulo}</p>
      </div>
    </div>
  )
}
