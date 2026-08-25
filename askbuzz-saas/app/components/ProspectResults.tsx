'use client'

import { useState } from 'react'
import { ArrowLeft, ChevronRight } from 'lucide-react'
import { Prospect, mockProspects } from '@/lib/mockProspects'
import ProspectCard from './ProspectCard'
import ProspectDetailsPanel from './ProspectDetailsPanel'
import OutreachPanel from './OutreachPanel'
import CampaignPreview from './CampaignPreview'

type Panel = null | 'details' | 'outreach' | 'campaign'

interface ProspectResultsProps {
  onBack: () => void
  query: string
  isLoading: boolean
}

export default function ProspectResults({ onBack, query, isLoading }: ProspectResultsProps) {
  const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null)
  const [activePanel, setActivePanel] = useState<Panel>(null)
  const [selectedForCampaign, setSelectedForCampaign] = useState<Set<string>>(new Set())

  const handleViewDetails = (prospect: Prospect) => {
    setSelectedProspect(prospect)
    setActivePanel('details')
  }

  const handleDraftOutreach = (prospect: Prospect) => {
    setSelectedProspect(prospect)
    setActivePanel('outreach')
  }

  const handleAddToCampaign = (prospectId: string) => {
    setSelectedForCampaign(prev => {
      const newSet = new Set(prev)
      if (newSet.has(prospectId)) {
        newSet.delete(prospectId)
      } else {
        newSet.add(prospectId)
      }
      return newSet
    })
  }

  const handleCloseCampaign = () => {
    setActivePanel(null)
    setSelectedForCampaign(new Set())
  }

  if (isLoading) {
    return <LoadingState />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-brand-900/20 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 sticky top-0 z-40 bg-slate-900/95 backdrop-blur">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <div className="text-sm text-slate-400">
            {selectedForCampaign.size > 0 && (
              <span className="text-brand-400 font-medium">{selectedForCampaign.size} selected</span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 max-w-6xl mx-auto w-full px-6 py-12">
        {/* Intro */}
        <div className="mb-12">
          <h1 className="text-3xl font-bold text-white mb-3">
            5 prospects worth prioritizing today
          </h1>
          <p className="text-slate-400">
            I ranked them based on fit, seniority, available buying signals, and relationship context.
          </p>
        </div>

        {/* Prospects Grid */}
        <div className="grid gap-4">
          {mockProspects.map((prospect) => (
            <ProspectCard
              key={prospect.id}
              prospect={prospect}
              isSelected={selectedForCampaign.has(prospect.id)}
              onViewDetails={() => handleViewDetails(prospect)}
              onDraftOutreach={() => handleDraftOutreach(prospect)}
              onAddToCampaign={() => handleAddToCampaign(prospect.id)}
            />
          ))}
        </div>
      </div>

      {/* Campaign Button */}
      {selectedForCampaign.size > 0 && (
        <div className="border-t border-slate-800 bg-slate-900/95 backdrop-blur sticky bottom-0">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            <p className="text-sm text-slate-400">
              {selectedForCampaign.size} prospect{selectedForCampaign.size !== 1 ? 's' : ''} ready to execute
            </p>
            <button
              onClick={() => setActivePanel('campaign')}
              className="flex items-center gap-2 px-6 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition"
            >
              Launch Campaign
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Side Panels */}
      {activePanel === 'details' && selectedProspect && (
        <ProspectDetailsPanel
          prospect={selectedProspect}
          onClose={() => setActivePanel(null)}
          onDraftOutreach={() => handleDraftOutreach(selectedProspect)}
        />
      )}

      {activePanel === 'outreach' && selectedProspect && (
        <OutreachPanel
          prospect={selectedProspect}
          onClose={() => setActivePanel(null)}
        />
      )}

      {activePanel === 'campaign' && selectedForCampaign.size > 0 && (
        <CampaignPreview
          prospectCount={selectedForCampaign.size}
          onClose={handleCloseCampaign}
        />
      )}
    </div>
  )
}

function LoadingState() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-brand-900/20 flex items-center justify-center">
      <div className="text-center">
        <div className="space-y-6">
          <div>
            <p className="text-slate-300 font-medium mb-4">Understanding your request...</p>
            <div className="h-1 w-48 bg-slate-800 rounded-full overflow-hidden mx-auto">
              <div className="h-full bg-gradient-to-r from-brand-500 to-brand-400 animate-pulse"></div>
            </div>
          </div>
          <div className="space-y-2 text-sm text-slate-500">
            <p>Finding matching prospects...</p>
            <p>Checking relevant signals...</p>
            <p>Ranking opportunities...</p>
          </div>
        </div>
      </div>
    </div>
  )
}
