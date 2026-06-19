import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Ticket, Users, DollarSign, Trophy } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import api from '../services/api'

function Card({ title, value, icon: Icon, color }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
      <div className={`rounded-full p-3 ${color}`}>
        <Icon size={22} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-xl font-bold text-gray-900">{value}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const [financeiro, setFinanceiro] = useState(null)
  const [rifas, setRifas] = useState([])

  useEffect(() => {
    api.get('/financeiro').then((r) => setFinanceiro(r.data))
    api.get('/rifas').then((r) => setRifas(r.data))
  }, [])

  const chartData = financeiro?.rifas?.map((r) => ({
    nome: r.rifaNome.length > 12 ? r.rifaNome.slice(0, 12) + '…' : r.rifaNome,
    Arrecadado: r.arrecadado,
    'A Receber': r.aReceber,
  })) ?? []

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-500">Visão geral do sistema</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card title="Total Rifas" value={rifas.length} icon={Ticket} color="bg-blue-100 text-blue-600" />
        <Card title="Rifas Ativas" value={rifas.filter((r) => r.status === 'ATIVA').length} icon={Ticket} color="bg-green-100 text-green-600" />
        <Card title="Arrecadado" value={`R$ ${(financeiro?.arrecadadoTotal ?? 0).toFixed(2)}`} icon={DollarSign} color="bg-yellow-100 text-yellow-600" />
        <Card title="A Receber" value={`R$ ${(financeiro?.aReceberTotal ?? 0).toFixed(2)}`} icon={DollarSign} color="bg-purple-100 text-purple-600" />
      </div>

      {chartData.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Arrecadação por Rifa</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData}>
              <XAxis dataKey="nome" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip formatter={(v) => `R$ ${v.toFixed(2)}`} />
              <Bar dataKey="Arrecadado" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              <Bar dataKey="A Receber" fill="#e5e7eb" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 p-5">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Rifas Recentes</h3>
        <div className="space-y-2">
          {rifas.slice(0, 5).map((r) => (
            <Link key={r.id} to={`/rifas/${r.id}`} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div>
                <p className="text-sm font-medium text-gray-900">{r.nome}</p>
                <p className="text-xs text-gray-500">{r._count.bilhetes} bilhetes</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                r.status === 'ATIVA' ? 'bg-green-100 text-green-700' :
                r.status === 'SORTEADA' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'
              }`}>
                {r.status}
              </span>
            </Link>
          ))}
          {rifas.length === 0 && <p className="text-sm text-gray-400 text-center py-4">Nenhuma rifa cadastrada ainda.</p>}
        </div>
      </div>
    </div>
  )
}
