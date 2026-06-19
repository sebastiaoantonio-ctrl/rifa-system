import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, Ticket, Search } from 'lucide-react'
import api from '../services/api'

const statusLabel = { ATIVA: 'Ativa', ENCERRADA: 'Encerrada', SORTEADA: 'Sorteada' }
const statusColor = {
  ATIVA: 'bg-green-100 text-green-700',
  ENCERRADA: 'bg-gray-100 text-gray-700',
  SORTEADA: 'bg-blue-100 text-blue-700',
}

export default function Rifas() {
  const [rifas, setRifas] = useState([])
  const [busca, setBusca] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ nome: '', descricao: '', totalBilhetes: '', valorBilhete: '', dataSorteio: '' })
  const [loading, setLoading] = useState(false)

  const carregar = () => api.get('/rifas').then((r) => setRifas(r.data))
  useEffect(() => { carregar() }, [])

  const filtradas = rifas.filter((r) => r.nome.toLowerCase().includes(busca.toLowerCase()))

  const handleCriar = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/rifas', form)
      setModal(false)
      setForm({ nome: '', descricao: '', totalBilhetes: '', valorBilhete: '', dataSorteio: '' })
      carregar()
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Rifas</h2>
          <p className="text-sm text-gray-500">{rifas.length} rifa(s) cadastrada(s)</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Nova Rifa
        </button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          placeholder="Buscar rifa..."
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtradas.map((rifa) => (
          <Link key={rifa.id} to={`/rifas/${rifa.id}`} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="bg-blue-100 text-blue-600 rounded-lg p-2">
                <Ticket size={18} />
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColor[rifa.status]}`}>
                {statusLabel[rifa.status]}
              </span>
            </div>
            <h3 className="font-semibold text-gray-900">{rifa.nome}</h3>
            {rifa.descricao && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{rifa.descricao}</p>}
            <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
              <span>{rifa._count.bilhetes} bilhetes</span>
              <span>R$ {Number(rifa.valorBilhete).toFixed(2)}</span>
            </div>
            <p className="text-xs text-gray-400 mt-1">
              Sorteio: {new Date(rifa.dataSorteio).toLocaleDateString('pt-BR')}
            </p>
          </Link>
        ))}
        {filtradas.length === 0 && (
          <div className="col-span-full text-center py-12 text-gray-400">
            <Ticket size={40} className="mx-auto mb-2 opacity-30" />
            <p>Nenhuma rifa encontrada</p>
          </div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Nova Rifa</h3>
            <form onSubmit={handleCriar} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Nome *</label>
                <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Descrição</label>
                <textarea rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none" value={form.descricao} onChange={(e) => setForm({ ...form, descricao: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Qtd. Bilhetes *</label>
                  <input type="number" min="1" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.totalBilhetes} onChange={(e) => setForm({ ...form, totalBilhetes: e.target.value })} />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Valor (R$) *</label>
                  <input type="number" min="0.01" step="0.01" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.valorBilhete} onChange={(e) => setForm({ ...form, valorBilhete: e.target.value })} />
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Data do Sorteio *</label>
                <input type="date" required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.dataSorteio} onChange={(e) => setForm({ ...form, dataSorteio: e.target.value })} />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm font-medium hover:bg-gray-50 transition-colors">Cancelar</button>
                <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors">{loading ? 'Salvando...' : 'Criar Rifa'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
