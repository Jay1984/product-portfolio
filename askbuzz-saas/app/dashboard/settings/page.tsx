'use client'

import { useState } from 'react'
import { Bell, Shield, Users, Zap, Save } from 'lucide-react'

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: true,
    dailyDigest: true,
    liveCoaching: true,
    emailAlerts: true,
    teamSize: '5',
    aiModel: 'advanced',
  })

  const handleChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="bg-slate-900 min-h-screen">
      {/* Header */}
      <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-40">
        <div className="px-8 py-6">
          <h1 className="text-3xl font-bold text-white">Settings</h1>
          <p className="text-slate-400 mt-1">Manage your account and preferences</p>
        </div>
      </header>

      <div className="px-8 py-8 max-w-4xl">
        {/* Notification Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-brand-400" />
            <h2 className="text-2xl font-bold text-white">Notifications</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between py-4 border-b border-slate-700">
              <div>
                <p className="font-semibold text-white">Push Notifications</p>
                <p className="text-sm text-slate-400">Receive alerts on your device</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.notifications}
                  onChange={(e) => handleChange('notifications', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-slate-700">
              <div>
                <p className="font-semibold text-white">Daily Digest</p>
                <p className="text-sm text-slate-400">Summary of your activities</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.dailyDigest}
                  onChange={(e) => handleChange('dailyDigest', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>

            <div className="flex items-center justify-between py-4">
              <div>
                <p className="font-semibold text-white">Email Alerts</p>
                <p className="text-sm text-slate-400">Important updates via email</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.emailAlerts}
                  onChange={(e) => handleChange('emailAlerts', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* AI Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Zap className="w-6 h-6 text-brand-400" />
            <h2 className="text-2xl font-bold text-white">AI & Coaching</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-white mb-2">AI Model</label>
              <select
                value={settings.aiModel}
                onChange={(e) => handleChange('aiModel', e.target.value)}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-brand-500 transition"
              >
                <option value="standard">Standard</option>
                <option value="advanced">Advanced</option>
                <option value="enterprise">Enterprise</option>
              </select>
            </div>

            <div className="flex items-center justify-between py-4 border-b border-slate-700">
              <div>
                <p className="font-semibold text-white">Live Coaching</p>
                <p className="text-sm text-slate-400">Real-time guidance during calls</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.liveCoaching}
                  onChange={(e) => handleChange('liveCoaching', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
              </label>
            </div>
          </div>
        </div>

        {/* Team Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Users className="w-6 h-6 text-brand-400" />
            <h2 className="text-2xl font-bold text-white">Team</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-white mb-2">Team Size</label>
            <select
              value={settings.teamSize}
              onChange={(e) => handleChange('teamSize', e.target.value)}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-brand-500 transition"
            >
              <option value="1">Just me</option>
              <option value="5">2-5 team members</option>
              <option value="20">6-20 team members</option>
              <option value="50">20+ team members</option>
            </select>
          </div>

          <div className="mt-6 p-4 bg-brand-600/20 border border-brand-500/30 rounded-lg">
            <p className="text-sm text-brand-200">Invite your team members to collaborate on deals and share coaching insights.</p>
            <button className="mt-4 px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-medium transition">
              Invite Team Members
            </button>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-6 h-6 text-brand-400" />
            <h2 className="text-2xl font-bold text-white">Security</h2>
          </div>

          <div className="space-y-4">
            <button className="w-full text-left px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg hover:border-slate-500 transition">
              <p className="font-semibold text-white">Change Password</p>
              <p className="text-sm text-slate-400">Update your password regularly</p>
            </button>
            <button className="w-full text-left px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg hover:border-slate-500 transition">
              <p className="font-semibold text-white">Two-Factor Authentication</p>
              <p className="text-sm text-slate-400">Add an extra layer of security</p>
            </button>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end">
          <button className="flex items-center gap-2 px-6 py-3 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold transition">
            <Save className="w-5 h-5" />
            Save Settings
          </button>
        </div>
      </div>
    </div>
  )
}
