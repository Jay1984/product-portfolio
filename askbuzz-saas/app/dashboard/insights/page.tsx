'use client'

import { TrendingUp, TrendingDown, BarChart3, PieChart } from 'lucide-react'

const performanceMetrics = [
  { name: 'Call Completion Rate', value: '94%', change: '+2%', trend: 'up' },
  { name: 'Avg Call Duration', value: '24 min', change: '+3 min', trend: 'up' },
  { name: 'Demo Conversion', value: '68%', change: '-1%', trend: 'down' },
  { name: 'Objection Resolution', value: '82%', change: '+5%', trend: 'up' },
]

const weeklyData = [
  { day: 'Mon', calls: 12, deals: 2 },
  { day: 'Tue', calls: 15, deals: 3 },
  { day: 'Wed', calls: 10, deals: 1 },
  { day: 'Thu', calls: 18, deals: 3 },
  { day: 'Fri', calls: 14, deals: 2 },
  { day: 'Sat', calls: 5, deals: 1 },
  { day: 'Sun', calls: 3, deals: 0 },
]

const topPerformers = [
  { technique: 'Discovery Questions', score: 88, time: '8-10 min avg' },
  { technique: 'Value Proposition', score: 85, time: 'Clearly stated' },
  { technique: 'Objection Handling', score: 79, time: 'Improved by 12%' },
  { technique: 'Closing', score: 76, time: 'Need practice' },
]

const stagePipeline = [
  { stage: 'Qualification', leads: 12, percent: 20 },
  { stage: 'Demo', leads: 15, percent: 25 },
  { stage: 'Proposal', leads: 18, percent: 30 },
  { stage: 'Negotiation', leads: 15, percent: 25 },
]

export default function InsightsPage() {
  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Insights</h1>
          <p className="text-slate-400 mt-1">Deep dive into your sales performance</p>
        </div>
      </header>

      <div className="px-8 py-8">
        {/* Performance Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          {performanceMetrics.map((metric, idx) => (
            <div key={idx} className="bg-slate-800 border border-slate-700 rounded-xl p-6">
              <p className="text-slate-400 text-sm font-medium">{metric.name}</p>
              <p className="text-3xl font-bold text-white mt-2">{metric.value}</p>
              <div className="flex items-center gap-2 mt-2">
                {metric.trend === 'up' ? (
                  <TrendingUp className="w-4 h-4 text-green-400" />
                ) : (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                )}
                <span className={metric.trend === 'up' ? 'text-green-400' : 'text-red-400'}>
                  {metric.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Weekly Activity */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Weekly Activity</h2>
            <div className="space-y-4">
              {weeklyData.map((day, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-300">{day.day}</span>
                    <span className="text-xs text-slate-400">{day.calls} calls • {day.deals} deals</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-brand-400"
                      style={{ width: `${(day.calls / 18) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sales Technique Scores */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Technique Scores</h2>
            <div className="space-y-5">
              {topPerformers.map((performer, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-300">{performer.technique}</span>
                    <span className="text-sm font-bold text-white">{performer.score}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden mb-1">
                    <div
                      className={`h-full ${
                        performer.score >= 85 ? 'bg-green-500' :
                        performer.score >= 75 ? 'bg-yellow-500' :
                        'bg-orange-500'
                      }`}
                      style={{ width: `${performer.score}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400">{performer.time}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pipeline Breakdown */}
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Pipeline Breakdown</h2>
            <div className="space-y-4">
              {stagePipeline.map((item, idx) => (
                <div key={idx}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-300">{item.stage}</span>
                    <span className="text-sm font-bold text-white">{item.leads} leads</span>
                  </div>
                  <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-purple-500"
                      style={{ width: `${item.percent}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">{item.percent}% of pipeline</p>
                </div>
              ))}
            </div>
          </div>

          {/* Win Rate Trend */}
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">30-Day Win Rate</h2>
            <div className="flex items-end justify-between h-48">
              {[65, 62, 68, 71, 69, 72, 75, 78, 76, 79, 82, 85, 87].map((rate, idx) => (
                <div key={idx} className="flex-1 mx-1 relative group">
                  <div
                    className="w-full bg-gradient-to-t from-brand-500 to-brand-400 rounded-t transition-all group-hover:opacity-80"
                    style={{ height: `${rate * 0.8}px` }}
                  ></div>
                  <div className="absolute bottom-0 left-0 right-0 text-center mb-2 opacity-0 group-hover:opacity-100 transition text-white text-xs font-bold">
                    {rate}%
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-slate-400 mt-4">Steady improvement over the last 2 weeks</p>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-8 bg-gradient-to-r from-blue-600/20 to-blue-900/20 border border-blue-500/30 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4">AI Recommendations</h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-3 text-slate-300">
              <span className="text-blue-400 font-bold mt-0.5">•</span>
              Your discovery phase is strong. Focus on improving closing techniques to increase conversion rate.
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <span className="text-blue-400 font-bold mt-0.5">•</span>
              Schedule coaching sessions for objection handling - there's room for a 5-10% improvement.
            </li>
            <li className="flex items-start gap-3 text-slate-300">
              <span className="text-blue-400 font-bold mt-0.5">•</span>
              Your Wednesday performance dips. Consider scheduling follow-ups to maintain momentum.
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}
