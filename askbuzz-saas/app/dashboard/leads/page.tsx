'use client'

import { useState } from 'react'
import { Star, Filter, Search, ChevronDown } from 'lucide-react'

const leadsList = [
  {
    id: 1,
    name: 'Acme Corp',
    contact: 'John Smith',
    score: 95,
    stage: 'Negotiation',
    value: '$120K',
    days: 12,
    starred: true
  },
  {
    id: 2,
    name: 'TechVenture Inc',
    contact: 'Sarah Johnson',
    score: 82,
    stage: 'Demo Scheduled',
    value: '$85K',
    days: 5,
    starred: true
  },
  {
    id: 3,
    name: 'Global Solutions',
    contact: 'Mike Chen',
    score: 76,
    stage: 'Qualification',
    value: '$200K',
    days: 3,
    starred: false
  },
  {
    id: 4,
    name: 'StartupXYZ',
    contact: 'Emma Davis',
    score: 68,
    stage: 'Initial Contact',
    value: '$50K',
    days: 8,
    starred: false
  },
  {
    id: 5,
    name: 'Enterprise Corp',
    contact: 'David Wilson',
    score: 89,
    stage: 'Proposal Sent',
    value: '$300K',
    days: 2,
    starred: true
  },
  {
    id: 6,
    name: 'Innovation Labs',
    contact: 'Lisa Anderson',
    score: 61,
    stage: 'Initial Contact',
    value: '$75K',
    days: 15,
    starred: false
  },
]

const stageColors: Record<string, string> = {
  'Initial Contact': 'bg-slate-600/30 text-slate-300',
  'Qualification': 'bg-blue-600/30 text-blue-300',
  'Demo Scheduled': 'bg-purple-600/30 text-purple-300',
  'Proposal Sent': 'bg-orange-600/30 text-orange-300',
  'Negotiation': 'bg-green-600/30 text-green-300',
}

const getScoreColor = (score: number) => {
  if (score >= 85) return 'text-green-400'
  if (score >= 70) return 'text-yellow-400'
  return 'text-orange-400'
}

export default function LeadsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filter, setFilter] = useState('all')

  const filteredLeads = leadsList.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.contact.toLowerCase().includes(searchTerm.toLowerCase())
    if (filter === 'hot') return matchesSearch && lead.score >= 80
    if (filter === 'starred') return matchesSearch && lead.starred
    return matchesSearch
  })

  const totalValue = leadsList.reduce((sum, lead) => {
    return sum + parseInt(lead.value.replace(/[^0-9]/g, ''))
  }, 0)

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Leads</h1>
          <p className="text-slate-400 mt-1">Manage and track your pipeline</p>
        </div>
      </header>

      <div className="px-8 py-8">
        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400 text-sm font-medium">Total Leads</p>
            <p className="text-3xl font-bold text-white mt-2">{leadsList.length}</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400 text-sm font-medium">Hot Leads</p>
            <p className="text-3xl font-bold text-white mt-2">{leadsList.filter(l => l.score >= 80).length}</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400 text-sm font-medium">Pipeline Value</p>
            <p className="text-3xl font-bold text-white mt-2">${(totalValue / 1000).toFixed(0)}K</p>
          </div>
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-400 text-sm font-medium">Avg Deal Size</p>
            <p className="text-3xl font-bold text-white mt-2">${(totalValue / leadsList.length / 1000).toFixed(0)}K</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search leads..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition"
            />
          </div>
          <div className="flex gap-2">
            {[
              { label: 'All', value: 'all' },
              { label: 'Hot Leads', value: 'hot' },
              { label: 'Starred', value: 'starred' }
            ].map(f => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === f.value
                    ? 'bg-brand-600 text-white'
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-700/50 border-b border-slate-700">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Company</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Contact</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Score</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Stage</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Deal Value</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-slate-300">Activity</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-slate-300"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {filteredLeads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-slate-700/50 transition">
                    <td className="px-6 py-4">
                      <span className="font-semibold text-white">{lead.name}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">{lead.contact}</td>
                    <td className="px-6 py-4">
                      <span className={`font-bold text-lg ${getScoreColor(lead.score)}`}>
                        {lead.score}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-sm font-medium px-3 py-1 rounded-full ${stageColors[lead.stage]}`}>
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white font-semibold">{lead.value}</td>
                    <td className="px-6 py-4 text-slate-400 text-sm">{lead.days}d ago</td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-slate-400 hover:text-yellow-400 transition">
                        <Star
                          className="w-5 h-5"
                          fill={lead.starred ? 'currentColor' : 'none'}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filteredLeads.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-400">No leads found</p>
          </div>
        )}
      </div>
    </div>
  )
}
