'use client'

import { useState } from 'react'
import { Zap, ArrowRight } from 'lucide-react'
import ProspectResults from './components/ProspectResults'

type Page = 'ask' | 'results'

const examplePrompts = [
  'Find SaaS companies hiring SDRs',
  'Who should I re-engage from my CRM?',
  'Find prospects showing buying signals',
]

export default function Home() {
  const [currentPage, setCurrentPage] = useState<Page>('ask')
  const [isSearching, setIsSearching] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (query: string) => {
    if (!query.trim()) return

    setSearchQuery(query)
    setIsSearching(true)

    setTimeout(() => {
      setIsSearching(false)
      setCurrentPage('results')
    }, 1500)
  }

  const handleExamplePrompt = (prompt: string) => {
    handleSearch(prompt)
  }

  const handleBack = () => {
    setCurrentPage('ask')
    setSearchQuery('')
  }

  if (currentPage === 'results') {
    return <ProspectResults onBack={handleBack} query={searchQuery} isLoading={isSearching} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-900 to-brand-900/20 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800">
        <div className="max-w-4xl mx-auto px-6 py-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-white">AskBuzz</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-2xl w-full">
          {/* Title */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              Ask for prospects
            </h1>
            <p className="text-xl text-slate-400">
              Find, prioritize, and act on the best opportunities. Fast.
            </p>
          </div>

          {/* Search Input */}
          <div className="mb-8">
            <SearchInput
              onSearch={handleSearch}
              isSearching={isSearching}
            />
          </div>

          {/* Example Prompts */}
          <div>
            <p className="text-sm font-medium text-slate-400 mb-4">Try these:</p>
            <div className="space-y-3">
              {examplePrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleExamplePrompt(prompt)}
                  disabled={isSearching}
                  className="w-full text-left px-4 py-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-brand-500/50 hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <p className="text-slate-300 font-medium">{prompt}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-6">
        <div className="max-w-4xl mx-auto px-6 text-center text-slate-500 text-sm">
          <p>AskBuzz finds and prioritizes prospects. Buzz handles execution.</p>
        </div>
      </footer>
    </div>
  )
}

interface SearchInputProps {
  onSearch: (query: string) => void
  isSearching: boolean
}

function SearchInput({ onSearch, isSearching }: SearchInputProps) {
  const [query, setQuery] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Find me 5 B2B SaaS prospects I should prioritize today."
        disabled={isSearching}
        className="w-full px-6 py-4 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
      />
      <button
        type="submit"
        disabled={isSearching || !query.trim()}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 text-slate-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition"
      >
        <ArrowRight className="w-6 h-6" />
      </button>
    </form>
  )
}
