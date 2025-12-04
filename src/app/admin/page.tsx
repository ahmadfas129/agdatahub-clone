'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import {
  Users,
  FileText,
  DollarSign,
  TrendingUp,
  Activity,
  Settings,
  Shield,
} from 'lucide-react';

export default function AdminDashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalRevenue: 0,
    activeSubscriptions: 0,
    recentSignups: 0,
  });

  useEffect(() => {
    if (status === 'loading') return;
    
    if (!session) {
      router.push('/admin/login');
      return;
    }

    // Check if user is admin
    if (session.user?.email !== 'admin@ayushportal.com') {
      router.push('/dashboard');
      return;
    }

    // Fetch admin stats
    fetchStats();
  }, [session, status, router]);

  const fetchStats = async () => {
    // In production, fetch real stats from API
    setStats({
      totalUsers: 1247,
      totalRevenue: 45670,
      activeSubscriptions: 892,
      recentSignups: 34,
    });
  };

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!session || session.user?.email !== 'admin@ayushportal.com') {
    return null;
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers.toLocaleString(),
      icon: Users,
      change: '+12%',
      color: 'bg-blue-500',
    },
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: '+18%',
      color: 'bg-green-500',
    },
    {
      title: 'Active Subscriptions',
      value: stats.activeSubscriptions.toLocaleString(),
      icon: TrendingUp,
      change: '+8%',
      color: 'bg-purple-500',
    },
    {
      title: 'Recent Signups',
      value: stats.recentSignups.toLocaleString(),
      icon: Activity,
      change: '+23%',
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="min-h-screen bg-secondary-50">
      {/* Header */}
      <div className="bg-white shadow-md border-b border-secondary-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary-500 rounded-lg">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-secondary-900">Admin Dashboard</h1>
              <p className="text-secondary-600">Welcome back, Admin</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 ${stat.color} rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-green-600 text-sm font-semibold">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-secondary-600 text-sm mb-1">{stat.title}</h3>
              <p className="text-3xl font-bold text-secondary-900">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition text-left">
            <Users className="w-8 h-8 text-primary-500 mb-3" />
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              Manage Users
            </h3>
            <p className="text-secondary-600 text-sm">
              View and manage all registered users
            </p>
          </button>

          <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition text-left">
            <FileText className="w-8 h-8 text-primary-500 mb-3" />
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              Content Management
            </h3>
            <p className="text-secondary-600 text-sm">
              Add or edit news articles and content
            </p>
          </button>

          <button className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition text-left">
            <Settings className="w-8 h-8 text-primary-500 mb-3" />
            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
              System Settings
            </h3>
            <p className="text-secondary-600 text-sm">
              Configure platform settings and preferences
            </p>
          </button>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-secondary-900 mb-4">
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[
              {
                action: 'New user registration',
                user: 'john.doe@example.com',
                time: '5 minutes ago',
              },
              {
                action: 'Subscription upgraded',
                user: 'jane.smith@example.com',
                time: '1 hour ago',
              },
              {
                action: 'New payment received',
                user: 'bob.wilson@example.com',
                time: '2 hours ago',
              },
              {
                action: 'Support ticket created',
                user: 'alice.johnson@example.com',
                time: '3 hours ago',
              },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-secondary-100 last:border-0"
              >
                <div>
                  <p className="text-secondary-900 font-medium">
                    {activity.action}
                  </p>
                  <p className="text-secondary-600 text-sm">{activity.user}</p>
                </div>
                <span className="text-secondary-500 text-sm">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
