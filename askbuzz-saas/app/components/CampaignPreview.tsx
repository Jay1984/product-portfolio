'use client'

import { X, CheckCircle, ArrowRight } from 'lucide-react'

interface CampaignPreviewProps {
  prospectCount: number
  onClose: () => void
}

export default function CampaignPreview({ prospectCount, onClose }: CampaignPreviewProps) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
      <div className="w-full max-w-md bg-slate-800 border-l border-slate-700 h-full overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 border-b border-slate-700 bg-slate-800 px-6 py-4 flex items-center justify-between">
          <h2 className="font-semibold text-white">Ready to Execute</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-slate-700 rounded transition"
          >
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Summary */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">AskBuzz has prepared:</h3>
            <div className="space-y-3">
              {[
                { icon: CheckCircle, label: `${prospectCount} prospects selected` },
                { icon: CheckCircle, label: `${prospectCount} personalized messages` },
                { icon: CheckCircle, label: 'Email + LinkedIn sequence' },
                { icon: CheckCircle, label: '12-day execution plan' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-green-400 flex-shrink-0" />
                  <span className="text-slate-300">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Explanation */}
          <div className="bg-slate-700/30 border border-slate-700 rounded-lg p-4">
            <p className="text-sm text-slate-300 mb-4">
              AskBuzz found and prioritized the opportunity. Buzz handles execution.
            </p>
            <div className="flex items-center justify-between text-xs text-slate-500 font-mono">
              <div className="space-y-1">
                <div>AskBuzz</div>
                <div className="ml-2 text-slate-600">↓ Recommendation</div>
                <div className="text-slate-600">Buzz Execution</div>
                <div className="ml-2 text-slate-600">↓ Campaign Outcome</div>
                <div className="text-slate-600">Better Future</div>
                <div className="text-slate-600">Recommendations</div>
              </div>
            </div>
          </div>

          {/* Context Suggestion */}
          <div className="bg-brand-500/10 border border-brand-500/30 rounded-lg p-4">
            <p className="text-sm text-brand-300 mb-4">
              I'm using your request and available prospect data.
            </p>
            <button className="w-full px-4 py-2 rounded-lg border border-brand-500/50 text-brand-300 hover:text-brand-200 hover:bg-brand-500/10 font-medium transition text-sm">
              Use CRM context (optional)
            </button>
          </div>

          {/* Actions */}
          <div className="space-y-3 pt-4 border-t border-slate-700">
            <button className="w-full px-4 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition">
              Review Campaign
            </button>
            <button className="w-full px-4 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition flex items-center justify-center gap-2">
              Launch in Buzz
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="w-full px-4 py-2 rounded-lg border border-slate-600 text-slate-300 hover:text-white hover:bg-slate-700/50 font-medium transition"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
