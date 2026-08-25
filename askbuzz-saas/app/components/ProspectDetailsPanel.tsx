'use client'

import { Prospect } from '@/lib/mockProspects'
import { X } from 'lucide-react'

interface ProspectDetailsPanelProps {
  prospect: Prospect
  onClose: () => void
  onDraftOutreach: () => void
}

export default function ProspectDetailsPanel({
  prospect,
  onClose,
  onDraftOutreach,
}: ProspectDetailsPanelProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'bg-green-500/20 text-green-300'
    if (score >= 70) return 'bg-yellow-500/20 text-yellow-300'
    return 'bg-orange-500/20 text-orange-300'
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="w-full max-w-md bg-slate-800 border-l border-slate-700 h-full overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 border-b border-slate-700 bg-slate-800 px-6 py-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">Why AskBuzz Prioritized This</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-700 rounded transition"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Prospect Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">{prospect.name}</h3>
            <div className="space-y-1 text-sm text-slate-400">
              <p>{prospect.role}</p>
              <p>{prospect.company}</p>
            </div>
          </div>

          {/* Scoring Breakdown */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Scoring Breakdown
            </h4>
            <div className="space-y-4">
              {[
                { label: 'ICP Fit', score: prospect.icpFit },
                { label: 'Persona Fit', score: prospect.personaFit },
                { label: 'Intent', score: prospect.intent },
                { label: 'Engagement', score: prospect.engagement },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-slate-300">{item.label}</span>
                    <span className={`text-sm font-semibold px-3 py-1 rounded-full ${getScoreColor(item.score)}`}>
                      {item.score}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-500 to-brand-400"
                      style={{ width: `${item.score}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why Now */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Why Now
            </h4>
            <ul className="space-y-2">
              {prospect.whyNow.map((reason, idx) => (
                <li key={idx} className="flex gap-2 text-sm text-slate-300">
                  <span className="text-green-400 mt-0.5">✓</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sources */}
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
              Sources Considered
            </h4>
            <div className="flex flex-wrap gap-2">
              {prospect.signals.map((signal, idx) => (
                <span
                  key={idx}
                  className="text-xs px-3 py-1 rounded-full bg-slate-700/50 text-slate-300"
                >
                  {signal}
                </span>
              ))}
            </div>
          </div>

          {/* Last Signal */}
          <div className="pt-4 border-t border-slate-700">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-slate-400">Last Signal</span>
              <span className="text-sm font-medium text-white">{prospect.lastSignal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Confidence</span>
              <span className="text-sm font-medium text-white capitalize">{prospect.confidence}</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-slate-700/30 border border-slate-700 rounded-lg p-3">
            <p className="text-xs text-slate-400">
              Recommendations are based on currently available evidence.
            </p>
          </div>

          {/* Actions */}
          <div className="pt-4 space-y-3 border-t border-slate-700">
            <button
              onClick={onDraftOutreach}
              className="w-full px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition"
            >
              Draft Outreach
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700/50 font-medium transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
