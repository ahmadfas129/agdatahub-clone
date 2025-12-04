import { TrendingUp, Users, Database, Globe } from 'lucide-react';

export default function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: '5,000+',
      label: 'Active Farmers',
      description: 'Across Europe',
    },
    {
      icon: Database,
      value: '2M+',
      label: 'Data Exchanges',
      description: 'Per month',
    },
    {
      icon: Globe,
      value: '15',
      label: 'Countries',
      description: 'Connected',
    },
    {
      icon: TrendingUp,
      value: '99.9%',
      label: 'Uptime',
      description: 'Reliability',
    },
  ];

  return (
    <section className="py-16 bg-secondary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Trusted Across Europe
          </h2>
          <p className="text-secondary-300 max-w-2xl mx-auto">
            AgDataHub is the leading agricultural data exchange platform, connecting thousands of farms and partners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-500 rounded-full mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
              <div className="text-lg font-semibold text-secondary-200 mb-1">{stat.label}</div>
              <div className="text-sm text-secondary-400">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
