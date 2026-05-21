'use client'

import { useState, useEffect } from 'react'
import { supabase, Lead } from '@/lib/supabase'
import { 
  ArrowLeft, 
  Users, 
  Mail, 
  Phone, 
  Calendar,
  Filter,
  Search,
  CheckCircle,
  Clock,
  XCircle,
  AlertCircle,
  RefreshCw
} from 'lucide-react'

export default function AdminDashboard() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState<'all' | 'new' | 'contacted' | 'qualified' | 'closed'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const ADMIN_PASSWORD = 'himalayan2026'

  useEffect(() => {
    if (isAuthenticated) {
      fetchLeads()
    }
  }, [isAuthenticated])

  const fetchLeads = async () => {
    setLoading(true)
    try {
      if (!supabase) throw new Error('Service unavailable')
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setLeads(data || [])
    } catch (err) {
      console.error('Error fetching leads:', err)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: number, status: Lead['status']) => {
    try {
      if (!supabase) return
      const { error } = await supabase
        .from('leads')
        .update({ status })
        .eq('id', id)

      if (error) throw error
      fetchLeads()
    } catch (err) {
      console.error('Error updating status:', err)
    }
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true)
    } else {
      alert('Incorrect password')
    }
  }

  const filteredLeads = leads.filter(lead => {
    const matchesFilter = filter === 'all' || lead.status === filter
    const matchesSearch = 
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.business_type.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const statusColors = {
    new: 'bg-blue-100 text-blue-700',
    contacted: 'bg-yellow-100 text-yellow-700',
    qualified: 'bg-green-100 text-green-700',
    closed: 'bg-gray-100 text-gray-700'
  }

  const statusIcons = {
    new: AlertCircle,
    contacted: Clock,
    qualified: CheckCircle,
    closed: XCircle
  }

  const formatBudget = (budget: string) => {
    return budget.replace(/-/g, ' ').replace(/\+/g, '+')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-mountain-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md border border-mountain-100">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-himalayan-100 rounded-2xl mb-4">
              <Users className="w-8 h-8 text-himalayan-600" />
            </div>
            <h1 className="text-2xl font-bold text-mountain-900">Admin Dashboard</h1>
            <p className="text-mountain-500 mt-2">Himalayan Webworks Lead Management</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-mountain-700 mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none"
                placeholder="Enter admin password"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-himalayan-600 text-white py-3 rounded-lg font-semibold hover:bg-himalayan-700 transition-colors"
            >
              Access Dashboard
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-sm text-himalayan-600 hover:underline flex items-center justify-center gap-1">
              <ArrowLeft className="w-4 h-4" />
              Back to Website
            </a>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-mountain-50">
      <header className="bg-white border-b border-mountain-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-himalayan-100 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-himalayan-600" />
              </div>
              <div>
                <h1 className="font-bold text-mountain-900">Lead Dashboard</h1>
                <p className="text-xs text-mountain-500">Himalayan Webworks</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={fetchLeads}
                className="p-2 text-mountain-600 hover:text-himalayan-600 transition-colors"
                title="Refresh"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
              <a 
                href="/" 
                className="text-sm text-himalayan-600 hover:underline flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Site
              </a>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Total Leads', value: leads.length, color: 'bg-himalayan-50 text-himalayan-700' },
            { label: 'New', value: leads.filter(l => l.status === 'new').length, color: 'bg-blue-50 text-blue-700' },
            { label: 'Contacted', value: leads.filter(l => l.status === 'contacted').length, color: 'bg-yellow-50 text-yellow-700' },
            { label: 'Qualified', value: leads.filter(l => l.status === 'qualified').length, color: 'bg-green-50 text-green-700' },
          ].map((stat, index) => (
            <div key={index} className={`${stat.color} rounded-xl p-4`}>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl border border-mountain-200 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-mountain-400" />
              <input
                type="text"
                placeholder="Search by name, email, or business type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="w-4 h-4 text-mountain-500" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="px-4 py-2 rounded-lg border border-mountain-200 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none"
              >
                <option value="all">All Status</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="qualified">Qualified</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-mountain-200 overflow-hidden">
          {loading ? (
            <div className="p-12 text-center">
              <div className="w-8 h-8 border-2 border-himalayan-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
              <p className="text-mountain-500">Loading leads...</p>
            </div>
          ) : filteredLeads.length === 0 ? (
            <div className="p-12 text-center">
              <Users className="w-12 h-12 text-mountain-300 mx-auto mb-4" />
              <p className="text-mountain-500">No leads found</p>
              <p className="text-sm text-mountain-400 mt-1">
                {searchQuery ? 'Try adjusting your search' : 'Leads will appear here when clients contact you'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-mountain-50 border-b border-mountain-200">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Name</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Contact</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Business</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Budget</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Date</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Status</th>
                    <th className="text-left px-6 py-4 text-sm font-semibold text-mountain-700">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-mountain-100">
                  {filteredLeads.map((lead) => {
                    const StatusIcon = statusIcons[lead.status]
                    return (
                      <tr key={lead.id} className="hover:bg-mountain-50 transition-colors">
                        <td className="px-6 py-4">
                          <div className="font-medium text-mountain-900">{lead.name}</div>
                          <div className="text-sm text-mountain-500 mt-1 max-w-xs truncate">{lead.message}</div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-mountain-600">
                            <Mail className="w-4 h-4" />
                            {lead.email}
                          </div>
                          <div className="flex items-center gap-2 text-sm text-mountain-600 mt-1">
                            <Phone className="w-4 h-4" />
                            {lead.phone}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-mountain-100 text-mountain-700 capitalize">
                            {lead.business_type}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-mountain-600 capitalize">
                          {formatBudget(lead.budget)}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2 text-sm text-mountain-500">
                            <Calendar className="w-4 h-4" />
                            {new Date(lead.created_at || '').toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric'
                            })}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium capitalize ${statusColors[lead.status]}`}>
                            <StatusIcon className="w-3.5 h-3.5" />
                            {lead.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <select
                            value={lead.status}
                            onChange={(e) => updateStatus(lead.id!, e.target.value as Lead['status'])}
                            className="text-sm border border-mountain-200 rounded-lg px-3 py-1.5 focus:border-himalayan-400 focus:ring-2 focus:ring-himalayan-100 outline-none"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="qualified">Qualified</option>
                            <option value="closed">Closed</option>
                          </select>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
