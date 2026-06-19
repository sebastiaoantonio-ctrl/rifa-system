import { useEffect, useState } from 'react'
import { DollarSign, TrendingUp, AlertCircle, Phone } from 'lucide-react'
import api from '../services/api'

function StatCard({ label, value, color, icon: Icon }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
      <div className={`rounded-full p-3 ${color}`}><Icon size={20} /></div>
      <div>
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-lg font-bold text-gray-900">{value}</p>
      </div>
    </div>
  )
}

export default function Financeiro() {
  const [data, setData] = useState(null)
  const [rifaSelecionada, setRifaSelecionada] = useState(null)
  const [detalhe, setDetalhe] = useState(null)

  useEffect(() => { api.get('/financeiro').then((r) => setData(r.data)) }, [])

  const verDetalhe = (rifaId) => {
    setRifaSelecionada(rifaId)
    api.get(`/financeiro/rifa/${rifaId}`).then((r) => setDetalhe(r.data))
  }

  const fmt = (v) => `R$ ${Number(v).toFixed(2)}`

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Financeiro</h2>
        <p className="text-sm text-gray-500">Controle financeiro de todas as rifas</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Total Arrecadado" value={fmt(data?.arrecadadoTotal ?? 0)} color="bg-green-100 text-green-600" icon={DollarSign} />
        <StatCard label="A Receber" value={fmt(data?.aReceberTotal ?? 0)} color="bg-yellow-100 text-yellow-600" icon={AlertCircle} />
        <StatCard label="Potencial Total" value={fmt(data?.potencialTotal ?? 0)} color="bg-blue-100 text-blue-600" icon={TrendingUp} />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="p-4 border-b border-gray-100">
          <h3 className="text-sm font-semibold text-gray-700">Por Rifa</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {(data?.rifas ?? []).map((r) => (
            <div key={r.rifaId}>
              <button
                onClick={() => rifaSelecionada === r.rifaId ? setRifaSelecionada(null) : verDetalhe(r.rifaId)}
                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 text-left transition-colors"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">{r.rifaNome}</p>
                  <p className="text-xs text-gray-500">{r.vendidos}/{r.totalBilhetes} vendidos</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-green-600">{fmt(r.arrecadado)}</p>
                  {r.aReceber > 0 && <p className="text-xs text-yellow-600">+ {fmt(r.aReceber)} a receber</p>}
                </div>
              </button>

              {rifaSelecionada === r.rifaId && detalhe && (
                <div className="px-4 pb-4 bg-gray-50">
                  <p className="text-xs font-semibold text-gray-600 mb-2">Devedores</p>
                  {detalhe.devedores.length === 0
                    ? <p className="text-xs text-gray-400">Nenhum devedor</p>
                    : detalhe.devedores.map((d) => (
                      <div key={d.id} className="flex items-center justify-between py-2 border-b border-gray-200 last:border-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{d.nome}</p>
                          <p className="text-xs text-gray-500">Bilhetes: {d.bilhetes.join(', ')}</p>
                          {d.telefone && (
                            <a href={`tel:${d.telefone}`} className="flex items-center gap-1 text-xs text-blue-600 mt-0.5">
                              <Phone size={11} />{d.telefone}
                            </a>
                          )}
                        </div>
                        <p className="text-sm font-semibold text-red-600">{fmt(d.valorDevido)}</p>
                      </div>
                    ))
                  }
                </div>
              )}
            </div>
          ))}
          {!data?.rifas?.length && (
            <p className="text-sm text-gray-400 text-center py-8">Nenhuma rifa cadastrada</p>
          )}
        </div>
      </div>
    </div>
  )
}
