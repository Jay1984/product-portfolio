'use client'

import Link from 'next/link'
import { ArrowRight, Zap, MessageSquare, BarChart3, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-900 via-brand-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-brand-900/80 border-b border-brand-700/20">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">AskBuzz</span>
          </div>
          <div className="flex items-center gap-8">
            <a href="#features" className="text-slate-300 hover:text-white transition">Features</a>
            <a href="#pricing" className="text-slate-300 hover:text-white transition">Pricing</a>
            <Link href="/login" className="px-6 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition">
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center">
          <div className="inline-block px-4 py-1 rounded-full bg-brand-700/30 border border-brand-600/50 mb-6">
            <span className="text-sm font-medium text-brand-200">🚀 Introducing AskBuzz</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Your AI Sales <span className="bg-gradient-to-r from-brand-400 to-brand-300 bg-clip-text text-transparent">Assistant</span>
          </h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
            Close deals faster with intelligent lead qualification, real-time insights, and AI-powered conversation guidance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="px-8 py-4 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold transition flex items-center justify-center gap-2 group">
              Try Demo <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
            </Link>
            <button className="px-8 py-4 rounded-lg border border-slate-400 text-white font-semibold hover:bg-white/10 transition">
              View Docs
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Powerful Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: MessageSquare,
              title: 'Smart Conversations',
              desc: 'AI-guided real-time coaching for better customer interactions'
            },
            {
              icon: BarChart3,
              title: 'Sales Insights',
              desc: 'Real-time analytics and deal intelligence at your fingertips'
            },
            {
              icon: Users,
              title: 'Lead Scoring',
              desc: 'Automatically qualify and prioritize high-value opportunities'
            }
          ].map((feature, idx) => (
            <div key={idx} className="p-8 rounded-xl bg-slate-800/50 border border-slate-700/50 hover:border-brand-500/50 transition group">
              <feature.icon className="w-12 h-12 text-brand-400 mb-4 group-hover:scale-110 transition" />
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-bold text-white text-center mb-16">Simple Pricing</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { name: 'Starter', price: '$99', users: 'Up to 3 users' },
            { name: 'Professional', price: '$299', users: 'Up to 20 users', popular: true },
            { name: 'Enterprise', price: 'Custom', users: 'Unlimited' }
          ].map((plan, idx) => (
            <div key={idx} className={`p-8 rounded-xl border transition ${
              plan.popular
                ? 'bg-gradient-to-b from-brand-600/20 to-brand-900/20 border-brand-500/50'
                : 'bg-slate-800/50 border-slate-700/50'
            }`}>
              {plan.popular && (
                <div className="inline-block px-3 py-1 rounded-full bg-brand-600 text-sm font-semibold text-white mb-4">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="text-4xl font-bold text-white mb-1">{plan.price}</div>
              <p className="text-slate-300 mb-6">{plan.users}</p>
              <button className={`w-full py-3 rounded-lg font-semibold transition ${
                plan.popular
                  ? 'bg-brand-600 hover:bg-brand-500 text-white'
                  : 'border border-slate-600 text-white hover:bg-white/10'
              }`}>
                Get Started
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="bg-gradient-to-r from-brand-600 to-brand-700 rounded-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to boost your sales?</h2>
          <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
            Join hundreds of sales teams using AskBuzz to close more deals faster.
          </p>
          <Link href="/dashboard" className="inline-block px-8 py-4 bg-white text-brand-600 font-semibold rounded-lg hover:bg-slate-100 transition">
            Start Free Trial
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-12">
        <div className="max-w-7xl mx-auto px-6 text-center text-slate-400 text-sm">
          <p>&copy; 2024 AskBuzz. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
