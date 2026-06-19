import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, CheckCircle, Circle, User } from 'lucide-react'
import api from '../services/api'

export default function RifaDetalhe() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [rifa, setRifa] = useState(null)
  const [participantes, setParticipantes] = useState([])
  const [selecionados, setSelecionados] = useState([])
  const [participanteSelecionado, setParticipanteSelecionado] = useState('')

  const carregar = () => {
    api.get(`/rifas/${id}`).then((r) => setRifa(r.data))
    api.get('/participantes').then((r) => setParticipantes(r.data))
  }

  useEffect(() => { carregar() }, [id])

  const toggleBilhete = (bilheteId) => {
    setSelecionados((prev) =>
      prev.includes(bilheteId) ? prev.filter((b) => b !== bilheteId) : [...prev, bilheteId]
    )
  }

  const atribuirLote = async () => {
    if (!participanteSelecionado || selecionados.length === 0) return
    await api.put('/bilhetes/lote/atribuir', { bilhetesIds: selecionados, participanteId: participanteSelecionado })
    setSelecionados([])
    setParticipanteSelecionado('')
    carregar()
  }

  const togglePagamento = async (bilhete) => {
    await api.put(`/bilhetes/${bilhete.id}/pagamento`, { pago: !bilhete.pago })
    carregar()
  }

  if (!rifa) return <div className="text-gray-500 text-sm">Carregando...</div>

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/rifas')} className="text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{rifa.nome}</h2>
          <p className="text-sm text-gray-500">
            {rifa.totalBilhetes} bilhetes · R$ {Number(rifa.valorBilhete).toFixed(2)} cada ·
            Sorteio: {new Date(rifa.dataSorteio).toLocaleDateString('pt-BR')}
          </p>
        </div>
      </div>

      {selecionados.length > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center gap-3">
          <span className="text-sm text-blue-700 font-medium">{selecionados.length} bilhete(s) selecionado(s)</span>
          <select
            className="flex-1 border border-blue-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={participanteSelecionado}
            onChange={(e) => setParticipanteSelecionado(e.target.value)}
          >
            <option value="">Selecionar participante...</option>
            {participantes.map((p) => <option key={p.id} value={p.id}>{p.nome}</option>)}
          </select>
          <button onClick={atribuirLote} className="bg-blue-600 text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
            Atribuir
          </button>
          <button onClick={() => setSelecionados([])} className="text-sm text-blue-600 hover:underline">Cancelar</button>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-4">
          Bilhetes — clique para selecionar, marque o pagamento individualmente
        </h3>
        <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2">
          {rifa.bilhetes.map((b) => {
            const selecionado = selecionados.includes(b.id)
            return (
              <div key={b.id} className="relative group">
                <button
                  onClick={() => !b.participanteId && toggleBilhete(b.id)}
                  className={`w-full aspect-square rounded-lg text-xs font-bold border-2 transition-all ${
                    b.pago
                      ? 'bg-green-500 border-green-500 text-white'
                      : b.participanteId
                      ? 'bg-yellow-400 border-yellow-400 text-white'
                      : selecionado
                      ? 'bg-blue-500 border-blue-500 text-white'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-blue-400'
                  }`}
                  title={b.participante ? `${b.participante.nome}${b.pago ? ' (pago)' : ' (pendente)'}` : 'Disponível'}
                >
                  {b.numero}
                </button>
                {b.participanteId && (
                  <button
                    onClick={() => togglePagamento(b)}
                    className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    title={b.pago ? 'Marcar como não pago' : 'Marcar como pago'}
                  >
                    {b.pago
                      ? <CheckCircle size={14} className="text-green-600 bg-white rounded-full" />
                      : <Circle size={14} className="text-gray-400 bg-white rounded-full" />
                    }
                  </button>
                )}
              </div>
            )
          })}
        </div>
        <div className="flex gap-4 mt-4 text-xs text-gray-500">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-white border-2 border-gray-200 rounded"></span>Disponível</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-yellow-400 rounded"></span>Reservado</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-green-500 rounded"></span>Pago</span>
        </div>
      </div>
    </div>
  )
}
