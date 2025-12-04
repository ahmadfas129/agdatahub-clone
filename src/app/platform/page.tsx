import Link from 'next/link';
import { Database, Code, BarChart3, Lock, Shield, Network, ArrowRight } from 'lucide-react';

export default function PlatformPage() {
  const features = [
    {
      icon: Database,
      title: 'Data Exchange Platform',
      description: 'Securely share agricultural data with partners while maintaining full control over who accesses your information.',
      benefits: [
        'Real-time data synchronization',
        'GDPR compliant architecture',
        'End-to-end encryption',
        'Granular access controls',
      ],
    },
    {
      icon: Code,
      title: 'API Integration',
      description: 'Connect any farm management system or application through our comprehensive RESTful API.',
      benefits: [
        'RESTful API architecture',
        'Comprehensive documentation',
        'Developer sandbox',
        'Multiple authentication methods',
      ],
    },
    {
      icon: BarChart3,
      title: 'Analytics & Insights',
      description: 'Transform your agricultural data into actionable insights with powerful analytics tools.',
      benefits: [
        'Custom dashboards',
        'Real-time analytics',
        'Data visualization',
        'Export capabilities',
      ],
    },
    {
      icon: Lock,
      title: 'Consent Management',
      description: 'Transparent and granular control over data sharing permissions with full audit trails.',
      benefits: [
        'Granular permissions',
        'Consent tracking',
        'Easy revocation',
        'Compliance reporting',
      ],
    },
    {
      icon: Shield,
      title: 'Data Sovereignty',
      description: 'Your data stays yours. Full ownership and control with European data hosting.',
      benefits: [
        'EU data hosting',
        'Data portability',
        'Deletion rights',
        'Transparent policies',
      ],
    },
    {
      icon: Network,
      title: 'Interoperability',
      description: 'Seamless integration with existing agricultural systems and standards.',
      benefits: [
        'Standard protocols',
        'Format conversion',
        'Legacy system support',
        'Future-proof design',
      ],
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-secondary-900 mb-6">
            The AgDataHub Platform
          </h1>
          <p className="text-xl text-secondary-600 leading-relaxed mb-8">
            A comprehensive agricultural data exchange platform designed for security, 
            interoperability, and farmer sovereignty.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition shadow-lg"
          >
            Start Free Trial
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-secondary-900 mb-12 text-center">
            Platform Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white border-2 border-secondary-200 rounded-xl p-8 hover:border-primary-500 hover:shadow-xl transition"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 rounded-lg mb-6">
                  <feature.icon className="w-7 h-7 text-primary-600" />
                </div>
                <h3 className="text-2xl font-bold text-secondary-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-secondary-600 mb-6">
                  {feature.description}
                </p>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-secondary-700">
                      <div className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2"></div>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Agricultural Data?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of farmers already using AgDataHub
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-secondary-50 text-primary-600 font-semibold rounded-lg transition"
            >
              Get Started
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition border-2 border-white"
            >
              Contact Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
