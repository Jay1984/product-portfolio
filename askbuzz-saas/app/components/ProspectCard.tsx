'use client'

import { Prospect } from '@/lib/mockProspects'
import { ChevronRight, Check } from 'lucide-react'

interface ProspectCardProps {
  prospect: Prospect
  isSelected: boolean
  onViewDetails: () => void
  onDraftOutreach: () => void
  onAddToCampaign: () => void
}

export default function ProspectCard({
  prospect,
  isSelected,
  onViewDetails,
  onDraftOutreach,
  onAddToCampaign,
}: ProspectCardProps) {
  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-green-400'
    if (score >= 75) return 'text-yellow-400'
    return 'text-orange-400'
  }

  const getConfidenceColor = (confidence: string) => {
    if (confidence === 'High') return 'bg-green-500/20 text-green-300'
    if (confidence === 'Medium') return 'bg-yellow-500/20 text-yellow-300'
    return 'bg-orange-500/20 text-orange-300'
  }

  return (
    <div className={`relative rounded-lg border transition ${isSelected ? 'bg-brand-600/10 border-brand-500' : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'}`}>
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-start gap-3">
              <button
                onClick={onAddToCampaign}
                className={`mt-0.5 p-1 rounded transition border ${isSelected ? 'bg-brand-600 border-brand-500 text-white' : 'bg-slate-700 border-slate-600 text-slate-400 hover:bg-slate-600'}`}
              >
                {isSelected ? <Check className="w-4 h-4" /> : <div className="w-4 h-4" />}
              </button>
              <div>
                <h3 className="text-lg font-semibold text-white">{prospect.name}</h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-sm text-slate-400">{prospect.role}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-sm text-slate-400">{prospect.company}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className={`text-3xl font-bold ${getScoreColor(prospect.score)}`}>
              {prospect.score}
            </div>
            <div className="text-xs text-slate-500 mt-1">Priority Score</div>
          </div>
        </div>

        {/* Confidence and Recommended Action */}
        <div className="flex items-center gap-4 mb-4 text-sm">
          <div>
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${getConfidenceColor(prospect.confidence)}`}>
              {prospect.confidence} Confidence
            </span>
          </div>
          <div>
            {prospect.recommendedAction === 'Wait' ? (
              <span className="text-slate-400 italic">
                ⏸ {prospect.recommendedAction}
              </span>
            ) : (
              <span className="text-brand-300 font-medium">
                → {prospect.recommendedAction}
              </span>
            )}
          </div>
        </div>

        {/* Why Now */}
        <div className="mb-6">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Why Now
          </p>
          <ul className="space-y-1">
            {prospect.whyNow.slice(0, 2).map((reason, idx) => (
              <li key={idx} className="text-sm text-slate-300">
                • {reason}
              </li>
            ))}
            {prospect.whyNow.length > 2 && (
              <li className="text-sm text-slate-500">
                + {prospect.whyNow.length - 2} more signal{prospect.whyNow.length - 2 !== 1 ? 's' : ''}
              </li>
            )}
          </ul>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 pt-4 border-t border-slate-700/50">
          <button
            onClick={onViewDetails}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/50 transition"
          >
            Why this prospect?
          </button>
          {prospect.recommendedAction !== 'Wait' && (
            <button
              onClick={onDraftOutreach}
              className="px-4 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-slate-700/50 transition flex items-center gap-1"
            >
              Draft outreach
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
