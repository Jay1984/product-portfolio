'use client'

import { Prospect } from '@/lib/mockProspects'
import { X, Copy, RotateCcw } from 'lucide-react'

interface OutreachPanelProps {
  prospect: Prospect
  onClose: () => void
}

export default function OutreachPanel({ prospect, onClose }: OutreachPanelProps) {
  const generateEmail = (prospect: Prospect) => {
    if (prospect.recommendedAction === 'Email' || prospect.recommendedAction === 'LinkedIn') {
      return `Subject: Quick thought on ${prospect.company}'s revenue ops

Hi ${prospect.name},

I was looking at ${prospect.company}'s recent expansion and noticed something interesting: ${
        prospect.hiringInfo
          ? `you're building out your SDR team (${prospect.hiringInfo})`
          : 'your team has been making some smart moves'
      }.

The reason I'm reaching out is that we work with similar revenue teams to ${
        prospect.icpFit >= 85 ? 'improve sales efficiency during growth phases' : 'scale their outreach'
      }. Given your focus on ${prospect.role.toLowerCase()}, I thought it might be worth a quick 15-minute conversation.

No pressure either way — but if it makes sense, I'm happy to hop on a call this week.

Best,
[Your name]
[Your title]
[Your company]`
    }
    return 'Phone call recommended — personalize in real time based on research.'
  }

  const email = generateEmail(prospect)

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="w-full max-w-md bg-slate-800 border-l border-slate-700 h-full overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 border-b border-slate-700 bg-slate-800 px-6 py-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">Draft Outreach</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-700 rounded transition"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Prospect */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">{prospect.name}</h3>
            <p className="text-sm text-slate-400">{prospect.role} at {prospect.company}</p>
          </div>

          {/* Recommended Channel */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Recommended Channel
            </h4>
            <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
              <div className="font-semibold text-white mb-2">{prospect.recommendedAction}</div>
              <p className="text-sm text-slate-300">
                {prospect.recommendedAction === 'Email'
                  ? 'Previous CRM relationship + high-confidence buying signal.'
                  : prospect.recommendedAction === 'LinkedIn'
                    ? 'New executive role + active social engagement.'
                    : 'Best for establishing rapport and gauging fit directly.'}
              </p>
            </div>
          </div>

          {/* Email Draft */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Email Draft
            </h4>
            <div className="bg-slate-700/30 border border-slate-700 rounded-lg p-4 text-sm text-slate-300 whitespace-pre-wrap font-mono text-xs leading-relaxed">
              {email}
            </div>
          </div>

          {/* Personalization Info */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Personalized Using
            </h4>
            <div className="space-y-2">
              {[
                { icon: '✓', label: 'Role' },
                { icon: '✓', label: 'Company context' },
                { icon: prospect.hiringInfo ? '✓' : '—', label: 'Hiring signal' },
                { icon: prospect.previousInteraction ? '✓' : '—', label: 'Previous interaction' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-sm">
                  <span className={item.icon === '✓' ? 'text-green-400' : 'text-slate-500'}>
                    {item.icon}
                  </span>
                  <span className={item.icon === '✓' ? 'text-slate-300' : 'text-slate-500'}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
            <p className="text-xs text-blue-300">
              This message uses only information from your prospect data. Always verify details before sending.
            </p>
          </div>

          {/* Actions */}
          <div className="pt-4 space-y-2 border-t border-slate-700">
            <button className="w-full px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white font-medium transition flex items-center justify-center gap-2">
              <Copy className="w-4 h-4" />
              Copy Message
            </button>
            <button className="w-full px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white font-medium transition flex items-center justify-center gap-2">
              <RotateCcw className="w-4 h-4" />
              Regenerate
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition"
            >
              Use This Message
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
