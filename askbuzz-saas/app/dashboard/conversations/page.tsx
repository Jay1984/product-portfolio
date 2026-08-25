'use client'

import { useState } from 'react'
import { Phone, Video, MessageCircle, Clock, Check, AlertCircle } from 'lucide-react'

const conversationsList = [
  {
    id: 1,
    contact: 'John Smith',
    company: 'Acme Corp',
    type: 'call',
    duration: '23 min',
    date: 'Today, 2:45 PM',
    score: 85,
    status: 'completed',
    suggestions: ['Great discovery phase', 'Could improve closing', '+3 follow-up questions']
  },
  {
    id: 2,
    contact: 'Sarah Johnson',
    company: 'TechVenture Inc',
    type: 'call',
    duration: 'Live',
    date: 'Today, 3:20 PM',
    score: null,
    status: 'active',
    suggestions: ['Real-time coaching active', 'Good rapport building', 'Suggest ROI discussion']
  },
  {
    id: 3,
    contact: 'Mike Chen',
    company: 'Global Solutions',
    type: 'email',
    duration: '5 min read',
    date: 'Yesterday, 4:15 PM',
    score: 92,
    status: 'completed',
    suggestions: ['Excellent email', 'Strong value prop', 'Perfect timing']
  },
  {
    id: 4,
    contact: 'Emma Davis',
    company: 'StartupXYZ',
    type: 'call',
    duration: '18 min',
    date: 'Yesterday, 1:30 PM',
    score: 71,
    status: 'completed',
    suggestions: ['Needs more discovery', 'Address budget concerns', 'Schedule follow-up']
  },
  {
    id: 5,
    contact: 'David Wilson',
    company: 'Enterprise Corp',
    type: 'video',
    duration: '31 min',
    date: '2 days ago',
    score: 88,
    status: 'completed',
    suggestions: ['Strong presentation', 'Good stakeholder engagement', 'Clear next steps']
  },
]

export default function ConversationsPage() {
  const [selectedConversation, setSelectedConversation] = useState<number | null>(null)

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'call':
        return <Phone className="w-5 h-5" />
      case 'video':
        return <Video className="w-5 h-5" />
      default:
        return <MessageCircle className="w-5 h-5" />
    }
  }

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Conversations</h1>
          <p className="text-slate-400 mt-1">Review and analyze your sales conversations</p>
        </div>
      </header>

      <div className="px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Conversations List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {conversationsList.map((conv) => (
                <div
                  key={conv.id}
                  onClick={() => setSelectedConversation(conv.id)}
                  className={`bg-slate-800 border rounded-xl p-6 cursor-pointer transition ${
                    selectedConversation === conv.id
                      ? 'border-brand-500 bg-slate-800/80'
                      : 'border-slate-700 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="text-slate-400">{getTypeIcon(conv.type)}</div>
                        <h3 className="font-semibold text-white text-lg">{conv.contact}</h3>
                        {conv.status === 'active' && (
                          <span className="text-xs px-2 py-1 rounded-full bg-green-600/30 text-green-300">Live</span>
                        )}
                      </div>
                      <p className="text-slate-400 text-sm mb-3">{conv.company}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-slate-400 flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {conv.duration}
                        </span>
                        <span className="text-slate-500">{conv.date}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      {conv.score && (
                        <div className="mb-2">
                          <div className="text-2xl font-bold text-white">{conv.score}</div>
                          <div className="text-xs text-slate-400">Quality Score</div>
                        </div>
                      )}
                      {conv.status === 'active' && (
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div>
            {selectedConversation ? (
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 sticky top-32">
                {(() => {
                  const conv = conversationsList.find(c => c.id === selectedConversation)!
                  return (
                    <>
                      <h2 className="text-xl font-bold text-white mb-4">{conv.contact}</h2>
                      <div className="space-y-4">
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Company</p>
                          <p className="text-white">{conv.company}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Duration</p>
                          <p className="text-white">{conv.duration}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Date</p>
                          <p className="text-white">{conv.date}</p>
                        </div>

                        {conv.score && (
                          <div className="bg-slate-700/50 rounded-lg p-4 mt-4">
                            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Quality Score</p>
                            <div className="flex items-end justify-between">
                              <div className="text-3xl font-bold text-white">{conv.score}</div>
                              <div className="text-xs text-green-400">↑ +8%</div>
                            </div>
                          </div>
                        )}

                        <div className="bg-slate-700/50 rounded-lg p-4">
                          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">AI Insights</p>
                          <ul className="space-y-2">
                            {conv.suggestions.map((suggestion, idx) => (
                              <li key={idx} className="flex items-start gap-2">
                                <Check className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                                <span className="text-sm text-slate-300">{suggestion}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <button className="w-full mt-4 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition">
                          Full Analysis
                        </button>
                      </div>
                    </>
                  )
                })()}
              </div>
            ) : (
              <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 text-center">
                <AlertCircle className="w-12 h-12 text-slate-500 mx-auto mb-4" />
                <p className="text-slate-400">Select a conversation to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
