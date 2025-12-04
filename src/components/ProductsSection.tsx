import Link from 'next/link';
import { Database, Code, BarChart3, Lock, ArrowRight } from 'lucide-react';

export default function ProductsSection() {
  const products = [
    {
      icon: Database,
      title: 'Data Exchange Platform',
      description: 'Securely share agricultural data with partners, advisors, and service providers while maintaining full control.',
      features: ['Real-time synchronization', 'GDPR compliant', 'API connectivity'],
      color: 'bg-blue-500',
    },
    {
      icon: Code,
      title: 'API Integration',
      description: 'Connect your farm management system with our comprehensive RESTful API and extensive documentation.',
      features: ['RESTful API', 'Developer portal', 'Sandbox environment'],
      color: 'bg-primary-500',
    },
    {
      icon: BarChart3,
      title: 'Analytics Dashboard',
      description: 'Visualize and analyze your agricultural data with powerful business intelligence tools and insights.',
      features: ['Custom dashboards', 'Real-time analytics', 'Export capabilities'],
      color: 'bg-purple-500',
    },
    {
      icon: Lock,
      title: 'Consent Management',
      description: 'Granular control over data sharing permissions with transparent consent mechanisms and audit trails.',
      features: ['Granular permissions', 'Audit trails', 'Revocation options'],
      color: 'bg-orange-500',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-secondary-900 mb-4">
            Our Platform & Services
          </h2>
          <p className="text-lg text-secondary-600 max-w-3xl mx-auto">
            Comprehensive tools and services designed to empower farmers and agricultural businesses 
            with secure, interoperable data exchange capabilities.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white border-2 border-secondary-200 rounded-xl p-8 hover:border-primary-500 hover:shadow-xl transition-all duration-300 group"
            >
              <div className={`inline-flex items-center justify-center w-14 h-14 ${product.color} rounded-lg mb-6 group-hover:scale-110 transition-transform`}>
                <product.icon className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-secondary-800 mb-4">
                {product.title}
              </h3>

              <p className="text-secondary-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              <ul className="space-y-3 mb-6">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-secondary-700">
                    <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/platform"
                className="inline-flex items-center text-primary-500 hover:text-primary-600 font-semibold group"
              >
                Learn more
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/signup"
            className="inline-flex items-center px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition shadow-lg hover:shadow-xl"
          >
            Start Using AgDataHub
            <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
