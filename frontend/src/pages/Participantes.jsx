import { useEffect, useState } from 'react'
import { Plus, Search, Users, Phone, Mail, Ticket } from 'lucide-react'
import api from '../services/api'

export default function Participantes() {
  const [participantes, setParticipantes] = useState([])
  const [busca, setBusca] = useState('')
  const [modal, setModal] = useState(false)
  const [form, setForm] = useState({ nome: '', telefone: '', email: '' })
  const [loading, setLoading] = useState(false)

  const carregar = () => api.get('/participantes').then((r) => setParticipantes(r.data))
  useEffect(() => { carregar() }, [])

  const filtrados = participantes.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) ||
    (p.telefone || '').includes(busca)
  )

  const handleCriar = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      await api.post('/participantes', form)
      setModal(false)
      setForm({ nome: '', telefone: '', email: '' })
      carregar()
    } finally {
      setLoading(false)
    }
  }

  const handleDeletar = async (id) => {
    if (!confirm('Deseja remover este participante?')) return
    await api.delete(`/participantes/${id}`)
    carregar()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Participantes</h2>
          <p className="text-sm text-gray-500">{participantes.length} cadastrado(s)</p>
        </div>
        <button onClick={() => setModal(true)} className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
          <Plus size={16} /> Novo Participante
        </button>
      </div>

      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          placeholder="Buscar por nome ou telefone..."
          className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
        />
      </div>

      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {filtrados.map((p) => (
          <div key={p.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="bg-purple-100 text-purple-600 rounded-full p-2">
                <Users size={16} />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">{p.nome}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  {p.telefone && <span className="flex items-center gap-1 text-xs text-gray-500"><Phone size={11} />{p.telefone}</span>}
                  {p.email && <span className="flex items-center gap-1 text-xs text-gray-500"><Mail size={11} />{p.email}</span>}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Ticket size={12} />{p._count.bilhetes} bilhete(s)
              </span>
              <button onClick={() => handleDeletar(p.id)} className="text-xs text-red-500 hover:text-red-700 transition-colors">Remover</button>
            </div>
          </div>
        ))}
        {filtrados.length === 0 && (
          <div className="text-center py-10 text-gray-400">
            <Users size={36} className="mx-auto mb-2 opacity-30" />
            <p>Nenhum participante encontrado</p>
          </div>
        )}
      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-sm">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Novo Participante</h3>
            <form onSubmit={handleCriar} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Nome *</label>
                <input required className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })} />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Telefone</label>
                <input className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.telefone} onChange={(e) => setForm({ ...form, telefone: e.target.value })} placeholder="(00) 00000-0000" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
              <div className="flex gap-2 pt-2">
                <button type="button" onClick={() => setModal(false)} className="flex-1 border border-gray-300 text-gray-700 rounded-lg py-2 text-sm font-medium hover:bg-gray-50 transition-colors">Cancelar</button>
                <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors">{loading ? 'Salvando...' : 'Cadastrar'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
