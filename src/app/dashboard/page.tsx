'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { signOut } from 'next-auth/react';
import { Database, BarChart3, Users, Settings, LogOut } from 'lucide-react';

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!session) {
    router.push('/login');
    return null;
  }

  const stats = [
    {
      icon: Database,
      label: 'Data Sources',
      value: '12',
      change: '+2 this month',
      color: 'bg-blue-500',
    },
    {
      icon: BarChart3,
      label: 'Active Connections',
      value: '24',
      change: '+8 this week',
      color: 'bg-primary-500',
    },
    {
      icon: Users,
      label: 'Shared With',
      value: '8',
      change: '3 organizations',
      color: 'bg-purple-500',
    },
  ];

  return (
    <div className="min-h-screen bg-secondary-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-secondary-800 mb-2">
                Welcome back, {session.user?.name}!
              </h1>
              <p className="text-secondary-600">{session.user?.email}</p>
            </div>
            <button
              onClick={() => signOut({ callbackUrl: '/' })}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
            >
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} rounded-lg p-3`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-secondary-800 mb-1">
                {stat.value}
              </h3>
              <p className="text-secondary-600 text-sm mb-1">{stat.label}</p>
              <p className="text-primary-500 text-xs font-semibold">{stat.change}</p>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-bold text-secondary-800 mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { action: 'Data sync completed', time: '2 hours ago', status: 'success' },
              { action: 'New connection request', time: '5 hours ago', status: 'pending' },
              { action: 'Report generated', time: '1 day ago', status: 'success' },
              { action: 'API key updated', time: '2 days ago', status: 'success' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-secondary-200 last:border-0">
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-2 rounded-full ${activity.status === 'success' ? 'bg-green-500' : 'bg-yellow-500'}`}></div>
                  <span className="text-secondary-700">{activity.action}</span>
                </div>
                <span className="text-secondary-500 text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">Quick Actions</h2>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition">
                <span className="text-primary-700 font-semibold">Connect New Data Source</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition">
                <span className="text-primary-700 font-semibold">Generate Report</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-primary-50 hover:bg-primary-100 rounded-lg transition">
                <span className="text-primary-700 font-semibold">Manage Permissions</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-secondary-800 mb-4">Account Settings</h2>
            <div className="space-y-3">
              <button className="w-full text-left px-4 py-3 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition flex items-center gap-3">
                <Settings className="w-5 h-5 text-secondary-600" />
                <span className="text-secondary-700 font-semibold">Profile Settings</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition flex items-center gap-3">
                <Database className="w-5 h-5 text-secondary-600" />
                <span className="text-secondary-700 font-semibold">Data Preferences</span>
              </button>
              <button className="w-full text-left px-4 py-3 bg-secondary-50 hover:bg-secondary-100 rounded-lg transition flex items-center gap-3">
                <Users className="w-5 h-5 text-secondary-600" />
                <span className="text-secondary-700 font-semibold">Team Management</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
