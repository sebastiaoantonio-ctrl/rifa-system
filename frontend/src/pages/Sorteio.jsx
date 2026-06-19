import { useEffect, useState } from 'react'
import { Trophy, Ticket } from 'lucide-react'
import api from '../services/api'

export default function Sorteio() {
  const [rifas, setRifas] = useState([])
  const [rifaSelecionada, setRifaSelecionada] = useState('')
  const [resultado, setResultado] = useState(null)
  const [loading, setLoading] = useState(false)
  const [erro, setErro] = useState('')

  useEffect(() => {
    api.get('/rifas').then((r) => setRifas(r.data.filter((rf) => rf.status === 'ATIVA')))
  }, [])

  const sortear = async () => {
    if (!rifaSelecionada) return
    setErro('')
    setResultado(null)
    setLoading(true)
    try {
      const res = await api.post(`/sorteio/${rifaSelecionada}`)
      setResultado(res.data)
      setRifas((prev) => prev.filter((r) => r.id !== Number(rifaSelecionada)))
      setRifaSelecionada('')
    } catch (e) {
      setErro(e.response?.data?.erro ?? 'Erro ao realizar sorteio')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Sorteio</h2>
        <p className="text-sm text-gray-500">Realize o sorteio de uma rifa ativa</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6 max-w-lg">
        <div className="flex items-center gap-3 mb-6">
          <div className="bg-yellow-100 text-yellow-600 rounded-full p-3">
            <Trophy size={24} />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Realizar Sorteio</h3>
            <p className="text-xs text-gray-500">O vencedor será sorteado aleatoriamente entre os bilhetes vendidos</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Selecione a Rifa *</label>
            <select
              className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={rifaSelecionada}
              onChange={(e) => { setRifaSelecionada(e.target.value); setResultado(null); setErro('') }}
            >
              <option value="">Escolha uma rifa...</option>
              {rifas.map((r) => (
                <option key={r.id} value={r.id}>{r.nome} ({r._count.bilhetes} bilhetes)</option>
              ))}
            </select>
            {rifas.length === 0 && <p className="text-xs text-gray-400 mt-1">Nenhuma rifa ativa disponível para sorteio.</p>}
          </div>

          {erro && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{erro}</p>}

          <button
            onClick={sortear}
            disabled={!rifaSelecionada || loading}
            className="w-full bg-yellow-500 text-white rounded-lg py-3 text-sm font-bold hover:bg-yellow-600 disabled:opacity-40 transition-colors flex items-center justify-center gap-2"
          >
            <Trophy size={18} />
            {loading ? 'Sorteando...' : 'Realizar Sorteio'}
          </button>
        </div>
      </div>

      {resultado && (
        <div className="bg-gradient-to-br from-yellow-50 to-orange-50 border-2 border-yellow-300 rounded-2xl p-8 max-w-lg text-center animate-pulse">
          <Trophy size={48} className="mx-auto text-yellow-500 mb-4" />
          <h3 className="text-2xl font-bold text-gray-900 mb-1">Parabéns!</h3>
          <p className="text-gray-600 mb-4">O vencedor do sorteio é:</p>
          <div className="bg-white rounded-xl border border-yellow-200 p-4 mb-4">
            <p className="text-2xl font-bold text-yellow-600">{resultado.ganhador?.nome ?? 'Participante'}</p>
            {resultado.ganhador?.telefone && <p className="text-sm text-gray-500 mt-1">{resultado.ganhador.telefone}</p>}
          </div>
          <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
            <Ticket size={16} className="text-yellow-500" />
            Bilhete número <strong className="text-yellow-600 text-lg ml-1">{resultado.bilheteGanhador}</strong>
          </div>
        </div>
      )}
    </div>
  )
}
