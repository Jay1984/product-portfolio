'use client'

import { BarChart3, TrendingUp, Users, MessageSquare, Target, Zap } from 'lucide-react'

const dashboardStats = [
  { label: 'Active Conversations', value: '24', change: '+12%', icon: MessageSquare, color: 'brand' },
  { label: 'Hot Leads', value: '8', change: '+3', icon: Target, color: 'orange' },
  { label: 'Win Rate', value: '67%', change: '+5%', icon: TrendingUp, color: 'green' },
  { label: 'Avg Deal Size', value: '$45K', change: '+$8K', icon: Zap, color: 'purple' },
]

const recentLeads = [
  { id: 1, name: 'Acme Corp', stage: 'Qualification', confidence: 85, lastActivity: '2 hours ago' },
  { id: 2, name: 'TechVenture Inc', stage: 'Demo Scheduled', confidence: 72, lastActivity: '1 day ago' },
  { id: 3, name: 'Global Solutions', stage: 'Negotiation', confidence: 91, lastActivity: '30 mins ago' },
  { id: 4, name: 'StartupXYZ', stage: 'Qualification', confidence: 58, lastActivity: '3 days ago' },
]

const conversationInsights = [
  { metric: 'Objection Handling', score: 82, trend: 'up' },
  { metric: 'Discovery Quality', score: 76, trend: 'up' },
  { metric: 'Closing Techniques', score: 89, trend: 'flat' },
  { metric: 'Relationship Building', score: 71, trend: 'up' },
]

export default function Dashboard() {
  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="text-slate-400 mt-1">Welcome back, Sarah! Here's your sales performance.</p>
        </div>
      </header>

      <div className="px-8 py-8">
        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat, idx) => {
            const colors = {
              brand: 'from-brand-600/20 to-brand-900/20 border-brand-500/30',
              orange: 'from-orange-600/20 to-orange-900/20 border-orange-500/30',
              green: 'from-green-600/20 to-green-900/20 border-green-500/30',
              purple: 'from-purple-600/20 to-purple-900/20 border-purple-500/30',
            }
            return (
              <div key={idx} className={`bg-gradient-to-br ${colors[stat.color as keyof typeof colors]} border rounded-xl p-6`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
                    <p className="text-sm text-green-400 mt-2">{stat.change}</p>
                  </div>
                  <stat.icon className="w-10 h-10 text-slate-500" />
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Leads */}
          <div className="lg:col-span-2 bg-slate-800 border border-slate-700 rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Hot Leads</h2>
              <a href="#" className="text-brand-400 hover:text-brand-300 text-sm font-medium">View All</a>
            </div>

            <div className="space-y-4">
              {recentLeads.map((lead) => (
                <div key={lead.id} className="bg-slate-700/50 rounded-lg p-4 hover:bg-slate-700/70 transition cursor-pointer border border-slate-600/50">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-white">{lead.name}</h3>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs px-3 py-1 rounded-full bg-brand-600/30 text-brand-300">{lead.stage}</span>
                        <span className="text-xs text-slate-400">{lead.lastActivity}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-white">{lead.confidence}%</div>
                      <div className="w-24 h-2 bg-slate-600 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-gradient-to-r from-brand-500 to-brand-400"
                          style={{ width: `${lead.confidence}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Conversation Insights */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Your Performance</h2>

            <div className="space-y-5">
              {conversationInsights.map((insight, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-300">{insight.metric}</span>
                    <span className={`text-sm font-bold ${insight.score >= 80 ? 'text-green-400' : insight.score >= 70 ? 'text-yellow-400' : 'text-orange-400'}`}>
                      {insight.score}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-600 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${insight.score >= 80 ? 'bg-green-500' : insight.score >= 70 ? 'bg-yellow-500' : 'bg-orange-500'}`}
                      style={{ width: `${insight.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition">
              View Detailed Insights
            </button>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-8 bg-gradient-to-r from-brand-600/20 to-brand-900/20 border border-brand-500/30 rounded-xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">AI Coaching Available</h3>
          <p className="text-slate-300 mb-4">Get real-time suggestions during your next sales call</p>
          <button className="px-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold transition">
            Start Live Coaching
          </button>
        </div>
      </div>
    </div>
  )
}
